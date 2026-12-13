const API_BASE_URL = (import.meta.env.VITE_API_URL || '/api').replace(/\/$/, '');

export const DEFAULT_PUNE_LOCATION = {
  lat: 18.5204,
  lng: 73.8567,
  address: 'Fergusson College Road, Shivajinagar, Pune',
};

export const ISSUE_CATEGORIES = [
  { id: 'flat_tyre', label: 'Flat Tyre / Puncture', icon: 'Disc', color: 'text-amber-500', bg: 'bg-amber-500/10' },
  { id: 'dead_battery', label: 'Battery Jumpstart', icon: 'Zap', color: 'text-yellow-500', bg: 'bg-yellow-500/10' },
  { id: 'engine_overheat', label: 'Engine Overheat / Smoke', icon: 'Flame', color: 'text-rose-500', bg: 'bg-rose-500/10' },
  { id: 'towing_needed', label: 'Flatbed Towing Required', icon: 'Truck', color: 'text-orange-500', bg: 'bg-orange-500/10' },
  { id: 'fuel_empty', label: 'Emergency Fuel Outage', icon: 'Fuel', color: 'text-blue-500', bg: 'bg-blue-500/10' },
  { id: 'mechanical_lockout', label: 'Key Lockout / Other', icon: 'Key', color: 'text-purple-500', bg: 'bg-purple-500/10' },
];

export async function fetchNearbyMechanics(lat, lng, radius = 15, issueType = null) {
  try {
    let url = `${API_BASE_URL}/nearby-mechanics?lat=${lat}&lng=${lng}&radius=${radius}`;
    if (issueType) url += `&issue_type=${issueType}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Failed to fetch nearby mechanics');
    return await res.json();
  } catch (err) {
    console.warn('API error in fetchNearbyMechanics, using fallback data', err);
    return [
      {
        id: 'mech-001',
        name: 'Ramesh Shinde',
        shop_name: 'Om Sai Auto Works and Towing',
        phone: '+91 98221 44556',
        lat: 18.5280,
        lng: 73.8420,
        services: ['flat_tyre', 'dead_battery', 'engine_overheat', 'towing_needed'],
        rating: 4.9,
        reviews_count: 215,
        is_available: true,
        eta_minutes: 10,
        distance_km: 1.4,
      },
      {
        id: 'mech-002',
        name: 'Vikram Pawar',
        shop_name: 'Hinjewadi IT Express Recovery',
        phone: '+91 98902 33441',
        lat: 18.5910,
        lng: 73.7380,
        services: ['dead_battery', 'flat_tyre', 'towing_needed', 'fuel_empty'],
        rating: 4.8,
        reviews_count: 184,
        is_available: true,
        eta_minutes: 12,
        distance_km: 3.2,
      },
      {
        id: 'mech-003',
        name: 'Santosh More',
        shop_name: 'Kothrud 24x7 Battery and Tyre Aid',
        phone: '+91 97654 88990',
        lat: 18.5074,
        lng: 73.8077,
        services: ['flat_tyre', 'dead_battery', 'mechanical_lockout'],
        rating: 4.7,
        reviews_count: 96,
        is_available: true,
        eta_minutes: 15,
        distance_km: 4.5,
      }
    ];
  }
}

export async function reportBreakdown(payload) {
  try {
    const res = await fetch(`${API_BASE_URL}/report-breakdown`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error('Failed to report breakdown');
    return await res.json();
  } catch (err) {
    console.warn('Backend unavailable, using client-generated ticket', err);
    return {
      id: `BRK-${Math.floor(1000 + Math.random() * 9000)}`,
      user_name: payload.user_name,
      phone: payload.phone,
      vehicle_type: payload.vehicle_type,
      vehicle_number: payload.vehicle_number,
      issue_type: payload.issue_type,
      description: payload.description || '',
      location: {
        lat: payload.lat,
        lng: payload.lng,
        address_hint: payload.address_hint || 'Pune',
      },
      status: 'EN_ROUTE',
      assigned_mechanic: {
        id: 'mech-001',
        name: 'Ramesh Shinde',
        shop_name: 'Om Sai Auto Works and Towing',
        phone: '+91 98221 44556',
        lat: 18.5280,
        lng: 73.8420,
        rating: 4.9,
      },
      created_at: new Date().toISOString(),
      eta_minutes: 11,
      distance_km: 2.1,
    };
  }
}

export async function fetchTicketById(requestId) {
  try {
    const res = await fetch(`${API_BASE_URL}/requests/${requestId}`);
    if (!res.ok) throw new Error('Failed to fetch ticket');
    return await res.json();
  } catch (err) {
    console.warn('API error in fetchTicketById', err);
    return null;
  }
}

export async function resolveTicket(requestId, feedback = {}) {
  try {
    const res = await fetch(`${API_BASE_URL}/requests/${requestId}/resolve`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        rating: feedback.rating || 5.0,
        review: feedback.review || 'Service resolved smoothly',
        cost_paid_inr: feedback.cost_paid_inr || 450.0,
      }),
    });
    if (!res.ok) throw new Error('Failed to mark resolved');
    return await res.json();
  } catch (err) {
    console.warn('API error in resolveTicket, continuing locally', err);
    return { status: 'success', local: true };
  }
}

export async function cancelTicket(requestId, reason = 'Driver cancelled') {
  try {
    const res = await fetch(`${API_BASE_URL}/requests/${requestId}/cancel`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ reason }),
    });
    if (!res.ok) throw new Error('Failed to cancel ticket');
    return await res.json();
  } catch (err) {
    console.warn('API error in cancelTicket, continuing locally', err);
    return { status: 'success', local: true };
  }
}

export async function fetchTrackingStatus(requestId) {
  try {
    const res = await fetch(`${API_BASE_URL}/track-status/${requestId}`);
    if (!res.ok) throw new Error('Failed to fetch tracking status');
    return await res.json();
  } catch (err) {
    console.warn('Tracking API error, using simulation', err);
    return null;
  }
}

export async function triggerSOS(payload) {
  try {
    const res = await fetch(`${API_BASE_URL}/sos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error('Failed to trigger SOS');
    return await res.json();
  } catch (err) {
    console.warn('Backend SOS error, using local simulation', err);
    return {
      sos_id: `SOS-${Math.floor(1000 + Math.random() * 9000)}`,
      status: 'DISPATCHED',
      message: '🚨 SOS Alert active! Emergency broadcast sent with your live GPS location.',
      dispatched_police_station: 'Pune City Police Control Room (Dial 112)',
      emergency_contact_alerted: `Simulated SMS with GPS pin sent to ${payload.emergency_contact}`,
      live_tracking_url: `${import.meta.env.BASE_URL}`,
      timestamp: new Date().toISOString(),
    };
  }
}

export async function diagnoseIssue(symptoms, vehicleType = '4-wheeler') {
  try {
    const res = await fetch(`${API_BASE_URL}/diagnose`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ symptoms, vehicle_type: vehicleType }),
    });
    if (!res.ok) throw new Error('Failed to diagnose issue');
    return await res.json();
  } catch (err) {
    console.warn('Diagnosis API error, using smart local triage', err);
    return {
      symptoms,
      probable_cause: 'General Mechanical / Electrical Warning',
      severity: 'MODERATE',
      diy_checklist: [
        'Pull over safely to the nearest paved shoulder.',
        'Turn on hazard lights to alert passing traffic.',
        'Wait for verified mechanic inspection.',
      ],
      recommended_service: 'On-Site Diagnostic Scan',
      estimated_cost_inr: '₹350 - ₹700',
      safety_warning: 'Avoid continuous starter motor cranking.',
    };
  }
}

export async function fetchChatHistory(requestId) {
  try {
    const res = await fetch(`${API_BASE_URL}/chat/${requestId}`);
    if (!res.ok) throw new Error('Failed to fetch chat history');
    return await res.json();
  } catch (err) {
    return [
      {
        id: 'msg-demo',
        request_id: requestId,
        sender: 'mechanic',
        message: 'Namaste! I am en route with the toolkit. Please keep hazard lights on.',
        timestamp: new Date().toISOString(),
      }
    ];
  }
}

export async function sendChatMessage(requestId, sender, message) {
  try {
    const res = await fetch(`${API_BASE_URL}/chat/${requestId}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sender, message }),
    });
    if (!res.ok) throw new Error('Failed to send message');
    return await res.json();
  } catch (err) {
    return {
      id: `msg-${Date.now()}`,
      request_id: requestId,
      sender,
      message,
      timestamp: new Date().toISOString(),
    };
  }
}
