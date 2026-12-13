import uuid
from datetime import datetime
from fastapi import APIRouter
from typing import List
from src.backend.models.schemas import ChatMessage, ChatMessageCreate
from src.backend.utils.mock_data import CHAT_MESSAGES

router = APIRouter(prefix="/api", tags=["In-App Chat"])

@router.get("/chat/{request_id}", response_model=List[ChatMessage])
def get_chat_history(request_id: str):
    messages = CHAT_MESSAGES.get(request_id)
    if not messages:
        init_msg = {
            "id": f"msg-{uuid.uuid4().hex[:6]}",
            "request_id": request_id,
            "sender": "mechanic",
            "message": "Namaste! I have accepted your request and started my vehicle. What landmark are you standing near?",
            "timestamp": datetime.utcnow().isoformat(),
        }
        CHAT_MESSAGES[request_id] = [init_msg]
        return [init_msg]
    return messages

def _generate_mechanic_reply(user_msg: str) -> str:
    m = user_msg.lower()
    if any(w in m for w in ["signal", "landmark", "near", "standing", "opposite", "road", "pump", "bridge"]):
        return "Noted! Keep your hazard blinkers on, I can spot that landmark easily."
    elif any(w in m for w in ["hazard", "light", "blinking"]):
        return "Great, looking out for your hazard lights. Reaching your exact spot shortly."
    elif any(w in m for w in ["battery", "booster", "jump", "cable"]):
        return "Yes, heavy-duty 12V lithium booster pack and jumper leads are loaded in my vehicle."
    elif any(w in m for w in ["tyre", "tire", "jack", "stepney", "puncture"]):
        return "Yes, hydraulic bottle jack and electric inflator with tubeless puncture kit are ready."
    elif any(w in m for w in ["call", "phone", "reach", "ring"]):
        return "Yes, I will call your phone the moment I pull up behind your car. Stay inside safely!"
    elif any(w in m for w in ["hurry", "fast", "urgent", "emergency", "night", "dark", "scared"]):
        return "Understood! Navigating via the fastest corridor, reaching as swiftly as safely possible."
    else:
        return "Received your update. Traffic is moving smoothly, on my way right to your GPS coordinates!"

@router.post("/chat/{request_id}", response_model=ChatMessage)
def send_chat_message(request_id: str, payload: ChatMessageCreate):
    now_iso = datetime.utcnow().isoformat()
    msg = {
        "id": f"msg-{uuid.uuid4().hex[:6]}",
        "request_id": request_id,
        "sender": payload.sender,
        "message": payload.message,
        "timestamp": now_iso,
    }
    if request_id not in CHAT_MESSAGES:
        CHAT_MESSAGES[request_id] = []
    CHAT_MESSAGES[request_id].append(msg)

    # Contextual mechanic response if sender is user
    if payload.sender == "user":
        mech_reply_text = _generate_mechanic_reply(payload.message)
        mech_msg = {
            "id": f"msg-{uuid.uuid4().hex[:6]}",
            "request_id": request_id,
            "sender": "mechanic",
            "message": mech_reply_text,
            "timestamp": datetime.utcnow().isoformat(),
        }
        CHAT_MESSAGES[request_id].append(mech_msg)

    return msg
