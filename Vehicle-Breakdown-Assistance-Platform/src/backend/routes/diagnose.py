from fastapi import APIRouter
from src.backend.models.schemas import DiagnoseRequest, DiagnoseResponse

router = APIRouter(prefix="/api", tags=["AI Diagnosis"])

KNOWLEDGE_BASE = [
    {
        "keywords": ["battery", "click", "crank", "start", "dead", "dim", "light", "jump"],
        "probable_cause": "Discharged or Dead 12V Battery / Loose Terminal Clamp",
        "severity": "MODERATE",
        "diy_checklist": [
            "Turn off headlights, AC, and music system to conserve residual charge.",
            "Inspect battery terminals under hood for white powdery corrosion or loose clamps.",
            "Do NOT repeatedly crank the starter motor (this burns the starter solenoid).",
            "If another vehicle is present, attempt jumper cable startup with red (+) first.",
        ],
        "recommended_service": "Mobile Battery Jumpstart and Voltage Diagnostic",
        "estimated_cost_inr": "Rs 350 - Rs 600 (Jumpstart) / Rs 3,500 - Rs 5,500 (Replacement)",
        "safety_warning": "Keep flames away from the battery; lead-acid cells emit flammable hydrogen gas.",
    },
    {
        "keywords": ["smoke", "steam", "heat", "hot", "coolant", "radiator", "overheat", "temperature"],
        "probable_cause": "Cooling System Failure (Radiator Hose Rupture / Water Pump Failure)",
        "severity": "CRITICAL",
        "diy_checklist": [
            "PULL OVER IMMEDIATELY and turn off ignition to prevent cylinder head warping.",
            "Turn hazard lights ON and open the car hood to assist natural convective cooling.",
            "DO NEVER open radiator cap while engine is steaming (severe burn risk!).",
            "Wait 20-30 minutes until engine cools before inspecting coolant reservoir level.",
        ],
        "recommended_service": "Flatbed Towing / Mobile Coolant Flush and Pressure Test",
        "estimated_cost_inr": "Rs 600 - Rs 1,200 (Hose/Coolant) / Rs 1,500 - Rs 2,500 (Towing)",
        "safety_warning": "Pressurized coolant can reach 120 C and causes catastrophic second-degree burns.",
    },
    {
        "keywords": ["tyre", "tire", "puncture", "flat", "wobble", "air", "burst", "blowout", "nail"],
        "probable_cause": "Tire Puncture or Sidewall Air Loss",
        "severity": "LOW",
        "diy_checklist": [
            "Coast gently to a level asphalt shoulder; avoid sudden braking.",
            "Engage handbrake firmly and put car in 1st gear or P (Park).",
            "Place reflective warning triangle 30 meters behind your vehicle.",
            "If you have a spare wheel and jack, loosen lug nuts before hoisting the car.",
        ],
        "recommended_service": "On-Site Tubeless Puncture Plug / Stepney Tyre Replacement",
        "estimated_cost_inr": "Rs 200 - Rs 450",
        "safety_warning": "Never change a tyre on the highway traffic side without adequate shoulder clearance.",
    },
    {
        "keywords": ["brake", "squeal", "grind", "soft", "spongy", "fluid", "pedal"],
        "probable_cause": "Worn Brake Pads / Hydraulic Master Cylinder Fluid Loss",
        "severity": "CRITICAL",
        "diy_checklist": [
            "Do NOT drive at highway speeds; test pedal resistance at crawling speed.",
            "Check brake fluid master cylinder reservoir level under hood.",
            "If pedal sinks to floor, use engine braking (downshift) and gentle handbrake.",
            "Keep emergency hazard lights blinking continuously.",
        ],
        "recommended_service": "Immediate Recovery Towing to Nearest Brake Specialist",
        "estimated_cost_inr": "Rs 1,200 - Rs 3,000",
        "safety_warning": "Driving with spongy or failing hydraulic brakes is extremely hazardous.",
    }
]

@router.post("/diagnose", response_model=DiagnoseResponse)
def diagnose_issue(payload: DiagnoseRequest):
    query = payload.symptoms.lower()
    best_match = None
    max_score = 0
    for item in KNOWLEDGE_BASE:
        score = sum(1 for kw in item["keywords"] if kw in query)
        if score > max_score:
            max_score = score
            best_match = item

    if not best_match:
        best_match = {
            "probable_cause": "General Engine / Electrical Malfunction (Diagnostics Required)",
            "severity": "MODERATE",
            "diy_checklist": [
                "Pull over safely to the nearest paved shoulder and switch hazard lights on.",
                "Inspect instrument cluster for warning lights (Check Engine, Oil, Battery).",
                "Ensure all passengers exit from non-traffic side (left doors in India).",
                "Call verified roadside mechanic to perform OBD-II scanning.",
            ],
            "recommended_service": "General Mechanical Inspection and OBD Scanner Diagnosis",
            "estimated_cost_inr": "Rs 500 - Rs 1,000",
            "safety_warning": "Avoid continuous engine cranking or tampering with high-voltage relays.",
        }

    return {
        "symptoms": payload.symptoms,
        "probable_cause": best_match["probable_cause"],
        "severity": best_match["severity"],
        "diy_checklist": best_match["diy_checklist"],
        "recommended_service": best_match["recommended_service"],
        "estimated_cost_inr": best_match["estimated_cost_inr"],
        "safety_warning": best_match["safety_warning"],
    }
