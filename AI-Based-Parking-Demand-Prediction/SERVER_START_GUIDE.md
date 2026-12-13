# 🚀 ParkWise SIH — Complete Server Launch & Hosting Guide

This guide provides **step-by-step instructions** to run the ParkWise project across all environments:
1. **Localhost (Standard Development)**
2. **Same Wi-Fi Network (Mobile Phones & Teammates)**
3. **Worldwide Cloudflare Tunnel (Anywhere in the World / 4G / 5G / Judges)**
4. **1-Click Launch Scripts (`.bat`)**
5. **Troubleshooting & Port Fixes**

---

## 🏗️ Architecture & Port Mapping

| Component | Technology | Default Port | Description |
| :--- | :--- | :--- | :--- |
| **Backend API** | FastAPI + Uvicorn | `8000` | ML Demand Prediction Model & Telemetry API |
| **Frontend UI** | Vite + React + Tailwind | `5173` | Responsive Web App & PWA Interface |
| **Reverse Proxy** | Vite Internal Proxy | `/api` -> `8000` | Frontend forwards all `/api` calls to port 8000 |
| **Public Tunnel** | Cloudflare (`cloudflared`) | HTTPS | Worldwide tunnel pointing to `http://localhost:5173` |

> 💡 **Key Design Highlight:** Because Vite reverse-proxies `/api` directly to FastAPI (`http://127.0.0.1:8000`), **you only ever need to expose port 5173**! Both frontend and backend work seamlessly through a single URL without CORS issues.

---

## 💻 Method 1: Standard Terminal / Command Prompt

Open two terminal tabs (PowerShell or Command Prompt) in the project directory:  
`d:\Codes\Project\Internal SIH\AI-Based-Parking-Demand-Prediction`

### Terminal 1 — Start Backend (FastAPI)
```powershell
cd "d:\Codes\Project\Internal SIH\AI-Based-Parking-Demand-Prediction"
python -m uvicorn src.backend.main:app --port 8000 --reload
```
* **Status Check:** Terminal should show:  
  `INFO: Application startup complete. Uvicorn running on http://127.0.0.1:8000`
* **Test in Browser:** Open [http://localhost:8000/docs](http://localhost:8000/docs) (Swagger UI)

---

### Terminal 2 — Start Frontend (Vite + React)
```powershell
cd "d:\Codes\Project\Internal SIH\AI-Based-Parking-Demand-Prediction"
npm run dev -- --port 5173 --host
```
* **Status Check:** Terminal should show:  
  `➜ Local: http://localhost:5173/`  
  `➜ Network: http://<YOUR_IP>:5173/`
* **Test in Browser:** Open [http://localhost:5173](http://localhost:5173)

---

## 📶 Method 2: Same Wi-Fi Access (Mobile Phone / Teammates)

Use this method to demo the mobile UI directly on physical smartphones connected to the **same Wi-Fi router or mobile hotspot**.

### Step 1: Start Backend & Frontend
Follow **Method 1** above (ensure `--host` flag is used on frontend).

### Step 2: Find Your Laptop's Local IP Address
In a PowerShell window, run:
```powershell
ipconfig
```
Look for **Wireless LAN adapter Wi-Fi** -> **IPv4 Address** (e.g. `10.44.39.98` or `192.168.1.15`).

### Step 3: Open on Any Mobile Phone
Open Chrome / Safari on any phone connected to the same Wi-Fi and enter:
```text
http://<YOUR_LOCAL_IP>:5173
Example: http://10.44.39.98:5173
```
> ⚠️ **Firewall Tip:** If the phone cannot connect, ensure Windows Defender Firewall allows Node.js on "Private Networks", or test using Method 3 below.

---

## 🌍 Method 3: Cloudflare Tunnel (Worldwide Access / Mobile Data 4G/5G / Judges)

Use this when you want anyone to open the project **without being on your Wi-Fi** (e.g. hackathon judges, remote evaluation, mobile 4G/5G).

* **Zero configuration / Zero port forwarding**
* **Free, green-padlock HTTPS link**
* **No password or signup required**
* `cloudflared.exe` is already pre-installed in the project folder!

### Step 1: Start Backend & Frontend
Make sure Terminal 1 (Backend on 8000) and Terminal 2 (Frontend on 5173) are running.

### Step 2: Start Cloudflare Tunnel in Terminal 3
```powershell
cd "d:\Codes\Project\Internal SIH\AI-Based-Parking-Demand-Prediction"
.\cloudflared.exe tunnel --url http://localhost:5173
```

### Step 3: Copy Your Public HTTPS Link
Cloudflare will print a box in the terminal:
```text
+--------------------------------------------------------------------------------------------+
|  Your quick Tunnel has been created! Visit it at (it may take some time to be reachable):  |
|  https://xxxx-xxxx-xxxx.trycloudflare.com                                                  |
+--------------------------------------------------------------------------------------------+
```
Copy that link (e.g. `https://xxxx-xxxx.trycloudflare.com`) and send it to anyone or open it on your phone!

---

## 🔄 Method 4: Alternative Free Public Tunnels

If Cloudflare is temporarily unavailable on your network, use these instant alternatives:

### Option A: Localtunnel
```powershell
npx --yes localtunnel --port 5173
```
* Prints: `your url is: https://xxxx.loca.lt`
* When opening for the first time, it asks for your IP password. Get your IP by running:
  ```powershell
  curl -s https://loca.lt/mytunnelpassword
  ```

### Option B: Pinggy (via SSH)
```powershell
ssh -p 443 -R0:localhost:5173 -o StrictHostKeyChecking=no a.pinggy.io -T
```
* Gives an instant public HTTPS URL right in the terminal.

---

## ⚡ Method 5: 1-Click Startup Scripts (`.bat`)

Double-click these scripts to start everything without typing commands in terminals:

### 1. `start_local.bat` (Localhost & Same Wi-Fi)
Starts Backend and Frontend in separate windows simultaneously.

### 2. `start_with_cloudflare.bat` (Localhost + Worldwide Live Link)
Starts Backend, Frontend, and Cloudflare Tunnel all in 1 click.

---

## 🛠️ Troubleshooting & FAQ

### Q1: "Port 8000 or 5173 already in use"
If an old process didn't close properly, kill it with these commands:
```powershell
# Find and kill process on port 8000 (Backend)
netstat -ano | findstr :8000
taskkill /F /PID <PID_NUMBER>

# Find and kill process on port 5173 (Frontend)
netstat -ano | findstr :5173
taskkill /F /PID <PID_NUMBER>
```

### Q2: "403 Forbidden / Invalid Host Header" when opening Cloudflare link
This is already configured in `vite.config.js`:
```javascript
server: {
  port: 5173,
  host: true,
  allowedHosts: true,  // <-- Allows all tunnel domains
  proxy: {
    '/api': {
      target: 'http://127.0.0.1:8000',
      changeOrigin: true,
    }
  }
}
```

### Q3: How to test that the API is working?
Run this curl command in any terminal:
```powershell
curl http://localhost:5173/api/parking-lots
```
If it returns JSON with 13 parking lots, frontend and backend proxying are 100% operational!

### Q4: How to install as an App on Mobile?
1. Open the URL (`http://<YOUR_IP>:5173` or Cloudflare link) in Chrome or Safari on your phone.
2. Tap the browser menu (⋮ on Android or Share ⎋ on iOS).
3. Tap **"Add to Home Screen"** or **"Install App"**.
4. The app opens full-screen with no browser address bar!

