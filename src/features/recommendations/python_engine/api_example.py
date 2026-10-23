"""Optional FastAPI server: pip install -r requirements.txt; uvicorn api_example:app --host 0.0.0.0 --port 8000"""
import os
from pathlib import Path
from fastapi import FastAPI
from pydantic import BaseModel, Field
from recommendation_engine import load_catalogue, load_rules, recommend_services
ROOT=Path(__file__).resolve().parent
app=FastAPI(title='Haniis Recommendations API')
class PlanningRequest(BaseModel):
    occasion:str
    city:str
    state:str
    guest_count:int=Field(gt=0)
    budget_max:float|None=Field(default=None,ge=0)
    preferred_style:list[str]=[]
    requested_services:list[str]=[]
    event_date:str|None=None
@app.get('/health')
def health(): return {'status':'ok'}
@app.post('/api/recommendations')
def recommendations(payload:PlanningRequest):
    path=os.getenv('HANIIS_CATALOGUE_PATH',str(ROOT/'service_catalog_template.csv'))
    catalogue=load_catalogue(path)
    return recommend_services(payload.model_dump(),catalogue,load_rules(),allow_sample=False)
