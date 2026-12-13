from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from src.backend.routes.breakdown import router as breakdown_router
from src.backend.routes.mechanics import router as mechanics_router
from src.backend.routes.tracking import router as tracking_router
from src.backend.routes.sos import router as sos_router
from src.backend.routes.diagnose import router as diagnose_router
from src.backend.routes.chat import router as chat_router

app = FastAPI(
    title="Vehicle Breakdown Assistance API (Kinetic Rescue)",
    description="Real-time roadside emergency dispatch, mechanic locator, and live tracking platform - Pune Smart City",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(breakdown_router)
app.include_router(mechanics_router)
app.include_router(tracking_router)
app.include_router(sos_router)
app.include_router(diagnose_router)
app.include_router(chat_router)

@app.get("/", tags=["Health"])
def health():
    return {
        "status": "online",
        "service": "Vehicle Breakdown Assistance and Roadside Rescue API",
        "region": "Pune and PCMC Metropolitan Corridor",
        "docs": "Visit /docs for OpenAPI swagger interface",
    }
