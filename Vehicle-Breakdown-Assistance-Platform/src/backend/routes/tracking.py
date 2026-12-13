from datetime import datetime
from fastapi import APIRouter, HTTPException
from src.backend.models.schemas import TrackingStatusResponse
from src.backend.utils.mock_data import BREAKDOWN_REQUESTS, haversine

router = APIRouter(prefix="/api", tags=["Live Tracking"])

@router.get("/track-status/{request_id}", response_model=TrackingStatusResponse)
def track_status(request_id: str):
    record = BREAKDOWN_REQUESTS.get(request_id)
    if not record:
        raise HTTPException(status_code=404, detail="Breakdown request ticket not found")

    mech = record.get("assigned_mechanic")
    if not mech:
        raise HTTPException(status_code=400, detail="No mechanic assigned to this request yet")

    user_lat = record["location"]["lat"]
    user_lng = record["location"]["lng"]
    mech_start_lat = mech["lat"]
    mech_start_lng = mech["lng"]

    elapsed = datetime.utcnow().timestamp() - record.get("created_timestamp", datetime.utcnow().timestamp())
    cycle_duration = 60.0
    progress = min(1.0, max(0.05, elapsed / cycle_duration))

    current_mech_lat = round(mech_start_lat + (user_lat - mech_start_lat) * progress, 5)
    current_mech_lng = round(mech_start_lng + (user_lng - mech_start_lng) * progress, 5)

    remaining_distance = haversine(current_mech_lat, current_mech_lng, user_lat, user_lng)
    remaining_eta = max(1, int(record.get("eta_minutes", 10) * (1.0 - progress)))

    status = "EN_ROUTE"
    if progress >= 0.95 or remaining_distance < 0.1:
        status = "ARRIVED"
        remaining_eta = 0

    return {
        "request_id": request_id,
        "status": status,
        "user_location": {
            "lat": user_lat,
            "lng": user_lng,
            "address_hint": record["location"].get("address_hint", "Pune"),
        },
        "mechanic_location": {
            "lat": current_mech_lat,
            "lng": current_mech_lng,
            "address_hint": f"En route to {record['location'].get('address_hint', 'breakdown spot')}",
        },
        "mechanic_name": mech["name"],
        "mechanic_phone": mech["phone"],
        "eta_minutes": remaining_eta,
        "distance_km": remaining_distance,
        "progress_percentage": int(progress * 100),
        "last_updated": datetime.utcnow().isoformat(),
    }
