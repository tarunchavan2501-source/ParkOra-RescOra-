import React, { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Circle, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { Flame, Layers, RotateCcw, ArrowRight } from 'lucide-react';

// Color helper for demand spectrum
export const getHeatColor = (predicted) => {
  if (predicted >= 80) return '#ef4444'; // Red (Critical Surge)
  if (predicted >= 65) return '#ea580c'; // Deep Orange (High Demand)
  if (predicted >= 45) return '#f59e0b'; // Amber (Moderate Demand)
  return '#10b981'; // Emerald (Low Demand / Plenty Spaces)
};

export const getDemandLabel = (predicted) => {
  if (predicted >= 80) return 'Critical Surge';
  if (predicted >= 65) return 'High Demand';
  if (predicted >= 45) return 'Moderate';
  return 'Calm / Free';
};

// Custom Epicenter Marker Badge
const createHeatMarkerIcon = (spot, isSelected, darkMode) => {
  const color = getHeatColor(spot.predicted);
  const isHigh = spot.predicted >= 80;

  const bgStyle = darkMode
    ? 'background: #0f172a; color: #ffffff; border-color: rgba(255,255,255,0.2);'
    : 'background: #ffffff; color: #0f172a; border-color: rgba(0,0,0,0.15);';

  const pulseEffect = isHigh
    ? `<span style="position: absolute; inset: -4px; border-radius: 9999px; background: ${color}; opacity: 0.35; animation: ping 1.5s cubic-bezier(0,0,0.2,1) infinite;"></span>`
    : '';

  const activeRing = isSelected
    ? `box-shadow: 0 0 0 3px #ea580c, 0 10px 20px rgba(0,0,0,0.25); transform: scale(1.12);`
    : `box-shadow: 0 4px 12px rgba(0,0,0,0.15);`;

  const html = `
    <div style="position: relative; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: all 0.2s ease;">
      ${pulseEffect}
      <div style="
        position: relative;
        display: flex;
        align-items: center;
        gap: 5px;
        padding: 4px 9px;
        border-radius: 9999px;
        border-width: 1.5px;
        border-style: solid;
        font-family: 'JetBrains Mono', monospace;
        font-size: 11px;
        font-weight: 800;
        white-space: nowrap;
        ${bgStyle}
        ${activeRing}
      ">
        <span style="width: 7px; height: 7px; border-radius: 50%; background: ${color}; display: inline-block;"></span>
        <span>${spot.predicted}%</span>
      </div>
    </div>
  `;

  return L.divIcon({
    html,
    className: 'heat-center-badge',
    iconSize: [60, 26],
    iconAnchor: [30, 13],
    popupAnchor: [0, -14],
  });
};

export default function DemandHeatMap({
  hotspots = [],
  selectedLotId,
  onSelectLot,
  targetHour = 12,
  dayName = 'Today',
  darkMode = false,
}) {
  const defaultCenter = [18.555, 73.815]; // Pune / PCMC metro center
  const defaultZoom = 11;
  const mapRef = useRef(null);

  const handleResetView = () => {
    if (mapRef.current) {
      mapRef.current.flyTo(defaultCenter, defaultZoom, { duration: 0.8 });
    }
  };

  const cartoApiKey = import.meta.env.VITE_CARTO_API_KEY || 'cb1_2u22_1_e39bd410a64a0506e2fc69f3';

  const tileUrl = darkMode
    ? `https://{s}.basemaps.cartocdn.com/rastertiles/dark_all/{z}/{x}/{y}.png?key=${cartoApiKey}`
    : `https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}.png?key=${cartoApiKey}`;

  const criticalCount = hotspots.filter((h) => h.predicted >= 80).length;

  return (
    <div className="relative w-full rounded-2xl overflow-hidden border border-slate-200/80 dark:border-dark-border shadow-sm bg-slate-900">

      {/* Top Floating Glass Header with Live Legend */}
      <div className="absolute top-3 left-3 right-3 z-40 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pointer-events-none">

        {/* Title Badge */}
        <div className="bg-slate-900/90 dark:bg-slate-950/90 text-white backdrop-blur-md px-3.5 py-2 rounded-xl border border-slate-700/60 shadow-lg pointer-events-auto flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-rose-500/20 text-rose-400">
            <Flame className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-black tracking-wide flex items-center gap-1.5">
              <span>Predictive Demand Heat Map</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded bg-primary/20 text-primary font-mono font-bold">
                {targetHour.toString().padStart(2, '0')}:00 • {dayName}
              </span>
            </h4>
            <p className="text-[10px] text-slate-400">
              {criticalCount > 0 ? (
                <span className="text-rose-400 font-semibold">{criticalCount} critical surge zones detected</span>
              ) : (
                <span>All Pune zones operating within standard capacity</span>
              )}
            </p>
          </div>
        </div>

        {/* Legend Pills & Recenter Button */}
        <div className="flex items-center gap-2 self-start sm:self-auto pointer-events-auto overflow-x-auto no-scrollbar max-w-full">
          <div className="bg-slate-900/90 dark:bg-slate-950/90 backdrop-blur-md px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-xl border border-slate-700/60 shadow-lg text-[10px] sm:text-[11px] font-semibold text-slate-300 flex items-center gap-2 sm:gap-2.5 shrink-0">
            <span className="text-[9px] sm:text-[10px] uppercase tracking-wider text-slate-400 font-bold">Legend:</span>
            <span className="flex items-center gap-1 text-rose-400">
              <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-rose-500 inline-block animate-pulse" />
              <span>&gt;80%</span>
            </span>
            <span className="flex items-center gap-1 text-orange-400">
              <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-orange-500 inline-block" />
              <span>65-80%</span>
            </span>
            <span className="flex items-center gap-1 text-amber-400">
              <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-amber-500 inline-block" />
              <span>45-65%</span>
            </span>
            <span className="flex items-center gap-1 text-emerald-400">
              <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-emerald-500 inline-block" />
              <span>&lt;45%</span>
            </span>
          </div>

          <button
            onClick={handleResetView}
            className="p-2 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700/60 backdrop-blur-md shadow-lg transition-colors cursor-pointer shrink-0 min-w-[36px] min-h-[36px] flex items-center justify-center"
            title="Recenter Map on Pune"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Leaflet Map Canvas */}
      <div className="h-[340px] sm:h-[460px] w-full z-10">
        <MapContainer
          ref={mapRef}
          center={defaultCenter}
          zoom={defaultZoom}
          scrollWheelZoom={false}
          className="h-full w-full"
          attributionControl={false}
        >
          <TileLayer
            url={tileUrl}
            attribution='&copy; <a href="https://carto.com/">CARTO</a>'
          />

          {/* Render Layered Radial Heat Clouds for each Hotspot */}
          {hotspots.map((spot) => {
            if (!spot.lat || !spot.lng) return null;
            const color = getHeatColor(spot.predicted);
            const isSelected = spot.id === selectedLotId;

            // Concentric radii scaled dynamically by predicted demand intensity
            const outerRadius = Math.round(1500 + (spot.predicted / 100) * 800);
            const midRadius = Math.round(750 + (spot.predicted / 100) * 450);
            const innerRadius = Math.round(300 + (spot.predicted / 100) * 200);

            const outerOpacity = 0.14 + (spot.predicted / 100) * 0.16;
            const midOpacity = 0.32 + (spot.predicted / 100) * 0.22;
            const innerOpacity = 0.65 + (spot.predicted / 100) * 0.25;

            return (
              <React.Fragment key={`heat-${spot.id}`}>
                {/* Outer Heat Diffusion Halo */}
                <Circle
                  center={[spot.lat, spot.lng]}
                  radius={outerRadius}
                  pathOptions={{
                    color: 'transparent',
                    fillColor: color,
                    fillOpacity: outerOpacity,
                  }}
                />

                {/* Mid Radial Intensity Ring */}
                <Circle
                  center={[spot.lat, spot.lng]}
                  radius={midRadius}
                  pathOptions={{
                    color: 'transparent',
                    fillColor: color,
                    fillOpacity: midOpacity,
                  }}
                />

                {/* Core Epicenter Circle */}
                <Circle
                  center={[spot.lat, spot.lng]}
                  radius={innerRadius}
                  pathOptions={{
                    color: color,
                    weight: isSelected ? 2.5 : 1,
                    fillColor: color,
                    fillOpacity: innerOpacity,
                  }}
                />

                {/* Epicenter Interactive Marker Badge */}
                <Marker
                  position={[spot.lat, spot.lng]}
                  icon={createHeatMarkerIcon(spot, isSelected, darkMode)}
                  eventHandlers={{
                    click: () => {
                      if (onSelectLot) onSelectLot(spot.id);
                    },
                  }}
                >
                  <Popup className="custom-heat-popup">
                    <div className="p-3 text-slate-900 dark:text-white font-sans text-xs space-y-2 min-w-[200px]">
                      <div className="flex items-start justify-between gap-1">
                        <h4 className="font-bold text-sm leading-tight text-slate-900">
                          {spot.fullName || spot.name}
                        </h4>
                      </div>

                      <div className="flex items-center justify-between py-1 border-y border-slate-100 font-mono text-xs">
                        <span className="text-slate-500 font-sans">Predicted Demand:</span>
                        <span className="font-black" style={{ color }}>
                          {spot.predicted}%
                        </span>
                      </div>

                      <div className="flex items-center justify-between text-[11px] text-slate-500">
                        <span>Total Bays:</span>
                        <span className="font-mono font-bold text-slate-800">{spot.total} slots</span>
                      </div>

                      <div className="pt-1">
                        <button
                          onClick={() => {
                            if (onSelectLot) onSelectLot(spot.id);
                          }}
                          className="w-full py-1.5 px-2.5 rounded-lg bg-primary hover:bg-primary-hover text-white font-bold text-[11px] flex items-center justify-center gap-1 transition-colors cursor-pointer shadow-xs"
                        >
                          <span>Inspect in Simulator</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </Popup>
                </Marker>
              </React.Fragment>
            );
          })}
        </MapContainer>
      </div>

      {/* Bottom Information Sub-strip */}
      <div className="p-3 bg-slate-900 text-slate-300 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs gap-2">
        <div className="flex items-center gap-2">
          <Layers className="w-3.5 h-3.5 text-primary shrink-0" />
          <span className="text-[11px] text-slate-300">
            <strong>Selected facility:</strong> Live ML inference on backend • <strong>Other zones:</strong> Calibrated comparative estimates (optimizes API throughput).
          </span>
        </div>
        <span className="text-[10px] text-slate-400 font-mono bg-slate-800/80 px-2 py-0.5 rounded border border-slate-700/60 shrink-0">
          Target: Random Forest Regressor • R² = 96.6%
        </span>
      </div>
    </div>
  );
}

