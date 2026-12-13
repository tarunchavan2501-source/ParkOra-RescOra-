# 🎨 Stitch Design System — Parking Demand Prediction (Orbital Urbanist)

## Overview
- **Theme Name:** Orbital Urbanist / Neon Emerald Dark & Crisp Light
- **Color Modes:** Dual Mode (Dark Mode default with high-contrast Light Mode)
- **Primary Color:** Emerald Green (`#10B981` / `#4EDEA3`)
- **Background (Dark):** `#051424` / `#0F172A` / `#1E293B`
- **Background (Light):** `#F8FAFC` / `#FFFFFF` / `#E2E8F0`
- **Typography:**
  - Headlines: Inter / Hanken Grotesk
  - Body: Inter
  - Metrics / Numbers / Slots: JetBrains Mono
- **Border Radius:** `rounded-xl` (12px) and `rounded-2xl` (16px)

## MCP Configuration
```json
{
  "servers": {
    "stitch": {
      "type": "http",
      "url": "https://stitch.googleapis.com/mcp",
      "headers": {
        "X-Goog-Api-Key": "YOUR_STITCH_API_KEY"
      }
    }
  }
}
```

