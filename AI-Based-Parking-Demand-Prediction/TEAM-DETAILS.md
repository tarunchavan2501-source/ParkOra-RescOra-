# 🚀 Team Rocket — Member Profiles, Engineering Contributions & Presentation Roles

> **Team Name:** **Team Rocket**  
> **Hackathon:** Smart India Hackathon (SIH 2026) — Internal Hackathon Grand Finalist  
> **Project Name:** **ParkNRescue** — Unified AI-Based Smart Parking Demand Prediction & Rapid Roadside Breakdown Assistance Ecosystem  
> **Target Municipal Region:** Pune Metropolitan Area (PMC, PCMC, PMRDA, & Pune Traffic Police 112)  
> **Live Prototype Endpoints:**  
> • **Smart Parking Platform:** `http://localhost:5173` (API: `http://localhost:8000`)  
> • **Kinetic Rescue RSA Platform:** `http://localhost:5174` (API: `http://localhost:8001`)  
> • **Mobile Wi-Fi Access:** `http://192.168.66.53:5173` and `http://192.168.66.53:5174`  

---

## 📋 Executive Team Summary

| # | Member Name | Official Role | Core Technical Specialization |
| :-: | :--- | :--- | :--- |
| **1** | **Syed Zaid** | **Team Leader** & Full-Stack Systems Architect | Dual-microservices architecture, unified ecosystem hub, interactive evaluator sandbox, and cross-platform state synchronization. |
| **2** | **Tarun S Chavan** | **Core ML Engineer** & Data Scientist | 100-tree `RandomForestRegressor` time-series model (96.61% $R^2$), multi-factor feature engineering, sub-2ms memory inference. |
| **3** | **Aditya Surwase** | **IoT Edge & Geospatial Data Engineer** | 13 Pune facilities mapping (1,560+ bays), CARTO/Leaflet GIS vector engine, Haversine nearest-mechanic spatial triangulation. |
| **4** | **Swaranjali Sunil Kumbhar** | **UI/UX Strategist** & Citizen Journey Lead | Mobile-first ergonomics ($\ge 44\text{px}$ touch targets across 375px–768px viewports), cryptographic QR passes, and boom barrier state machine. |
| **5** | **Mohammad Misbahullah Khatib** | **Backend Systems Lead** & API Architect | Dual high-throughput FastAPI ASGI servers (Ports 8000 & 8001), Pydantic v2 data validation, atomic slot reservation, and incident state machines. |
| **6** | **Mubin Imran Jahagirdar** | **DevOps, Security & QA Lead** | Zero-error AST syntax compliance (`ast_check.js`), production Vite bundling, cross-origin resource sharing (CORS), and stress testing. |

---

## 🛠️ Detailed Member Profiles & Codebase Contributions

### 1. Syed Zaid (Team Leader)
* **Official Role:** Full-Stack Systems Architect & AI Integration Lead
* **Key Technologies:** React 18, Vite, FastAPI, Python, Tailwind CSS, System Architecture, REST APIs
* **Concrete Codebase Contributions:**
  * **Dual Microservice Architecture:** Orchestrated the architectural bridge unifying two standalone platforms—**Smart Parking Demand Prediction** (`AI-Based-Parking-Demand-Prediction`) and **Kinetic Rescue RSA** (`Vehicle-Breakdown-Assistance-Platform`)—into a cohesive smart mobility ecosystem.
  * **Master Ecosystem Portal (`src/frontend/pages/Home.jsx`):** Designed and developed the high-impact cybernetic homepage featuring active platform launchers, municipal live telemetry counters, and technical architecture diagrams.
  * **Interactive Evaluator Simulation Sandbox:** Built the live simulation widget on the homepage allowing judges to stress-test monsoon precipitation (+18% demand), IPL match surges (+35%), and roadside emergency dispatch workflows in real time.
  * **Dynamic Cross-Platform Router (`PlatformSwitcher.jsx`):** Authored dynamic IP resolution logic (`window.location.hostname`) enabling seamless transitions between port 5173 and port 5174 over local Wi-Fi (`192.168.66.53`) without hardcoded localhost dependencies.
* **Presentation Script / What to Say to Evaluators:**
  > *"As Team Leader and Systems Architect, I designed the macro-architecture of ParkNRescue. We recognized that urban traffic congestion cannot be solved by addressing parking or breakdowns in isolation—30% to 40% of inner-city traffic is caused by drivers cruising for parking, while stalled vehicles cause massive secondary expressway bottlenecks. By integrating pre-trip predictive parking with sub-12 minute roadside rescue, we solve both scheduled and unscheduled traffic bottlenecks through a single municipal data pipeline."*

---

### 2. Tarun S Chavan
* **Official Role:** Core Machine Learning Engineer & Predictive Modeling Specialist
* **Key Technologies:** Python, scikit-learn, pandas, NumPy, RandomForestRegressor, Model Serialization
* **Concrete Codebase Contributions:**
  * **Model Training Pipeline (`src/ml/train_model.py`):** Formulated, trained, and evaluated a 100-tree `RandomForestRegressor` model across 17,281 empirical records, achieving a **96.61% $R^2$ validation score** and a Mean Absolute Error (MAE) of **$4.89\%$**.
  * **Multi-Factor Feature Engineering:** Preprocessed and encoded 5 critical feature vectors:
    1. `lot_id` (facility baseline capacity and commercial density) — **12.1% feature weight**
    2. `hour` (diurnal commuter rhythm, 00:00–23:00) — **82.6% feature weight**
    3. `day_of_week` (weekday IT hubs vs. weekend retail corridors) — **3.3% feature weight**
    4. `nearby_event` (localized stadium/concert surge spikes) — **1.5% feature weight**
    5. `weather` (monsoon precipitation shifts toward private vehicles) — **0.5% feature weight**
  * **High-Speed Inference Engine (`src/ml/predict.py`):** Serialized the trained model (`models/demand_model.pkl`, 50.8 MB) and implemented memory-resident caching, achieving an inference latency of **$<2\text{ms}$** per query.
* **Presentation Script / What to Say to Evaluators:**
  > *"Our predictive engine forecasts parking occupancy up to 24 hours in advance with 96.61% accuracy. We deliberately selected a 100-tree Random Forest Regressor over deep learning LSTMs because it delivers sub-2ms inference latency on standard CPUs, requires zero expensive GPU infrastructure for municipal servers, and demonstrates near-zero risk of overfitting on tabular temporal data."*

---

### 3. Aditya Surwase
* **Official Role:** IoT Edge & Geospatial Data Engineer
* **Key Technologies:** Leaflet, React-Leaflet, CARTO Basemaps, Haversine Spatial Math, Geolocation API
* **Concrete Codebase Contributions:**
  * **13 Pune Transit Facilities Mapping:** Geocoded and integrated **13 high-density commercial & transit hubs** across Pune and PCMC (including Phoenix Marketcity, Pune Railway Station, FC Road, Hinjewadi Phase 1, Baner High Street, and Wakad), tracking **1,560+ live smart parking bays**.
  * **Haversine Great-Circle Algorithm:** Implemented geospatial mathematical distance calculations ($R = 6,371\text{ km}$) to locate the nearest vacant lot to a commuter and triangulate the closest certified roadside mechanic to a stranded vehicle.
  * **CARTO Vector Maps & Leaflet GIS (`MapView.jsx`):** Configured dynamic map rendering with custom cluster icons, live occupancy badges (Green: *Plenty of Bays*, Amber: *Filling Fast*, Red: *Almost Full*), and EV fast-charger radius filters.
* **Presentation Script / What to Say to Evaluators:**
  > *"I led the geospatial and facility mapping pipeline. Across Pune's 13 monitored hubs, our spatial engine uses the Haversine formula to compute exact great-circle distances and ETAs in real time. This ensures drivers are routed to lots that are not only close, but guaranteed to have open bays upon arrival."*

---

### 4. Swaranjali Sunil Kumbhar
* **Official Role:** UI/UX Strategist & Citizen Journey Lead
* **Key Technologies:** Tailwind CSS, React 18, Mobile Ergonomics (WCAG), qrcode.react, Lucide Icons
* **Concrete Codebase Contributions:**
  * **Mobile-First Touch Ergonomics:** Spearheaded responsive optimization across 375px (iPhone SE), 390px (iPhone standard), 428px (large phone), and 768px (tablet) screen viewports, ensuring every interactive element adheres to the **$\ge 44\text{px} \times 44\text{px}$** touch target standard with zero horizontal scrolling.
  * **Contactless QR Pass & Gate Simulation (`ReserveModal.jsx`):** Integrated `qrcode.react` to generate vector QR pass tokens, live duration countdowns, sticky expiration warnings (<15 mins), "+1 Hr Extend" actions, and a simulated boom barrier state machine (`LOCKED` → `SCANNING` → `VERIFIED` → `GATE OPEN`).
  * **Bilingual Citizen Accessibility:** Designed the complete bilingual user flow (English & Hindi) across all forms, filters, and digital parking receipts.
* **Presentation Script / What to Say to Evaluators:**
  > *"We engineered ParkNRescue with a zero-barrier citizen philosophy. The platform operates as a lightweight Progressive Web App that loads in under 1.5 seconds on any mobile browser without an App Store download. Our contactless digital QR passes clear barriers in under 3 seconds, eliminating physical paper tickets entirely."*

---

### 5. Mohammad Misbahullah Khatib
* **Official Role:** Backend Systems Lead & API Reliability Architect
* **Key Technologies:** FastAPI, Uvicorn, Python 3.10+, Pydantic v2, RESTful Design, State Machines
* **Concrete Codebase Contributions:**
  * **Dual FastAPI Microservices (`src/backend/main.py`):** Built and structured high-throughput asynchronous REST microservices on Port 8000 (Parking Service) and Port 8001 (Kinetic Rescue RSA Service).
  * **Pydantic v2 Data Validation:** Defined strict request/response schemas for parking reservations, occupancy predictions, vehicle fault triage, and roadside incident tickets.
  * **Atomic Slot Reservation Engine:** Engineered the `/api/reserve-slot` endpoint with state locking and real-time bay inventory deduction to prevent race conditions or double-booking during peak rush hours.
  * **Incident Lifecycle State Machine:** Built the end-to-end roadside incident dispatch lifecycle (`Pending` → `Dispatched` → `En-Route` → `Arrived` → `Resolved`), complete with automated PMRDA and Police 112 emergency routing.
* **Presentation Script / What to Say to Evaluators:**
  > *"I architected our backend services using Python FastAPI and Pydantic v2. Our microservices handle asynchronous request routing with strict data validation and atomic state locks. This guarantees that bay reservations cannot be double-booked during demand spikes and allows the system to seamlessly feed telemetry into municipal Smart City ICCC dashboards."*

---

### 6. Mubin Imran Jahagirdar
* **Official Role:** DevOps, Security & Quality Assurance Lead
* **Key Technologies:** Babel AST, Vite Bundling, CORS Configuration, Network Tunneling, QA Testing
* **Concrete Codebase Contributions:**
  * **Automated AST Validation (`ast_check.js`):** Authored a custom Babel AST parsing and traversal script that scanned all `.jsx`, `.tsx`, and `.js` files across both codebases, certifying **0 duplicate JSX attributes and 0 compilation errors**.
  * **Vite Production Bundling:** Optimized Vite build configs and code-splitting, achieving clean production builds (`npm run build` exits with code 0 in 14s for Breakdown and 28s for Parking).
  * **Network Security & Cross-Origin (CORS) Configuration:** Configured host binding (`0.0.0.0`), port routing, and permissive CORS headers, enabling cross-device mobile testing over local Wi-Fi.
  * **End-to-End Stress Testing & Resiliency:** Conducted endpoint latency profiling and verified client-side fallback mechanisms (graceful localStorage persistence and mock fallbacks when external APIs are unavailable).
* **Presentation Script / What to Say to Evaluators:**
  > *"My responsibility was system resilience, security, and deployment pipelines. Both of our production frontend bundles compile with zero errors and zero duplicate attributes, and our network topology allows the entire platform to be demonstrated locally over Wi-Fi without reliance on external cloud servers."*

---

## 🎤 Presentation Strategy: Slide Allocation for SIH 2026 Deck

| Slide # | Slide Title | Primary Presenter | Key Focus Area |
| :---: | :--- | :--- | :--- |
| **Slide 1** | **Title, Team Rocket & Ecosystem Overview** | **Syed Zaid** | High-level vision, team introduction, dual-platform integration, and target municipal bodies (PMC/PCMC/PMRDA). |
| **Slide 2** | **The Dual Urban Crisis & Solution** | **Swaranjali Sunil Kumbhar** | Explaining the 30%–40% cruising congestion problem, roadside breakdown gridlocks, and our dual-pillar solution. |
| **Slide 3** | **ML Pipeline & 4-Layer Architecture** | **Tarun S Chavan** & **Mohammad Misbahullah Khatib** | Tarun explains the 96.61% $R^2$ ML model and feature weights; Misbahullah explains the FastAPI pipeline and async data flow. |
| **Slide 4** | **Feasibility & Working Prototype** | **Aditya Surwase** | Explaining the 13 Pune facilities, GIS mapping, and the 3-phase municipal hardware integration roadmap. |
| **Slide 5** | **Impact, Social Benefits & SDG 11** | **Syed Zaid** or **Swaranjali** | Explaining -22% CO2 reduction, 15–20 minutes saved per commuter daily, and <12 min breakdown clearance. |
| **Slide 6** | **Future Scope, Live Demo & Q&A** | **Mubin Imran Jahagirdar** & **All Team** | Mubin highlights system reliability and future roadmap (YOLOv8 CV, FASTag); all members answer questions in their domain. |

---

## 🎯 Evaluator Q&A Defense Quick Guide

1. **"Why combine Smart Parking and Roadside Breakdown Assistance into one platform?"**  
   * **Answer (Syed Zaid / Swaranjali):** Parking tackles *planned* traffic (cruising accounts for 30%–40% of localized congestion), while roadside assistance tackles *unplanned* traffic (a stalled car creates a 3–5 km gridlock wave). Both are required for true corridor decongestion under one municipal data platform.
2. **"Why use Random Forest instead of Deep Learning (LSTM / Transformers)?"**  
   * **Answer (Tarun S Chavan):** Random Forest achieved **96.61% $R^2$ accuracy** with **$<2\text{ms}$ inference latency** on standard CPU, without requiring expensive GPU servers for municipal bodies.
3. **"How does the system handle real-world deployment without physical sensors?"**  
   * **Answer (Aditya Surwase / Mohammad Misbahullah):** Our system uses pre-trip digital reservation. If 50 bays are pre-booked, our inventory automatically adjusts available slots for drive-ins, providing deterministic inventory control even before physical barrier loops are connected.
4. **"Is this platform responsive and accessible to everyday citizens on phones?"**  
   * **Answer (Mubin Imran / Swaranjali):** Yes, 100%. Tested across 375px to 768px viewports with touch targets $\ge 44\text{px}$, verified with 0 AST errors, and running live over local Wi-Fi without requiring app store installation.
