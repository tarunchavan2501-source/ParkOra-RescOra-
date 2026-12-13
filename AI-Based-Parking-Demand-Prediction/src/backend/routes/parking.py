"""
Parking API routes.

SIMPLE EXPLANATION:
    Each function below is an "endpoint" — a URL that returns data.
    
    GET /api/parking-lots
        → Returns ALL 8 parking lots with live availability
    
    GET /api/nearby-parking?lat=18.53&lng=73.87&radius=3
        → Returns only the lots within 3 km of that GPS location
"""

from fastapi import APIRouter, Query
from typing import List
from src.backend.models.schemas import ParkingLot
from src.backend.utils.mock_data import MOCK_PARKING_LOTS, get_nearby_lots

router = APIRouter(prefix="/api", tags=["Parking Lots"])


@router.get("/parking-lots", response_model=List[ParkingLot])
def list_parking_lots():
    """
    Returns ALL parking lots with current availability.
    No parameters needed — just hit this endpoint.
    """
    return MOCK_PARKING_LOTS


@router.get("/nearby-parking")
def nearby_parking(
    lat: float = Query(..., description="Your latitude, e.g. 18.5362"),
    lng: float = Query(..., description="Your longitude, e.g. 73.8936"),
    radius: float = Query(3.0, description="Search radius in km (default 3)"),
):
    """
    Find parking lots near you.
    
    Test with these Pune coordinates:
    - Koregaon Park: lat=18.5362 lng=73.8936
    - FC Road: lat=18.5273 lng=73.8415
    - Pune Station: lat=18.5285 lng=73.8743
    """
    lots = get_nearby_lots(lat, lng, radius)
    return {
        "search_location": {"lat": lat, "lng": lng},
        "radius_km": radius,
        "results_count": len(lots),
        "parking_lots": lots,
    }

