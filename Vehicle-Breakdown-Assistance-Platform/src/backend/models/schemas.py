from pydantic import BaseModel, Field
from typing import Optional, List

class Location(BaseModel):
    lat: float
    lng: float
    address_hint: Optional[str] = "Pune, Maharashtra"

class Mechanic(BaseModel):
    id: str
    name: str
    shop_name: str
    phone: str
    lat: float
    lng: float
    services: List[str]
    rating: float = 4.8
    reviews_count: int = 120
    is_available: bool = True
    eta_minutes: int = 15
    distance_km: Optional[float] = None

class BreakdownRequestCreate(BaseModel):
    user_name: str = Field(..., example="Rahul Deshmukh")
    phone: str = Field(..., example="+91 98765 43210")
    vehicle_type: str = Field(default="4-wheeler", example="4-wheeler")
    vehicle_number: str = Field(..., example="MH 12 AB 1234")
    issue_type: str = Field(..., example="flat_tyre")
    description: Optional[str] = Field(default="", example="Rear right tyre puncture")
    lat: float = Field(..., example=18.5204)
    lng: float = Field(..., example=73.8567)
    address_hint: Optional[str] = Field(default="Near Fergusson College, FC Road, Pune")

class BreakdownRequest(BaseModel):
    id: str
    user_name: str
    phone: str
    vehicle_type: str
    vehicle_number: str
    issue_type: str
    description: Optional[str] = ""
    location: Location
    status: str = "MATCHED"
    assigned_mechanic: Optional[Mechanic] = None
    created_at: str
    eta_minutes: int = 12

class NearbyMechanicsQuery(BaseModel):
    lat: float
    lng: float
    radius_km: float = 5.0
    issue_type: Optional[str] = None

class SOSRequest(BaseModel):
    user_name: str = Field(..., example="Pooja Kulkarni")
    phone: str = Field(..., example="+91 98230 11223")
    emergency_contact: str = Field(..., example="+91 98900 99887")
    lat: float = Field(..., example=18.5314)
    lng: float = Field(..., example=73.8508)
    address_hint: Optional[str] = "Near Shivajinagar Bus Stand, Pune"
    message: Optional[str] = "URGENT: Breakdown at night, send immediate assistance."

class SOSResponse(BaseModel):
    sos_id: str
    status: str = "TRIGGERED"
    message: str
    dispatched_police_station: str
    emergency_contact_alerted: str
    live_tracking_url: str
    timestamp: str

class TrackingStatusResponse(BaseModel):
    request_id: str
    status: str
    user_location: Location
    mechanic_location: Location
    mechanic_name: str
    mechanic_phone: str
    eta_minutes: int
    distance_km: float
    progress_percentage: int
    last_updated: str

class DiagnoseRequest(BaseModel):
    symptoms: str = Field(..., example="engine overheating with white steam")
    vehicle_type: Optional[str] = "4-wheeler"

class DiagnoseResponse(BaseModel):
    symptoms: str
    probable_cause: str
    severity: str
    diy_checklist: List[str]
    recommended_service: str
    estimated_cost_inr: str
    safety_warning: str

class ChatMessageCreate(BaseModel):
    sender: str = Field(..., example="user")
    message: str = Field(..., example="Where are you right now?")

class ChatMessage(BaseModel):
    id: str
    request_id: str
    sender: str
    message: str
    timestamp: str

class ResolveTicketRequest(BaseModel):
    rating: Optional[float] = Field(default=5.0, ge=1.0, le=5.0)
    review: Optional[str] = Field(default="Great fast assistance")
    cost_paid_inr: Optional[float] = Field(default=450.0)

class CancelTicketRequest(BaseModel):
    reason: Optional[str] = Field(default="Resolved myself / Cancelled")
