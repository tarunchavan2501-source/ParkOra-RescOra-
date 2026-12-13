# 🅿️ ParkWise Pune — AI-Based Parking Demand Prediction

> **Smart India Hackathon (SIH) Internal Evaluation & Prototype**  
> AI-powered demand forecasting, dynamic slot reservation, and contactless QR passes for Pune & PCMC urban corridors.

---

## 📚 Essential Project Documentation

* 📖 **[Comprehensive Project Overview (PROJECT_OVERVIEW.md)](./PROJECT_OVERVIEW.md)** — Complete architecture, problem statement, ML methodology, and feature breakdown.
* 🎬 **[SIH Demo Script & Presentation Guide (DEMO_SCRIPT.md)](./DEMO_SCRIPT.md)** — 3–5 minute step-by-step judge walkthrough with exact spoken lines.
* 🚀 **[Server Start & Hosting Guide (SERVER_START_GUIDE.md)](./SERVER_START_GUIDE.md)** — How to run on Localhost, Wi-Fi LAN, or Cloudflare Public HTTPS Tunnel.
* ❓ **[Judge Q&A Preparation Cheat Sheet (Question that might Judge Ask.md)](../Question%20that%20might%20Judge%20Ask.md)** — Technical answers to tough evaluators' questions.

---

## ⚡ Quick Start (1-Click Launch)

Double-click either batch script in the root directory:
* **`start_local.bat`** — Starts FastAPI backend and Vite frontend on `http://localhost:5173`.
* **`start_with_cloudflare.bat`** — Starts backend, frontend, and creates a public HTTPS link for mobile testing.

---

## 🛠️ Tech Stack
* **Frontend:** React 18, Vite 5, Tailwind CSS, Leaflet, React-Leaflet, Recharts, Lucide-React, QRCode.react
* **Backend:** FastAPI, Uvicorn, Python 3.10+
* **Machine Learning:** Scikit-Learn (`RandomForestRegressor`, R² = 96.6%, RMSE = 4.2%)
* **Spatial Computations:** Haversine Spherical Distance Algorithm
