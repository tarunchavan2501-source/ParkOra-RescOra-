Q1. Ye real data hai ya synthetic?

Sir, SIH ke prototype phase me Pune Municipal Corporation (PMC) ka live IoT sensor feed publicly open nahi hai (due to municipal security and authorization protocols).

Isliye humne Pune Urban Mobility guidelines ke real-world patterns ko emulate karke ek high-fidelity 17,280+ records ka time-series dataset create kiya (incorporating weekday peaks, rainy weather surges, and event anomalies).

Lekin hamari ML pipeline (RandomForestRegressor) aur FastAPI backend 100% production-ready hain. Jaise hi PMC ke IoT magnetic sensors ya smart barrier cameras ka live API milega, hamara system bina frontend ya backend badle instant live telemetry ingest kar lega.

---

Q2. Ye toh central Pune ke liye hai, par dusri places ka kya jaise Hinjewadi, Wakad, Talegaon, Akurdi, Nigdi? Scalability kaise achieve hogi?

Sir, hamara architecture kisi single area ya city tak limited nahi hai, balki fully scalable aur modular hai via 3 core pillars:

1. Modular Plug-and-Play Onboarding (Zero Code Change):
   Jab bhi PCMC ya Highway Corridor me koi nayi parking banti hai (jaise Wakad, Akurdi, ya Talegaon MIDC), hamare system me ek line of code bhi nahi badalna padta. Sirf GPS Coordinates (Lat, Lng), Total Capacity, aur Base Rate backend me onboard hota hai aur Haversine Spatial Engine turant use discoverable bana deta hai.

2. Zone Archetype Clustering (ML Scalability):
   Machine Learning me har gully ke liye alag model nahi hota. Urban traffic 4 Master Archetypes me cluster hota hai:
   - IT Corridor Archetype (Hinjewadi Phase 1-3, Wakad): Mon-Fri 8:30-11:00 AM rush, weekend low.
   - Transit & Commuter Archetype (Pune Station, Akurdi Railway, Nigdi Bus Terminal): Continuous 6 AM - 11 PM Park & Ride traffic.
   - Industrial Corridor (Talegaon MIDC, Pimpri Auto Belt): 3-shift traffic spikes (7 AM, 3 PM, 11 PM).
   - Commercial / Retail (FC Road, Phoenix Mall): Evening aur weekend entertainment surge.
   Hamara Random Forest Regressor in Archetype weights ke basis par naye locations par accurate prediction deta hai (Cold-Start Problem Solved).

3. Dynamic GPS Geofencing:
   Driver chahe Nigdi me ho, Wakad highway par ho, ya Talegaon me — app user ke live GPS coordinates aur scrolling radius slider (1km - 20km) ke hisaab se nearest available bays real-time me render kar deta hai.