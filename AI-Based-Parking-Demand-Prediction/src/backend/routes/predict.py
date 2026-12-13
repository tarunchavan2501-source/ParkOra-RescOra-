"""
Demand prediction API route.

SIMPLE EXPLANATION:
    GET /api/predict-demand?lot_id=lot-003&hour=14&day_of_week=0&weather=clear&nearby_event=0
    
    → Returns: "We predict this lot will be 78.5% full"
    
    This endpoint loads the trained ML model and uses it to 
    answer the question: "How busy will parking lot X be at time Y?"
"""

from fastapi import APIRouter, Query

router = APIRouter(prefix="/api", tags=["Demand Prediction"])


@router.get("/predict-demand")
def predict_demand(
    lot_id: str = Query(..., description="Lot ID, e.g. lot-001"),
    hour: int = Query(..., ge=0, le=23, description="Hour of day (0-23)"),
    day_of_week: int = Query(0, ge=0, le=6, description="0=Monday ... 6=Sunday"),
    weather: str = Query("clear", description="clear, cloudy, or rainy"),
    nearby_event: int = Query(0, ge=0, le=1, description="0=no event, 1=event nearby"),
):
    """
    Predict parking occupancy % for a lot at a given time.
    
    Try it:
    - lot_id=lot-003, hour=14, day_of_week=0, weather=clear, nearby_event=0
    - lot_id=lot-006, hour=12, day_of_week=5, weather=rainy, nearby_event=1
    """
    from src.ml.predict import predict_demand as ml_predict

    predicted = ml_predict(lot_id, hour, day_of_week, weather, nearby_event)

    return {
        "lot_id": lot_id,
        "hour": hour,
        "day_of_week": day_of_week,
        "weather": weather,
        "nearby_event": nearby_event,
        "predicted_occupancy_percent": predicted,
    }
