# AGENTS.md — AI-Based Parking Demand Prediction
 // ki dekhar hai
 kar le kuch bhoutni ke
 Double se bol
 right side me vehicle breakdown haina dekh dikha kya???????
 ab ye nhi ye toh parking kar hai folders me dekh 
## ⚠️ SCOPE LOCK — READ FIRST
This project is **ONLY** about AI-Based Parking Demand Prediction. Do not implement, suggest, or borrow any features from the Vehicle Breakdown Assistance Platform project (e.g. breakdown reporting, mechanic matching, SOS alerts, towing). If a feature is not listed below, it does not belong here. Stay strictly within this project's scope.

## Project Scope
Build a smart parking platform with AI-based demand prediction. Core focus is the PREDICTION model — this is the primary judging criterion for SIH internal. Keep everything else lean and functional, not feature-bloated.

### Must-have (MVP) features
1. Real-time slot availability (mock/simulated live data is fine)
2. AI demand prediction — forecast occupancy % for a lot at a given time
3. Nearest parking finder (map-based search)
4. Slot reservation (simple booking flow)
5. Navigation handoff to Maps

### Do NOT build (out of scope for this project)
- ANPR / license plate recognition
- Host/owner monetization marketplace
- Society Admin / RWA approval workflows
- Payment gateway integration (mock payment only)
- Multi-role gate security system
- Anything related to vehicle breakdown, mechanics, towing, or SOS — that is a separate project, not this one

## Tech Stack
- Backend: FastAPI (Python)
- ML: pandas + scikit-learn (regression) or simple LSTM for time-series demand prediction
- Database: Firebase Realtime DB (for live slot status) — fallback to SQLite/JSON mock if Firebase setup is delayed
- Web frontend: React (Vite) — **must be fully responsive (mobile + desktop) using Tailwind's responsive breakpoints (`sm:`, `md:`, `lg:`)**. No separate mobile app — the responsive web app is the mobile experience. Test every component on a mobile viewport (Chrome DevTools device toolbar) before considering it done.
- Maps: Leaflet (free, prefer this for demo)

## Folder Structure (create this exact structure first)
```
AI-Based-Parking-Demand-Prediction/
├── README.md
├── README_ai_parking_web_mobile_roadmap.md
├── data/                     # historical/synthetic dataset for training
├── docs/                     # wireframes, PPT, research notes
├── models/                   # saved trained model files (.pkl etc.)
├── src/
│   ├── backend/
│   │   ├── routes/           # parking-lots, predict, reserve, analytics
│   │   ├── models/           # pydantic schemas / DB models
│   │   └── utils/            # geolocation matching, mock data seeding
│   └── frontend/
│       ├── components/       # MapView, LotCard, ReserveModal, DemandChart
│       ├── pages/
│       └── services/         # API call wrappers
└── tests/
```

## API Contract (backend must expose these exactly)
```
GET    /api/parking-lots               # List parking lots with live availability
GET    /api/predict-demand?lot_id=&time=   # Predicted occupancy for a lot at a given time
GET    /api/nearby-parking?lat=&lng=&radius=   # Radius-based search
POST   /api/reserve-slot               # Reserve a parking slot
GET    /api/lot-status/:id             # Live occupancy status of a specific lot
GET    /api/analytics/:lotId           # Historical trends (for dashboard)
```

## Data Models
- **ParkingLot**: id, name, location (lat/lng), total_slots, available_slots, price_per_hour
- **DemandRecord**: lot_id, timestamp, occupancy_percent, day_of_week, weather, nearby_event
- **Reservation**: id, user_id, lot_id, slot_number, start_time, end_time, status
- **User**: id, name, phone, vehicle_number

## Coding Conventions
- Keep code concise, no unnecessary abstraction layers for a hackathon prototype
- Comment only where logic isn't obvious
- Mock data first, real integrations later — never block on missing real data
- Every backend route should work with mock data even before the ML model is trained
- The team working on this project is new to backend/ML development — after each step, explain in simple terms what was built and how to test it

## Working Process for the Agent
1. First create the exact folder structure above — nothing else.
2. Then read this file again before starting each phase below.
3. Do NOT jump ahead to a later phase until the current one is working end-to-end.

### Phase 1 — Backend skeleton + mock data
- Set up FastAPI app with the folder structure under `src/backend/`
- Implement `/api/parking-lots` and `/api/nearby-parking` using mock JSON data (5–10 fake lots with lat/lng in Pune)
- Give the exact command to run the server, and explain that endpoints can be tested at `http://localhost:8000/docs`

### Phase 2 — ML prediction model
- Generate a synthetic dataset in `data/` (time, day_of_week, weather, event_flag → occupancy_percent)
- Train a simple regression model in `src/ml/train_model.py` (create this folder if needed), save to `models/`
- Wire `/api/predict-demand` to load the model and return a prediction

### Phase 3 — Frontend (React, responsive)
- Map view (Leaflet) showing parking lots from `/api/parking-lots`
- Demand chart component consuming `/api/predict-demand`
- Reservation flow calling `/api/reserve-slot`
- Confirm layout works on both mobile and desktop viewports

### Phase 4 — Polish + demo prep
- Seed realistic mock data for a smooth demo
- Add analytics dashboard view using `/api/analytics/:lotId`
- Write a short demo script covering: search → view prediction → reserve → confirm

### Phase 5 — Feature Enhancements & Everyday User Friendliness
- Active Passes & Booking History drawer (persisted in localStorage, view digital QR pass anytime, cancel reservation)
- Cost & Duration Estimator (dynamic pricing preview for 1h, 2h, 4h, full day)
- Quick Landmark Presets (Pune Station, FC Road College, Phoenix Mall, Deccan)
- Interactive Toast Notifications (instant confirmation on slot reservation & copy pass)
- Vehicle Breakdown / Roadside Emergency Help banner (integrating teammate's breakdown service)

### Phase 6 — Mobile App Experience & PWA Responsiveness
- Native Mobile App Shell with touch-optimized Bottom Navigation Bar (Home, AI Predict, Finder, My Passes, Insights)
- Touch-friendly Bottom Sheet drawer on map for facility details & quick booking
- PWA (Progressive Web App) manifest and service worker configuration for "Add to Home Screen" installable app experience
- Safe-area insets, mobile touch targets (48px+), and responsive layout testing for all smartphone viewport sizes (iPhone, Android)

## Instruction
Start with Phase 1 now. After completing each phase, re-read this file before starting the next one. Stay within this project's scope at all times.
