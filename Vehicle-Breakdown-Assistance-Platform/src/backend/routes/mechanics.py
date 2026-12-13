from fastapi import APIRouter, Query
from typing import List, Optional
from src.backend.models.schemas import Mechanic
from src.backend.utils.mock_data import get_nearby_mechanics, PUNE_MECHANICS

router = APIRouter(prefix="/api", tags=["Mechanics and Towing"])

@router.get("/nearby-mechanics", response_model=List[Mechanic])
def nearby_mechanics(
    lat: float = Query(..., description="Driver latitude"),
    lng: float = Query(..., description="Driver longitude"),
    radius: float = Query(15.0, description="Search radius in km"),
    issue_type: Optional[str] = Query(None, description="Filter by issue type")
):
    return get_nearby_mechanics(lat, lng, radius_km=radius, issue_type=issue_type)

@router.get("/mechanics", response_model=List[Mechanic])
def all_mechanics():
    return PUNE_MECHANICS
