import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle, useMap } from 'react-leaflet';
import L from 'leaflet';
import {
  Sparkles,
  Car,
  LocateFixed,
  Plus,
  Minus,
  Footprints,
} from 'lucide-react';

// Refined Editorial Pill Marker
const createCustomIcon = (lot, isSelected, darkMode) => {
  const occupancyPercent = ((lot.total_slots - lot.available_slots) / lot.total_slots) * 100;

  let dotColor = '#10b981'; // Green: available
  if (occupancyPercent > 85) {
    dotColor = '#ef4444'; // Red: near full
  } else if (occupancyPercent > 60) {
    dotColor = '#f59e0b'; // Amber: moderate
  }

  const bgStyle = darkMode
    ? 'background: #131c2e; color: #f8fafc; border-color: #1e293b;'
    : 'background: #ffffff; color: #0f172a; border-color: #e2e8f0;';

  const selectedRing = isSelected
    ? 'box-shadow: 0 0 0 2px #ea580c, 0 10px 25px rgba(0,0,0,0.18); transform: scale(1.08);'
    : 'box-shadow: 0 4px 16px rgba(15, 23, 42, 0.08);';

  const html = `
    <div style="position: relative; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: all 0.2s ease;">
      <div style="
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 4px 10px;
        border-radius: 9999px;
        border-width: 1px;
        border-style: solid;
        font-family: 'Inter', sans-serif;
        font-size: 11px;
        font-weight: 600;
        white-space: nowrap;
        ${bgStyle}
        ${selectedRing}
      ">
        <span style="width: 6px; height: 6px; border-radius: 50%; background: ${dotColor};"></span>
        <span style="font-family: 'JetBrains Mono', monospace; font-weight: 700;">₹${lot.price_per_hour}</span>
        <span style="opacity: 0.5; font-size: 9px;">•</span>
        <span style="opacity: 0.8; font-size: 10px; font-family: 'JetBrains Mono', monospace;">
          ${lot.available_slots} free
        </span>
      </div>
    </div>
  `;

  return L.divIcon({
    html,
    className: 'custom-pill-marker',
    iconSize: [110, 30],
    iconAnchor: [55, 15],
    popupAnchor: [0, -16],
  });
};

// High-accuracy Pulsing Blue Dot User Location Marker (Google Maps / Uber style)
const createUserLocationIcon = () => {
  const html = `
    <div style="position: relative; width: 32px; height: 32px; display: flex; align-items: center; justify-content: center;">
      <div style="position: absolute; width: 32px; height: 32px; border-radius: 50%; background: rgba(37, 99, 235, 0.28); animation: ping 2s cubic-bezier(0, 0, 0.2, 1) infinite;"></div>
      <div style="position: absolute; width: 16px; height: 16px; border-radius: 50%; background: #2563eb; border: 3px solid #ffffff; box-shadow: 0 2px 10px rgba(0,0,0,0.35);"></div>
    </div>
  `;

  return L.divIcon({
    html,
    className: 'user-gps-marker',
    iconSize: [32, 32],
    iconAnchor: [16, 16],
    popupAnchor: [0, -16],
  });
};

function MapController({ center, zoom }) {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.flyTo(center, zoom || 13, { duration: 1.0 });
    }
  }, [center, zoom, map]);
  return null;
}

function CustomMapControls({ onLocateMe, locatingUser, onRecenterPune }) {
  const map = useMap();
  return (
    <div className="absolute top-4 right-4 z-20 flex flex-col gap-1.5">
      <button
        onClick={() => map.zoomIn()}
        className="w-9 h-9 sm:w-8 sm:h-8 rounded-full bg-white/95 dark:bg-dark-card/95 backdrop-blur-md border border-light-border dark:border-dark-border text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center justify-center shadow-soft transition-colors cursor-pointer"
        title="Zoom In"
      >
        <Plus className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
      </button>
      <button
        onClick={() => map.zoomOut()}
        className="w-9 h-9 sm:w-8 sm:h-8 rounded-full bg-white/95 dark:bg-dark-card/95 backdrop-blur-md border border-light-border dark:border-dark-border text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center justify-center shadow-soft transition-colors cursor-pointer"
        title="Zoom Out"
      >
        <Minus className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
      </button>
      {onLocateMe && (
        <button
          onClick={onLocateMe}
          className={`w-9 h-9 sm:w-8 sm:h-8 rounded-full border border-slate-200 dark:border-dark-border flex items-center justify-center shadow-soft transition-all cursor-pointer ${locatingUser
            ? 'bg-blue-600 text-white animate-pulse'
            : 'bg-white/95 dark:bg-dark-card/95 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-slate-800'
            }`}
          title="Detect My Live GPS Location"
        >
          <LocateFixed className={`w-4 h-4 sm:w-3.5 sm:h-3.5 ${locatingUser ? 'animate-spin' : ''}`} />
        </button>
      )}
    </div>
  );
}

export default function MapView({
  parkingLots,
  selectedLot,
  onSelectLot,
  onOpenReserve,
  onOpenPredict,
  searchCoords,
  searchRadius,
  darkMode,
  userLocation,
  onLocateMe,
  locatingUser,
}) {
  const puneCenter = [18.5285, 73.8743];
  const center = userLocation
    ? [userLocation.lat, userLocation.lng]
    : searchCoords
      ? [searchCoords.lat, searchCoords.lng]
      : selectedLot
        ? [selectedLot.lat, selectedLot.lng]
        : puneCenter;

  const cartoApiKey = import.meta.env.VITE_CARTO_API_KEY || 'cb1_2u22_1_e39bd410a64a0506e2fc69f3';

  const tileUrl = darkMode
    ? `https://{s}.basemaps.cartocdn.com/rastertiles/dark_all/{z}/{x}/{y}.png?key=${cartoApiKey}`
    : `https://{s}.basemaps.cartocdn.com/rastertiles/light_all/{z}/{x}/{y}.png?key=${cartoApiKey}`;

  return (
    <div className="relative w-full h-full min-h-[380px] lg:min-h-[600px] rounded-2xl overflow-hidden border border-light-border dark:border-dark-border shadow-soft bg-white dark:bg-dark-card">
      <MapContainer
        center={center}
        zoom={userLocation ? 15 : 13}
        zoomControl={false}
        scrollWheelZoom={true}
        className="w-full h-full z-10"
        style={{ minHeight: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          url={tileUrl}
          subdomains="abcd"
          maxZoom={20}
        />

        <MapController center={center} zoom={userLocation ? 15 : selectedLot ? 14 : 13} />
        <CustomMapControls
          onLocateMe={onLocateMe}
          locatingUser={locatingUser}
          onRecenterPune={() => onSelectLot(parkingLots[0])}
        />

        {/* Live User GPS Location Pulsing Blue Dot Marker */}
        {userLocation && (
          <>
            <Marker
              position={[userLocation.lat, userLocation.lng]}
              icon={createUserLocationIcon()}
              zIndexOffset={1000}
            >
              <Popup closeButton={false}>
                <div className="p-2 text-slate-900 dark:text-white font-sans text-xs min-w-[130px]">
                  <div className="flex items-center gap-1.5 font-bold text-blue-600 dark:text-blue-400 mb-0.5">
                    <span className="w-2 h-2 rounded-full bg-blue-600 animate-ping" />
                    <span>You are here</span>
                  </div>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400">
                    Live GPS Position
                    {userLocation.accuracy ? ` (±${Math.round(userLocation.accuracy)}m)` : ''}
                  </p>
                </div>
              </Popup>
            </Marker>

            {/* GPS Accuracy Circle */}
            {userLocation.accuracy && (
              <Circle
                center={[userLocation.lat, userLocation.lng]}
                radius={Math.min(userLocation.accuracy, 250)}
                pathOptions={{
                  color: '#2563eb',
                  fillColor: '#3b82f6',
                  fillOpacity: 0.08,
                  weight: 1.5,
                  dashArray: '3, 4',
                }}
              />
            )}
          </>
        )}

        {/* Subtle Search Radius Circle */}
        {searchCoords && (
          <Circle
            center={[searchCoords.lat, searchCoords.lng]}
            radius={(searchRadius || 3) * 1000}
            pathOptions={{
              color: '#0f172a',
              fillColor: '#0f172a',
              fillOpacity: 0.03,
              weight: 1.5,
              dashArray: '4, 6',
            }}
          />
        )}

        {/* Clean Pill Markers */}
        {parkingLots.map((lot) => {
          const isSelected = selectedLot?.id === lot.id;
          const occupancy = Math.round(((lot.total_slots - lot.available_slots) / lot.total_slots) * 100);
          const walkMins = Math.max(2, Math.round((lot.distance_km || 0.8) * 12));

          return (
            <Marker
              key={lot.id}
              position={[lot.lat, lot.lng]}
              icon={createCustomIcon(lot, isSelected, darkMode)}
              eventHandlers={{
                click: () => onSelectLot(lot),
              }}
            >
              <Popup className="custom-popup" closeButton={false}>
                <div className="p-4 w-60 text-slate-900 dark:text-white font-sans">
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <h4 className="font-bold text-sm leading-snug text-slate-900 dark:text-white">
                      {lot.name}
                    </h4>
                    <span className="font-mono font-bold text-xs text-slate-900 dark:text-white">
                      ₹{lot.price_per_hour}/hr
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-3">
                    <Footprints className="w-3.5 h-3.5 text-slate-400" />
                    <span>{walkMins} min walk • {lot.distance_km || 0.8} km</span>
                  </div>

                  {/* Clean progress bar */}
                  <div className="mb-3.5">
                    <div className="flex justify-between text-[11px] font-mono text-slate-500 mb-1">
                      <span>Occupancy: {occupancy}%</span>
                      <span className="font-semibold text-emerald-600 dark:text-emerald-400">{lot.available_slots} Free</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${occupancy > 85 ? 'bg-rose-500' : occupancy > 60 ? 'bg-amber-500' : 'bg-emerald-500'
                          }`}
                        style={{ width: `${occupancy}%` }}
                      />
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <button
                      onClick={() => onOpenPredict(lot)}
                      className="flex-1 py-2 sm:py-1.5 min-h-[38px] sm:min-h-0 px-2 rounded-lg bg-slate-100 dark:bg-dark-cardElevated hover:bg-slate-200 text-slate-700 dark:text-slate-200 text-xs font-semibold transition-colors flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <Sparkles className="w-3 h-3" />
                      Forecast
                    </button>
                    <button
                      onClick={() => onOpenReserve(lot)}
                      className="flex-1 py-2 sm:py-1.5 min-h-[38px] sm:min-h-0 px-2 rounded-lg bg-primary hover:bg-primary-hover text-white text-xs font-semibold shadow-sm transition-colors flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <Car className="w-3 h-3" />
                      Reserve
                    </button>
                  </div>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>

      {/* Subtle Legend */}
      <div className="absolute bottom-3 left-3 z-20 bg-white/95 dark:bg-dark-card/95 backdrop-blur-md px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full border border-light-border dark:border-dark-border shadow-soft flex items-center gap-2 sm:gap-3 text-[10px] sm:text-[11px] font-medium text-slate-600 dark:text-slate-300 max-w-[calc(100%-24px)] overflow-x-auto no-scrollbar">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          <span>&lt;60% Available</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-amber-500" />
          <span>60–85%</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-rose-500" />
          <span>&gt;85% Full</span>
        </div>
      </div>
    </div>
  );
}
