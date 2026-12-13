import uuid
from datetime import datetime
from fastapi import APIRouter
from src.backend.models.schemas import BreakdownRequestCreate, BreakdownRequest
from fastapi import APIRouter, HTTPException
from src.backend.models.schemas import (
    BreakdownRequestCreate, 
    BreakdownRequest, 
    ResolveTicketRequest, 
    CancelTicketRequest
)
from src.backend.utils.mock_data import BREAKDOWN_REQUESTS, assign_nearest_mechanic, haversine

router = APIRouter(prefix="/api", tags=["Breakdown Requests"])

@router.post("/report-breakdown", response_model=BreakdownRequest)
def report_breakdown(payload: BreakdownRequestCreate):
    assigned_mech = assign_nearest_mechanic(payload.lat, payload.lng, payload.issue_type)
    dist = haversine(payload.lat, payload.lng, assigned_mech["lat"], assigned_mech["lng"])
    eta = max(5, int(3 + dist * 2.5))

    req_id = f"BRK-{uuid.uuid4().hex[:6].upper()}"
    now_iso = datetime.utcnow().isoformat()

    record = {
        "id": req_id,
        "user_name": payload.user_name,
        "phone": payload.phone,
        "vehicle_type": payload.vehicle_type,
        "vehicle_number": payload.vehicle_number,
        "issue_type": payload.issue_type,
        "description": payload.description or "",
        "location": {
            "lat": payload.lat,
            "lng": payload.lng,
            "address_hint": payload.address_hint or "Pune, Maharashtra",
        },
        "status": "EN_ROUTE",
        "assigned_mechanic": assigned_mech,
        "created_at": now_iso,
        "eta_minutes": eta,
        "distance_km": dist,
        "created_timestamp": datetime.utcnow().timestamp(),
    }
    BREAKDOWN_REQUESTS[req_id] = record
    return record

@router.get("/requests", response_model=list)
def list_requests():
    return list(BREAKDOWN_REQUESTS.values())

@router.get("/requests/{request_id}", response_model=BreakdownRequest)
def get_request(request_id: str):
    record = BREAKDOWN_REQUESTS.get(request_id)
    if not record:
        raise HTTPException(status_code=404, detail="Breakdown ticket not found")
    return record

@router.post("/requests/{request_id}/resolve")
def resolve_request(request_id: str, payload: ResolveTicketRequest):
    record = BREAKDOWN_REQUESTS.get(request_id)
    if not record:
        raise HTTPException(status_code=404, detail="Breakdown ticket not found")
    
    record["status"] = "RESOLVED"
    record["resolved_at"] = datetime.utcnow().isoformat()
    record["resolution_summary"] = {
        "rating": payload.rating,
        "review": payload.review,
        "cost_paid_inr": payload.cost_paid_inr,
    }
    return {
        "status": "success",
        "message": f"Ticket {request_id} successfully marked as RESOLVED",
        "ticket": record,
    }

@router.post("/requests/{request_id}/cancel")
def cancel_request(request_id: str, payload: CancelTicketRequest):
    record = BREAKDOWN_REQUESTS.get(request_id)
    if not record:
        raise HTTPException(status_code=404, detail="Breakdown ticket not found")
    
    record["status"] = "CANCELLED"
    record["cancelled_at"] = datetime.utcnow().isoformat()
    record["cancel_reason"] = payload.reason
    return {
        "status": "success",
        "message": f"Ticket {request_id} has been CANCELLED",
        "ticket": record,
    }
