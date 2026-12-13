"""
Load trained model and make predictions.

SIMPLE EXPLANATION:
    This file loads the saved model (demand_model.pkl) and uses it
    to predict: "How full will this parking lot be at this time?"
    
    The API route calls predict_demand() with:
    - lot_id: which parking lot
    - hour: what time (0-23)
    - day_of_week: 0=Monday ... 6=Sunday
    - weather: "clear", "cloudy", or "rainy"
    - nearby_event: 0 or 1
    
    And gets back: predicted occupancy % (e.g. 78.5)
"""

import os
import pickle

BASE_DIR = os.path.normpath(os.path.join(os.path.dirname(__file__), "..", ".."))
MODEL_PATH = os.path.join(BASE_DIR, "models", "demand_model.pkl")
ENCODERS_PATH = os.path.join(BASE_DIR, "models", "label_encoders.pkl")

# Load model and encoders once (not on every request)
_model = None
_encoders = None


def _load():
    global _model, _encoders
    if _model is None:
        with open(MODEL_PATH, "rb") as f:
            _model = pickle.load(f)
        with open(ENCODERS_PATH, "rb") as f:
            _encoders = pickle.load(f)


def predict_demand(lot_id: str, hour: int, day_of_week: int, weather: str, nearby_event: int) -> float:
    """
    Predict parking occupancy %.
    Returns a float between 0 and 100.
    """
    _load()

    try:
        lot_encoded = _encoders["lot"].transform([lot_id])[0]
    except Exception:
        # Zone Archetype Transfer Learning for newly onboarded facilities
        archetype_map = {
            "lot-009": "lot-005",  # Wakad inherits IT Corridor archetype (Hinjewadi)
            "lot-010": "lot-007",  # Akurdi Station inherits Commuter Transit archetype (Station)
            "lot-011": "lot-002",  # Nigdi inherits Commercial/Civic archetype (FC Road)
            "lot-012": "lot-004",  # Talegaon MIDC inherits Industrial/Shift Transit archetype
            "lot-013": "lot-008",  # Pimpri inherits Suburban Commercial archetype (Aundh)
        }
        fallback_id = archetype_map.get(lot_id, _encoders["lot"].classes_[0])
        lot_encoded = _encoders["lot"].transform([fallback_id])[0]

    try:
        weather_encoded = _encoders["weather"].transform([weather.lower()])[0]
    except Exception:
        weather_encoded = _encoders["weather"].transform(["clear"])[0]

    features = [[lot_encoded, hour, day_of_week, weather_encoded, nearby_event]]
    prediction = _model.predict(features)[0]

    # Clamp to 0-100
    return round(max(0, min(100, prediction)), 1)
