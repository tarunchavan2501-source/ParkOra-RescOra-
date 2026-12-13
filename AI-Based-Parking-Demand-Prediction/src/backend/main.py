"""
Main FastAPI app — the entry point of the backend.

SIMPLE EXPLANATION:
    This is the "front door" of your server. It:
    1. Creates the FastAPI app
    2. Allows the frontend to talk to it (CORS)
    3. Connects all the route files (endpoints)
    
    TO RUN:
        python -m uvicorn src.backend.main:app --reload
    
    THEN OPEN:
        http://localhost:8000/docs
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from src.backend.routes.parking import router as parking_router
from src.backend.routes.predict import router as predict_router
from src.backend.routes.operations import router as operations_router

app = FastAPI(
    title="🅿️ AI Parking Demand Prediction API",
    description="Smart parking platform — Internal SIH 2026",
    version="0.1.0",
)

# Let the React frontend (different port) talk to this backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Connect routes
app.include_router(parking_router)
app.include_router(predict_router)
app.include_router(operations_router)


@app.get("/", tags=["Health"])
def root():
    """Health check — confirms server is running."""
    return {
        "status": "running",
        "message": "🅿️ AI Parking API is live!",
        "docs": "Go to /docs to test endpoints",
    }
