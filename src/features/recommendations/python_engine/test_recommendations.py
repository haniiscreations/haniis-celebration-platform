import unittest
from recommendation_engine import load_rules,load_catalogue,recommend_services,budget_summary
from pathlib import Path
ROOT=Path(__file__).resolve().parent
RULES=load_rules(ROOT/'business_rules.json')
CAT=load_catalogue(ROOT/'illustrative_demo_catalog.csv')
REQ={'state':'Telangana','city':'Hyderabad','occasion':'birthday','guest_count':100,'budget_max':100000,'preferred_style':['elegant'],'requested_services':['decoration'],'event_date':'2027-01-10'}
class TestRecommendations(unittest.TestCase):
    def test_telanga(self): self.assertEqual(recommend_services(REQ,CAT,RULES,allow_sample=True)['status'],'ok')
    def test_andhra(self): self.assertEqual(recommend_services({**REQ,'state':'AP','city':'Vijayawada'},CAT,RULES,allow_sample=True)['status'],'ok')
    def test_outside(self):
        result=recommend_services({**REQ,'state':'Karnataka','city':'Bengaluru'},CAT,RULES,allow_sample=True)
        self.assertEqual(result['status'],'outside_coverage'); self.assertEqual(result['recommendations'],[])
    def test_missing_city(self): self.assertEqual(recommend_services({**REQ,'city':''},CAT,RULES)['status'],'needs_location')
    def test_ambiguous_state(self): self.assertEqual(recommend_services({**REQ,'state':'unknown'},CAT,RULES)['status'],'outside_coverage')
    def test_occasion(self): self.assertFalse(any(x['service_id']=='DEMO_003' for x in recommend_services(REQ,CAT,RULES,allow_sample=True)['recommendations']))
    def test_capacity(self): self.assertEqual(recommend_services({**REQ,'guest_count':1000},CAT,RULES,allow_sample=True)['recommendations'],[])
    def test_budget(self): self.assertFalse(any(x['service_id']=='DEMO_001' for x in recommend_services({**REQ,'budget_max':1000},CAT,RULES,allow_sample=True)['recommendations']))
    def test_unverified_not_live(self): self.assertEqual(recommend_services(REQ,CAT,RULES)['recommendations'],[])
    def test_unknown_price(self):
        x=recommend_services(REQ,CAT,RULES,allow_sample=True)['recommendations']
        self.assertTrue(any('Quotation required' in ' '.join(a['confirmations']) for a in x))
    def test_budget_summary(self): self.assertFalse(budget_summary(recommend_services(REQ,CAT,RULES,allow_sample=True),100000)['complete'])
if __name__=='__main__': unittest.main()
