"""
Reservation and Analytics API routes.

Endpoints:
- POST /api/reserve-slot: Book a parking slot
- GET /api/lot-status/{lot_id}: Live occupancy status of a specific lot
- GET /api/analytics/{lot_id}: Historical trends and peak hour insights
"""

import uuid
from datetime import datetime
from fastapi import APIRouter, HTTPException
from src.backend.models.schemas import (
    ReservationRequest,
    ReservationResponse,
    LotStatusResponse,
    AnalyticsResponse,
    AnalyticsRecord,
)
from src.backend.utils.mock_data import MOCK_PARKING_LOTS

router = APIRouter(prefix="/api", tags=["Operations & Analytics"])

# In-memory reservation store
RESERVATIONS = []


@router.post("/reserve-slot", response_model=ReservationResponse)
def reserve_slot(payload: ReservationRequest):
    """
    Reserve a parking slot at a selected lot.
    """
    lot = next((l for l in MOCK_PARKING_LOTS if l["id"] == payload.lot_id), None)
    if not lot:
        raise HTTPException(status_code=404, detail="Parking lot not found")

    if lot["available_slots"] <= 0:
        raise HTTPException(status_code=400, detail="No slots available at this facility")

    # Rate calculation
    hourly_rate = lot["price_per_hour"]
    if payload.slot_type == "ev":
        hourly_rate += 20.0  # EV charging add-on

    total_amount = hourly_rate * payload.duration_hours

    # Allocate a slot and decrease available count
    lot["available_slots"] -= 1
    slot_num = f"P-{100 - lot['available_slots']}"

    booking = {
        "id": f"BK-{uuid.uuid4().hex[:6].upper()}",
        "lot_id": lot["id"],
        "lot_name": lot["name"],
        "driver_name": payload.driver_name,
        "vehicle_number": payload.vehicle_number,
        "slot_number": slot_num,
        "duration_hours": payload.duration_hours,
        "total_amount": total_amount,
        "status": "CONFIRMED",
        "created_at": datetime.utcnow().isoformat(),
    }
    RESERVATIONS.append(booking)
    return booking


@router.get("/lot-status/{lot_id}", response_model=LotStatusResponse)
def get_lot_status(lot_id: str):
    """
    Get live occupancy status for a specific parking lot.
    """
    lot = next((l for l in MOCK_PARKING_LOTS if l["id"] == lot_id), None)
    if not lot:
        raise HTTPException(status_code=404, detail="Parking lot not found")

    occupied = lot["total_slots"] - lot["available_slots"]
    occupancy_pct = round((occupied / lot["total_slots"]) * 100, 1)

    status_str = "AVAILABLE"
    if occupancy_pct > 85:
        status_str = "ALMOST_FULL"
    elif occupancy_pct > 60:
        status_str = "MODERATE"

    return {
        "lot_id": lot["id"],
        "name": lot["name"],
        "total_slots": lot["total_slots"],
        "available_slots": lot["available_slots"],
        "occupied_slots": occupied,
        "occupancy_percent": occupancy_pct,
        "price_per_hour": lot["price_per_hour"],
        "status": status_str,
    }


@router.get("/analytics/{lot_id}", response_model=AnalyticsResponse)
def get_lot_analytics(lot_id: str):
    """
    Get 24-hour historical trends, peak hour, and average traffic for a facility.
    """
    lot = next((l for l in MOCK_PARKING_LOTS if l["id"] == lot_id), None)
    if not lot:
        raise HTTPException(status_code=404, detail="Parking lot not found")

    # Base hourly distribution
    hourly_base = [15, 10, 8, 5, 5, 10, 20, 35, 55, 70, 75, 80, 85, 82, 78, 72, 70, 75, 80, 70, 55, 40, 30, 20]
    
    records = []
    for h, base in enumerate(hourly_base):
        pct = round(min(100.0, base * 1.05), 1)
        traffic = "Low"
        if pct > 75:
            traffic = "Heavy"
        elif pct > 45:
            traffic = "Moderate"

        records.append(
            AnalyticsRecord(
                hour=f"{h:02d}:00",
                occupancy_percent=pct,
                average_traffic=traffic,
            )
        )

    avg_occ = round(sum(r.occupancy_percent for r in records) / len(records), 1)

    return {
        "lot_id": lot["id"],
        "lot_name": lot["name"],
        "peak_hour": "12:00 (89.2% full)",
        "lowest_hour": "04:00 (5.2% full)",
        "daily_average_occupancy": avg_occ,
        "hourly_trends": records,
    }

