# Haniis Creations — Recommendation Engine

## What is included
- `business_rules.json`: supported states and scoring weights
- `service_catalog_template.csv`: empty CSV schema for **verified** services
- `illustrative_demo_catalog.csv`: fictional records **for demonstrations only**
- `recommendation_engine.py`: pure-Python rules and ranking engine
- `test_recommendations.py`: unit tests
- `api_example.py`: optional FastAPI backend
- `requirements.txt`: optional API dependencies

## Coverage
All cities in Andhra Pradesh and Telangana are in the supported geographic scope. The engine requires explicit state and city. Outside states receive a coming-soon message. Coverage does **not** guarantee supplier/date availability.

## Important production setup
1. Populate `service_catalog_template.csv` with real verified Haniis services; set `data_status=verified` only after checking the record. Keep price fields blank if unverified. `compatible_occasions`, `styles`, `service_locations`, and `available_dates` use `|` separators.
2. `service_locations` should contain `Andhra Pradesh`, `Telangana`, or `All`; individual supplier/city restrictions require further refinement before production.
3. The API defaults to the empty verified catalogue template, and **never** loads illustrative demo data.
4. Deploy the API with `uvicorn api_example:app --host 0.0.0.0 --port 8000` after `pip install -r requirements.txt`. Set `HANIIS_CATALOGUE_PATH` to the verified catalogue file path if different.
5. Integrate the frontend with `POST /api/recommendations`. Protect production endpoints with appropriate access controls, rate limiting, HTTPS and restricted CORS.
6. For accurate event-date availability, connect a verified live scheduling/inventory source. Blank `available_dates` means **confirmation required**, even if general status is `available`.
7. Pricing is only comparable for `price_basis=per_event`; never treat quotations as exact costs. The engine does not automatically combine services into a binding quote.

## Test
`python test_recommendations.py`

## Demo
`recommend_services(request, load_catalogue('illustrative_demo_catalog.csv'), allow_sample=True)` is explicitly for demonstrations and must not be used on the live website.
