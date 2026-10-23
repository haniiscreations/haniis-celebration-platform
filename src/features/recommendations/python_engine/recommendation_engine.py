"""Haniis Creations rule-based recommendation engine. Standard library only."""
import csv, json, re
from pathlib import Path
from datetime import date

BASE = Path(__file__).resolve().parent

def load_rules(path=None):
    with open(path or BASE/'business_rules.json', encoding='utf-8') as f: return json.load(f)

def load_catalogue(path):
    with open(path, newline='', encoding='utf-8') as f: return list(csv.DictReader(f))

def norm(value): return re.sub(r'\s+', ' ', str(value or '').strip().lower())
def parts(value): return [norm(x) for x in str(value or '').split('|') if norm(x)]
def number(value):
    try: return float(value) if str(value or '').strip() else None
    except (ValueError,TypeError): return None

def validate_request(request, rules):
    state_raw = norm(request.get('state'))
    state = rules['state_aliases'].get(state_raw)
    if not state:
        if not state_raw or not norm(request.get('city')):
            return {'status':'needs_location', 'message':rules['messages']['missing_location']}
        return {'status':'outside_coverage', 'message':rules['messages']['outside_coverage']}
    if not norm(request.get('city')):
        return {'status':'needs_location', 'message':rules['messages']['missing_location']}
    if not norm(request.get('occasion')):
        return {'status':'needs_details','message':'Please select an occasion.'}
    guests = number(request.get('guest_count'))
    if guests is None or guests <= 0 or int(guests) != guests:
        return {'status':'needs_details','message':'Please enter a valid positive guest count.'}
    budget = number(request.get('budget_max'))
    if budget is not None and budget < 0:
        return {'status':'needs_details','message':'Budget cannot be negative.'}
    if request.get('event_date'):
        try: date.fromisoformat(str(request['event_date']))
        except ValueError: return {'status':'needs_details','message':'Use YYYY-MM-DD for event date.'}
    return {'status':'ok','state':state}

def evaluate_service(request, service, state):
    """Return (eligible, requires_confirmation, reasons, components)."""
    reasons=[]; pending=[]
    occasion=norm(request['occasion']); compatible=parts(service.get('compatible_occasions'))
    if occasion not in compatible and 'all' not in compatible: return False, [], ['Occasion incompatible'], None
    locations=parts(service.get('service_locations'))
    if norm(state) not in locations and 'all' not in locations: return False, [], ['Service does not cover requested state'], None
    guests=float(request['guest_count']); mincap=number(service.get('capacity_min')); maxcap=number(service.get('capacity_max'))
    if mincap is not None and guests < mincap: return False, [], ['Below minimum guest capacity'], None
    if maxcap is not None and guests > maxcap: return False, [], ['Exceeds guest capacity'], None
    if mincap is None or maxcap is None: pending.append('Guest capacity requires confirmation')
    availability=norm(service.get('availability_status'))
    if availability == 'unavailable': return False, [], ['Service unavailable'], None
    if availability != 'available': pending.append('Availability requires confirmation')
    event_date=request.get('event_date')
    dates=parts(service.get('available_dates'))
    if event_date:
        if dates and norm(event_date) not in dates: return False, [], ['Not available on requested date'], None
        if not dates: pending.append('Event-date availability requires confirmation')
    else: pending.append('Event date not provided')
    price_min=number(service.get('price_min')); price_max=number(service.get('price_max'))
    budget=number(request.get('budget_max'))
    price_basis=norm(service.get('price_basis'))
    if price_basis == 'per_event' and price_min is not None and budget is not None and price_min > budget:
        return False, [], ['Minimum verified price exceeds budget'], None
    if price_min is None or price_max is None or price_basis != 'per_event': pending.append('Quotation required / total price unverified')
    elif norm(service.get('data_status')) != 'verified': pending.append('Price is illustrative or unverified')
    requested={norm(x) for x in request.get('requested_services',[])}
    styles={norm(x) for x in request.get('preferred_style',[])}
    service_styles=set(parts(service.get('styles')))
    category=norm(service.get('category'))
    requested_score=100 if category in requested else (50 if not requested else 0)
    style_score=100 if styles and styles.intersection(service_styles) else (50 if not styles else 0)
    budget_score=50 if budget is None or price_min is None or price_basis != 'per_event' else (100 if price_max is not None and price_max <= budget else 70)
    components={'occasion':100,'requested_service':requested_score,'budget':budget_score,'style':style_score,'location':100}
    reasons.append('Matches occasion and supported state')
    if category in requested: reasons.append('Matches requested service category')
    if styles.intersection(service_styles): reasons.append('Matches preferred style')
    return True, sorted(set(pending)), reasons, components

def recommend_services(request, catalogue, rules=None, top_k=5, allow_sample=False):
    rules=rules or load_rules()
    checked=validate_request(request,rules)
    if checked['status']!='ok': return {**checked,'recommendations':[]}
    weights=rules['ranking_weights']; results=[]
    for service in catalogue:
        if norm(service.get('data_status')) != 'verified' and not allow_sample: continue
        eligible, pending, reasons, components=evaluate_service(request,service,checked['state'])
        if not eligible: continue
        score=round(sum(weights[k]*components[k] for k in weights),2)
        results.append({'service_id':service['service_id'],'service_name':service['service_name'],
          'category':service['category'],'score':score,'status':'requires_confirmation' if pending else 'eligible',
          'reasons':reasons,'confirmations':pending,
          'price_min':number(service.get('price_min')) if norm(service.get('data_status'))=='verified' else None,
          'price_max':number(service.get('price_max')) if norm(service.get('data_status'))=='verified' else None,
          'price_basis':service.get('price_basis',''), 'data_status':service.get('data_status','')})
    results.sort(key=lambda x:(-x['score'],x['service_id']))
    return {'status':'ok','message':'Recommendations are subject to service and date confirmation.',
      'recommendations':results[:top_k], 'eligible_count':len(results),
      'mode':'illustrative_demo' if allow_sample else 'verified_catalogue'}

def budget_summary(recommendations, budget_max=None):
    items=recommendations.get('recommendations',[])
    verified=[x for x in items if x.get('data_status')=='verified' and x.get('price_basis')=='per_event' and x.get('price_max') is not None]
    complete=len(verified)==len(items) and bool(items)
    upper=sum(x['price_max'] for x in verified)
    return {'verified_price_upper_sum':upper if verified else None,
      'complete':complete,'budget_max':budget_max,
      'within_budget':upper<=budget_max if complete and budget_max is not None else None,
      'message':'Total is not a confirmed quotation.' if complete else 'Incomplete total: quotations or verification required.'}
