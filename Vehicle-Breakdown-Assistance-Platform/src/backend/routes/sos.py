import uuid
from datetime import datetime
from fastapi import APIRouter
from src.backend.models.schemas import SOSRequest, SOSResponse
from src.backend.utils.mock_data import SOS_ALERTS

router = APIRouter(prefix="/api", tags=["SOS Emergency Alert"])

@router.post("/sos", response_model=SOSResponse)
def trigger_sos(payload: SOSRequest):
    sos_id = f"SOS-{uuid.uuid4().hex[:6].upper()}"
    now_iso = datetime.utcnow().isoformat()

    police_division = "Pune City Police Control Room (Dial 112 / +91 20 2612 2880)"
    if payload.lat > 18.57:
        police_division = "Pimpri-Chinchwad Police Commissionerate (PCR 112)"
    elif payload.lat > 18.54:
        police_division = "Hinjewadi and Wakad Highway Patrol Division"

    record = {
        "sos_id": sos_id,
        "user_name": payload.user_name,
        "phone": payload.phone,
        "emergency_contact": payload.emergency_contact,
        "location": {"lat": payload.lat, "lng": payload.lng, "address_hint": payload.address_hint},
        "message": payload.message,
        "dispatched_police_station": police_division,
        "status": "DISPATCHED",
        "timestamp": now_iso,
    }
    SOS_ALERTS[sos_id] = record

    return {
        "sos_id": sos_id,
        "status": "DISPATCHED",
        "message": "SOS Alert active! Emergency broadcast sent with your live GPS location.",
        "dispatched_police_station": police_division,
        "emergency_contact_alerted": f"Simulated SMS with GPS pin sent to {payload.emergency_contact}",
        "live_tracking_url": f"http://localhost:5174/sos/{sos_id}",
        "timestamp": now_iso,
    }
