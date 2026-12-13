# 🎨 Stitch Design System — Vehicle Breakdown Assistance (Kinetic Rescue)

## Overview
- **Theme Name:** Kinetic Rescue / High-Contrast Emergency & Dispatch
- **Color Modes:** Dual Mode (Light Mode high-visibility outdoor default + Night Dark Mode)
- **Primary Color:** Safety Orange (`#FF8C00` / `#FF7700`)
- **Secondary Color:** Deep Charcoal (`#1A1A1A`)
- **Background (Light):** `#F9F9F9` / `#FFFFFF` / `#EEEEEE`
- **Background (Dark):** `#121212` / `#1E1E1E` / `#2A2A2A`
- **Typography:** Inter (Headlines, Body & Metrics)
- **Border Radius:** `rounded-lg` (8px) and `rounded-xl` (16px)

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

