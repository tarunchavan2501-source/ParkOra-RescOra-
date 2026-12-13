# AGENTS.md — Vehicle Breakdown Assistance Platform

## ⚠️ SCOPE LOCK — READ FIRST

This project is **ONLY** about the Vehicle Breakdown Assistance Platform. Do not implement, suggest, or borrow any features from the AI-Based Parking Demand Prediction project (e.g. parking lot search, demand prediction, slot reservation). If a feature is not listed below, it does not belong here. Stay strictly within this project's scope.

## Project Scope
Build a platform connecting drivers experiencing vehicle breakdowns with nearby mechanics/towing in real time. Core focus: fast reporting → matching → live tracking flow, plus SOS safety features. Keep it lean and functional for a hackathon demo, not over-engineered.

### Must-have (MVP) features
1. One-tap breakdown report (auto-capture location + issue type)
2. Nearest mechanic/towing match (radius-based, mock provider data)
3. Live tracking (mechanic ETA + location on map)
4. DIY troubleshooting guide (static checklist by issue type)
5. SOS / Emergency button (one-tap alert with location share)

### Differentiators (add after MVP works)
6. AI-based issue diagnosis (symptoms → probable cause)
7. Auto emergency contact alert (SOS auto-sends location to saved contact)
8. In-app chat with mechanic

### Do NOT build (out of scope)
- Payment/billing integration (mock only)
- Full mechanic-side business management system
- Insurance/RSA provider integrations
- Rating/review system (only add if all above is done early)
- Anything related to parking, parking demand prediction, or slot reservation — that is a separate project, not this one

## Tech Stack
- Backend: FastAPI (Python)
- Database: Firebase Realtime DB (for live tracking) — fallback to SQLite/JSON mock if setup is delayed
- Web frontend: React (Vite) — mechanic/admin dashboard + user web view. **Must be fully responsive (mobile + desktop) using Tailwind's responsive breakpoints (`sm:`, `md:`, `lg:`)**. No separate mobile app — the responsive web app is the mobile experience. Test every component on a mobile viewport (Chrome DevTools device toolbar) before considering it done.
- Maps: Leaflet (free, prefer for demo)
- Auth: Firebase Auth / simple JWT

## Folder Structure (create this exact structure first)
```
Vehicle-Breakdown-Assistance-Platform/
├── README.md
├── README_web_mobile_roadmap_RSA.md
├── assets/                   # icons, images
├── docs/                     # wireframes, PPT, research notes
├── src/
│   ├── backend/
│   │   ├── routes/           # breakdown, mechanics, sos, diagnose, chat
│   │   ├── models/           # pydantic schemas / DB models
│   │   └── utils/            # geolocation matching, mock data seeding
│   └── frontend/
│       ├── components/       # ReportForm, MapView, TrackingScreen, SOSButton, ChatBox
│       ├── pages/
│       └── services/         # API call wrappers
└── tests/
```

## API Contract (backend must expose these exactly)
```
POST   /api/report-breakdown        # Create a new breakdown request
GET    /api/nearby-mechanics        # Fetch mechanics within radius
GET    /api/track-status/:id        # Get live status/location of assigned mechanic
POST   /api/sos                     # Trigger emergency alert
POST   /api/diagnose                # AI symptom-based diagnosis
POST   /api/chat/:requestId         # Send/receive chat messages
```

## Data Models
- **User**: id, name, phone, emergency_contact, vehicle_info
- **BreakdownRequest**: id, user_id, location (lat/lng), issue_type, status (pending/matched/en_route/resolved), created_at
- **Mechanic**: id, name, phone, location (lat/lng), availability_status, rating
- **ChatMessage**: id, request_id, sender, message, timestamp

## Coding Conventions
- Keep code concise, no unnecessary abstraction layers for a hackathon prototype
- Comment only where logic isn't obvious
- Mock data first, real integrations later — never block on missing real data
- Every backend route should work with mock data from day one
- The team working on this project is new to backend development — after each step, explain in simple terms what was built and how to test it

## Working Process for the Agent
1. First create the exact folder structure above — nothing else.
2. Then read this file again before starting each phase below.
3. Do NOT jump ahead to a later phase until the current one is working end-to-end.

### Phase 1 — Backend skeleton + mock data
- Set up FastAPI app with the folder structure under `src/backend/`
- Implement `/api/report-breakdown` and `/api/nearby-mechanics` using mock JSON data (5–10 fake mechanics with lat/lng in Pune)
- Give the exact command to run the server, and explain that endpoints can be tested at `http://localhost:8000/docs`

### Phase 2 — Live tracking + SOS
- Wire `/api/track-status/:id` with simulated mechanic movement toward the user (for demo purposes)
- Implement `/api/sos` — triggers alert, mock-sends location to emergency contact

### Phase 3 — Frontend (React, responsive)
- Report form + map view (Leaflet) showing user location and matched mechanic
- Live tracking screen consuming `/api/track-status/:id`
- SOS button wired to `/api/sos`
- Confirm layout works on both mobile and desktop viewports

### Phase 4 — AI diagnosis + chat
- Implement `/api/diagnose` (simple keyword-to-cause mapping, or LLM API call)
- Basic chat UI + `/api/chat/:requestId`

### Phase 5 — Polish + demo prep
- Seed realistic mock data for a smooth demo
- Write a short demo script covering: report → match → track → SOS → resolve

## Instruction
Start with Phase 1 now. After completing each phase, re-read this file before starting the next one. Stay within this project's scope at all times.
