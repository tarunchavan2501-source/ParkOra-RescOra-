import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, Circle, useMap } from 'react-leaflet';
import L from 'leaflet';
import { Navigation, Star } from 'lucide-react';
import { fetchNearbyMechanics } from '../services/api';

function ChangeMapView({ center, zoom }) {
  const map = useMap();
  useEffect(() => {
    if (center && center[0] && center[1]) {
      map.setView(center, zoom);
    }
  }, [center, zoom, map]);
  return null;
}

export default function MapView({ userLocation, activeTicket, trackingData, darkMode }) {
  const [mechanics, setMechanics] = useState([]);
  const [radius, setRadius] = useState(15);
  const [loading, setLoading] = useState(false);

  const centerLat = userLocation?.lat || 18.5204;
  const centerLng = userLocation?.lng || 73.8567;

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    fetchNearbyMechanics(centerLat, centerLng, radius).then((data) => {
      if (isMounted) {
        setMechanics(data || []);
        setLoading(false);
      }
    });
    return () => { isMounted = false; };
  }, [centerLat, centerLng, radius]);

  const userIcon = L.divIcon({
    className: 'custom-user-marker',
    html: `
      <div style="position: relative; width: 34px; height: 34px; display: flex; align-items: center; justify-content: center;">
        <div style="position: absolute; width: 34px; height: 34px; background: rgba(239, 68, 68, 0.35); border-radius: 50%; animation: pulse 1.5s infinite;"></div>
        <div style="width: 22px; height: 22px; background: #EF4444; border: 2.5px solid white; border-radius: 50%; box-shadow: 0 4px 10px rgba(0,0,0,0.3); display: flex; align-items: center; justify-content: center; color: white; font-weight: 900; font-size: 11px;">!</div>
      </div>
    `,
    iconSize: [34, 34],
    iconAnchor: [17, 17],
  });

  const mechanicIcon = L.divIcon({
    className: 'custom-mech-marker',
    html: `
      <div style="width: 30px; height: 30px; background: #FF8C00; border: 2.5px solid white; border-radius: 50%; box-shadow: 0 4px 10px rgba(0,0,0,0.25); display: flex; align-items: center; justify-content: center; color: white;">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>
      </div>
    `,
    iconSize: [30, 30],
    iconAnchor: [15, 15],
  });

  const activeMechIcon = L.divIcon({
    className: 'custom-active-mech-marker',
    html: `
      <div style="position: relative; width: 38px; height: 38px; display: flex; align-items: center; justify-content: center;">
        <div style="position: absolute; width: 38px; height: 38px; background: rgba(59, 130, 246, 0.4); border-radius: 50%; animation: pulse 1.2s infinite;"></div>
        <div style="width: 28px; height: 28px; background: #2563EB; border: 2.5px solid white; border-radius: 50%; box-shadow: 0 4px 12px rgba(37,99,235,0.4); display: flex; align-items: center; justify-content: center; color: white;">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="3 11 22 2 13 21 11 13 3 11"/></svg>
        </div>
      </div>
    `,
    iconSize: [38, 38],
    iconAnchor: [19, 19],
  });

  const cartoApiKey = import.meta.env.VITE_CARTO_API_KEY || 'cb1_2u22_1_e39bd410a64a0506e2fc69f3';
  const tileUrl = darkMode
    ? `https://{s}.basemaps.cartocdn.com/rastertiles/dark_all/{z}/{x}/{y}.png?key=${cartoApiKey}`
    : `https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}.png?key=${cartoApiKey}`;

  const mechPos = trackingData?.mechanic_location
    ? [trackingData.mechanic_location.lat, trackingData.mechanic_location.lng]
    : activeTicket?.assigned_mechanic
      ? [activeTicket.assigned_mechanic.lat, activeTicket.assigned_mechanic.lng]
      : null;

  return (
    <div className="relative w-full rounded-3xl overflow-hidden border border-charcoal-200/80 dark:border-charcoal-800 shadow-md bg-charcoal-900 h-[480px] sm:h-[560px] z-0 isolate">

      {/* Top Floating Glass Header */}
      <div className="absolute top-3 left-3 right-3 z-[400] flex flex-col sm:flex-row sm:items-center justify-between gap-2 pointer-events-none">
        <div className="bg-white/95 dark:bg-charcoal-900/95 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-charcoal-200/80 dark:border-charcoal-800 shadow-lg pointer-events-auto flex items-center gap-2.5">
          <div className="p-1.5 rounded-xl bg-safety/10 text-safety">
            <Navigation className="w-4 h-4" />
          </div>
          <div>
            <h4 className="font-extrabold text-xs text-charcoal-900 dark:text-white flex items-center gap-1.5">
              <span>Live Emergency GIS Radar</span>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            </h4>
            <p className="text-[10px] text-slate-500 dark:text-slate-400">
              {mechanics.length} verified recovery units within {radius} km radius
            </p>
          </div>
        </div>

        {/* Radius Filter Pills */}
        <div className="bg-white/95 dark:bg-charcoal-900/95 backdrop-blur-md p-1 rounded-2xl border border-charcoal-200/80 dark:border-charcoal-800 shadow-lg pointer-events-auto flex items-center gap-1 self-start sm:self-auto">
          {[5, 10, 15, 25].map((r) => (
            <button
              key={r}
              onClick={() => setRadius(r)}
              className={`px-2.5 py-1 rounded-xl text-[11px] font-bold transition-all cursor-pointer ${radius === r
                ? 'bg-safety text-white shadow-sm'
                : 'bg-charcoal-100 dark:bg-charcoal-800 text-charcoal-700 dark:text-charcoal-300 hover:bg-charcoal-200'
                }`}
            >
              {r} km
            </button>
          ))}
        </div>
      </div>

      <MapContainer
        center={[centerLat, centerLng]}
        zoom={13}
        className="w-full h-full"
        zoomControl={false}
      >
        <ChangeMapView center={[centerLat, centerLng]} zoom={13} />

        <TileLayer
          url={tileUrl}
          attribution='&copy; <a href="https://carto.com/">CARTO</a> contributors'
        />

        {/* Search Radius Circle */}
        <Circle
          center={[centerLat, centerLng]}
          radius={radius * 1000}
          pathOptions={{
            color: '#FF8C00',
            fillColor: '#FF8C00',
            fillOpacity: 0.04,
            weight: 1.5,
            dashArray: '5, 8',
          }}
        />

        {/* User Breakdown Marker */}
        <Marker position={[centerLat, centerLng]} icon={userIcon}>
          <Popup>
            <div className="p-1 font-sans text-xs space-y-1">
              <span className="font-extrabold text-rose-600 uppercase tracking-wider block text-[10px]">
                🚨 Stranded Vehicle Spot
              </span>
              <p className="font-bold text-charcoal-900">{userLocation?.address || 'Pune Breakdown Point'}</p>
              <span className="text-[10px] text-slate-500 font-mono">
                {centerLat.toFixed(4)}, {centerLng.toFixed(4)}
              </span>
            </div>
          </Popup>
        </Marker>

        {/* Nearby Mechanics Markers */}
        {mechanics.map((mech) => {
          const isAssigned = activeTicket?.assigned_mechanic?.id === mech.id;
          if (isAssigned) return null;

          return (
            <Marker key={mech.id} position={[mech.lat, mech.lng]} icon={mechanicIcon}>
              <Popup>
                <div className="p-1.5 font-sans text-xs space-y-1.5 min-w-[200px]">
                  <div className="flex items-start justify-between gap-1">
                    <h4 className="font-bold text-xs text-charcoal-900 leading-tight">
                      {mech.shop_name}
                    </h4>
                    <span className="flex items-center gap-0.5 text-[10px] font-bold text-amber-500">
                      <Star className="w-3 h-3 fill-amber-500" />
                      {mech.rating}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600">Lead Mechanic: {mech.name}</p>
                  <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 pt-1 border-t border-slate-100">
                    <span>ETA: {mech.eta_minutes} mins</span>
                    <span>Distance: {mech.distance_km} km</span>
                  </div>
                </div>
              </Popup>
            </Marker>
          );
        })}

        {/* Assigned Mechanic & Active Tracking Route */}
        {mechPos && (
          <>
            <Polyline
              positions={[[centerLat, centerLng], mechPos]}
              pathOptions={{
                color: '#2563EB',
                weight: 4,
                dashArray: '6, 6',
                opacity: 0.8,
              }}
            />

            <Marker position={mechPos} icon={activeMechIcon}>
              <Popup>
                <div className="p-1.5 font-sans text-xs space-y-1 min-w-[210px]">
                  <div className="flex items-center gap-1 text-blue-600 font-bold text-[11px]">
                    <Navigation className="w-3.5 h-3.5" />
                    <span>Assigned Provider En Route</span>
                  </div>
                  <h4 className="font-bold text-xs text-charcoal-900">
                    {trackingData?.mechanic_name || activeTicket?.assigned_mechanic?.name}
                  </h4>
                  <div className="flex items-center justify-between text-[11px] font-mono font-bold text-slate-700">
                    <span>Remaining: {trackingData?.distance_km ?? 1.5} km</span>
                    <span className="text-blue-600">{trackingData?.eta_minutes ?? 10} mins</span>
                  </div>
                </div>
              </Popup>
            </Marker>
          </>
        )}

      </MapContainer>

      {/* Bottom Information Sub-strip */}
      <div className="absolute bottom-3 left-3 right-3 z-[400] bg-white/95 dark:bg-charcoal-900/95 backdrop-blur-md px-4 py-2 rounded-2xl border border-charcoal-200/80 dark:border-charcoal-800 shadow-lg flex items-center justify-between text-xs">
        <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
          <span className="w-2.5 h-2.5 rounded-full bg-safety inline-block" />
          <span className="text-[11px]">Orange pins: Verified mechanics in network</span>
        </div>
        <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block" />
          <span className="text-[11px]">Red pin: Your breakdown location</span>
        </div>
      </div>

    </div>
  );
}
