"""
Pydantic schemas — define the shape of data flowing through the API.

SIMPLE EXPLANATION:
    Think of these like forms/templates. They say:
    "A ParkingLot MUST have an id, name, lat, lng, total_slots, 
    available_slots, and price_per_hour — no exceptions."
    
    FastAPI uses these to:
    1. Auto-validate incoming data (rejects bad requests)
    2. Generate the interactive Swagger docs at /docs
    3. Convert Python objects → JSON for responses
"""

from pydantic import BaseModel


class ParkingLot(BaseModel):
    id: str
    name: str
    lat: float
    lng: float
    total_slots: int
    available_slots: int
    price_per_hour: float


class ReservationRequest(BaseModel):
    lot_id: str
    driver_name: str
    phone: str
    vehicle_number: str
    duration_hours: int = 2
    slot_type: str = "standard"


class ReservationResponse(BaseModel):
    id: str
    lot_id: str
    lot_name: str
    driver_name: str
    vehicle_number: str
    slot_number: str
    duration_hours: int
    total_amount: float
    status: str
    created_at: str


class LotStatusResponse(BaseModel):
    lot_id: str
    name: str
    total_slots: int
    available_slots: int
    occupied_slots: int
    occupancy_percent: float
    price_per_hour: float
    status: str


class AnalyticsRecord(BaseModel):
    hour: str
    occupancy_percent: float
    average_traffic: str


class AnalyticsResponse(BaseModel):
    lot_id: str
    lot_name: str
    peak_hour: str
    lowest_hour: str
    daily_average_occupancy: float
    hourly_trends: list[AnalyticsRecord]

