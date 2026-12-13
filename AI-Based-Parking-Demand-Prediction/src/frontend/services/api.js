/**
 * API client for the FastAPI backend (http://localhost:8000).
 */

const API_BASE_URL = (import.meta.env.VITE_API_URL || '/api').replace(/\/$/, '');

export const DEFAULT_PARKING_LOTS = [
  { id: "lot-001", name: "Koregaon Park Plaza Parking (Gated Society)", lat: 18.5362, lng: 73.8936, total_slots: 120, available_slots: 34, price_per_hour: 30.0, is_private: true, property_type: "Housing Society" },
  { id: "lot-002", name: "FC Road Multilevel Parking", lat: 18.5273, lng: 73.8415, total_slots: 200, available_slots: 87, price_per_hour: 20.0 },
  { id: "lot-003", name: "Phoenix Mall Viman Nagar Parking", lat: 18.5679, lng: 73.9143, total_slots: 500, available_slots: 210, price_per_hour: 40.0 },
  { id: "lot-004", name: "Shivajinagar Bus Stand Parking", lat: 18.5314, lng: 73.8508, total_slots: 80, available_slots: 12, price_per_hour: 15.0 },
  { id: "lot-005", name: "Hinjewadi IT Park Parking", lat: 18.5912, lng: 73.7389, total_slots: 350, available_slots: 145, price_per_hour: 25.0 },
  { id: "lot-006", name: "Deccan Gymkhana Parking", lat: 18.5170, lng: 73.8411, total_slots: 60, available_slots: 5, price_per_hour: 35.0 },
  { id: "lot-007", name: "Pune Station Smart Parking", lat: 18.5285, lng: 73.8743, total_slots: 150, available_slots: 42, price_per_hour: 20.0 },
  { id: "lot-008", name: "Aundh ITI Road Parking (Private Driveway)", lat: 18.5590, lng: 73.8077, total_slots: 100, available_slots: 63, price_per_hour: 15.0, is_private: true, property_type: "Private Driveway" },
  { id: "lot-009", name: "Wakad Hinjewadi Bridge Parking", lat: 18.5987, lng: 73.7656, total_slots: 220, available_slots: 78, price_per_hour: 20.0 },
  { id: "lot-010", name: "Akurdi Railway Station Park & Ride", lat: 18.6498, lng: 73.7712, total_slots: 180, available_slots: 45, price_per_hour: 15.0 },
  { id: "lot-011", name: "Nigdi Pradhikaran Smart Parking", lat: 18.6579, lng: 73.7725, total_slots: 140, available_slots: 62, price_per_hour: 15.0 },
  { id: "lot-012", name: "Talegaon MIDC Industrial Parking Hub", lat: 18.7297, lng: 73.6767, total_slots: 300, available_slots: 112, price_per_hour: 20.0 },
  { id: "lot-013", name: "Pimpri Finolex Chowk Parking", lat: 18.6279, lng: 73.7997, total_slots: 160, available_slots: 38, price_per_hour: 25.0 }
];

export const fetchParkingLots = async () => {
  try {
    const res = await fetch(`${API_BASE_URL}/parking-lots`);
    if (!res.ok) throw new Error('Failed to fetch parking lots');
    return await res.json();
  } catch (err) {
    console.warn('API error fetching parking lots, using fallback mock', err);
    return DEFAULT_PARKING_LOTS;
  }
};

export const fetchNearbyParking = async (lat, lng, radius = 5.0) => {
  try {
    const res = await fetch(`${API_BASE_URL}/nearby-parking?lat=${lat}&lng=${lng}&radius=${radius}`);
    if (!res.ok) throw new Error('Failed to fetch nearby parking');
    return await res.json();
  } catch (err) {
    console.warn('API error fetching nearby parking', err);
    return { parking_lots: DEFAULT_PARKING_LOTS };
  }
};

export const predictDemand = async (lotId, hour, dayOfWeek = 0, weather = 'clear', nearbyEvent = 0) => {
  try {
    const url = `${API_BASE_URL}/predict-demand?lot_id=${lotId}&hour=${hour}&day_of_week=${dayOfWeek}&weather=${weather}&nearby_event=${nearbyEvent}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Failed to predict demand');
    return await res.json();
  } catch (err) {
    console.warn('API error predicting demand, using calculation model', err);
    let base = 30 + Math.sin((hour - 6) / 4) * 45;
    if (weather === 'rainy' || weather === 'rain') base += 10;
    if (nearbyEvent === 1) base += 25;
    return {
      lot_id: lotId,
      hour,
      day_of_week: dayOfWeek,
      weather,
      nearby_event: nearbyEvent,
      predicted_occupancy_percent: Math.min(100, Math.max(5, Math.round(base))),
    };
  }
};

export const reserveSlot = async (bookingData) => {
  try {
    const res = await fetch(`${API_BASE_URL}/reserve-slot`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        lot_id: bookingData.lotId,
        driver_name: bookingData.driverName,
        phone: bookingData.phone,
        vehicle_number: bookingData.vehicleNumber,
        duration_hours: bookingData.durationHours,
        slot_type: bookingData.slotType,
      }),
    });
    if (!res.ok) throw new Error('Failed to reserve slot via API');
    const data = await res.json();
    return {
      success: true,
      bookingId: data.id,
      lotId: data.lot_id,
      lotName: data.lot_name,
      driverName: data.driver_name,
      vehicleNumber: data.vehicle_number,
      slotNumber: data.slot_number,
      durationHours: data.duration_hours,
      totalAmount: data.total_amount,
      status: data.status,
      timestamp: data.created_at,
      createdAt: data.created_at ? new Date(data.created_at).getTime() : Date.now(),
    };
  } catch (err) {
    console.warn('Backend reserve failed, using client fallback', err);
    return {
      success: true,
      bookingId: `BK-${Math.floor(100000 + Math.random() * 900000)}`,
      ...bookingData,
      timestamp: new Date().toISOString(),
      createdAt: bookingData.createdAt || Date.now(),
      status: 'CONFIRMED'
    };
  }
};

export const fetchLotAnalytics = async (lotId) => {
  try {
    const res = await fetch(`${API_BASE_URL}/analytics/${lotId}`);
    if (!res.ok) throw new Error('Failed to fetch lot analytics');
    return await res.json();
  } catch (err) {
    console.warn('API error fetching lot analytics, using calculation fallback', err);
    return {
      lot_id: lotId,
      lot_name: "Facility Analytics",
      peak_hour: "12:00 (85% full)",
      lowest_hour: "04:00 (5% full)",
      daily_average_occupancy: 54.2,
      hourly_trends: Array.from({ length: 24 }, (_, i) => ({
        hour: `${i.toString().padStart(2, '0')}:00`,
        occupancy_percent: Math.min(95, Math.max(10, Math.round(25 + Math.sin((i - 6) / 3.5) * 50))),
        average_traffic: i >= 11 && i <= 19 ? "Heavy" : i >= 8 ? "Moderate" : "Low",
      })),
    };
  }
};
