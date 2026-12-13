# ParkOra & RescOra

A Smart India Hackathon prototype combining two Pune mobility demos: smart parking demand prediction and roadside breakdown assistance.

## Live demo

**Project home:** [Open ParkOra & RescOra](https://tarunchavan2501-source.github.io/ParkOra-RescOra-/)

- [Open ParkOra — AI parking demand prediction](https://tarunchavan2501-source.github.io/ParkOra-RescOra-/AI-Based-Parking-Demand-Prediction/)
- [Open RescOra — roadside breakdown assistance](https://tarunchavan2501-source.github.io/ParkOra-RescOra-/Vehicle-Breakdown-Assistance-Platform/)

The site is hosted with GitHub Pages. The front ends include sample and browser-side fallback behavior for demonstration. GitHub Pages serves static files, so it does not run the Python/FastAPI backends; API-powered, persistent, or live dispatch behavior requires separately hosted backend services.

## Projects

### ParkOra

A parking discovery and reservation prototype with parking lot examples, demand estimation, map views, analytics, and a local demo booking flow. Its frontend is a React 18 and Vite app. The accompanying Python backend provides FastAPI routes and demand prediction utilities.

### RescOra

A roadside assistance prototype for reporting breakdowns, viewing simulated mechanic dispatch and tracking, using vehicle triage, and exploring emergency support flows. Its frontend is a React 18 and Vite app, with a separate FastAPI backend.

## Repository layout

```text
AI-Based-Parking-Demand-Prediction/   ParkOra frontend and backend
Vehicle-Breakdown-Assistance-Platform/ RescOra frontend and backend
github-pages/                         GitHub Pages home page
.github/workflows/pages.yml           Build and deploy workflow
```

## Run locally

Requirements: Node.js 20 or later, npm, and Python 3.10 or later for the backends.

Start each frontend in its own terminal:

```bash
cd AI-Based-Parking-Demand-Prediction
npm ci
npm run dev
```

```bash
cd Vehicle-Breakdown-Assistance-Platform
npm ci
npm run dev
```

The frontends use Vite development servers on ports 5173 and 5174. Their Vite proxy settings forward `/api` requests to FastAPI on ports 8000 and 8001. To run the API locally, install the relevant `requirements.txt` dependencies (for ParkOra) or the backend dependencies listed in the project files, then launch each FastAPI app with Uvicorn. The root `start_worldwide_hosting.bat` provides a Windows convenience launcher.

## Deployment

Every push to `main` builds both Vite frontends and deploys them to GitHub Pages. The workflow publishes under the repository subpaths, so the app links, judge page, and logos resolve correctly.

If Pages has not been enabled yet, open **Repository Settings → Pages** and choose **GitHub Actions** as the build and deployment source. The workflow run is available in the repository's **Actions** tab.

## Configuration and credentials

The Stitch MCP configuration files use the placeholder `YOUR_STITCH_API_KEY`. Add a valid key only to your local configuration; do not commit API keys or other credentials.