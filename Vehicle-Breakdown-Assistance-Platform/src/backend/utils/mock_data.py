import math
import uuid
from datetime import datetime
from typing import List, Dict, Optional

PUNE_MECHANICS: List[Dict] = [
    {
        "id": "mech-001",
        "name": "Ramesh Shinde",
        "shop_name": "Om Sai Auto Works and Towing",
        "phone": "+91 98221 44556",
        "lat": 18.5280,
        "lng": 73.8420,
        "services": ["flat_tyre", "dead_battery", "engine_overheat", "towing_needed", "mechanical_lockout"],
        "rating": 4.9,
        "reviews_count": 215,
        "is_available": True,
        "eta_minutes": 10,
    },
    {
        "id": "mech-002",
        "name": "Vikram Pawar",
        "shop_name": "Hinjewadi IT Express Recovery",
        "phone": "+91 98902 33441",
        "lat": 18.5910,
        "lng": 73.7380,
        "services": ["dead_battery", "flat_tyre", "towing_needed", "fuel_empty", "engine_overheat"],
        "rating": 4.8,
        "reviews_count": 184,
        "is_available": True,
        "eta_minutes": 12,
    },
    {
        "id": "mech-003",
        "name": "Santosh More",
        "shop_name": "Kothrud 24x7 Battery and Tyre Aid",
        "phone": "+91 97654 88990",
        "lat": 18.5074,
        "lng": 73.8077,
        "services": ["flat_tyre", "dead_battery", "mechanical_lockout"],
        "rating": 4.7,
        "reviews_count": 96,
        "is_available": True,
        "eta_minutes": 15,
    },
    {
        "id": "mech-004",
        "name": "Imran Khan",
        "shop_name": "Viman Nagar FastTow and Mechanicals",
        "phone": "+91 98233 77112",
        "lat": 18.5685,
        "lng": 73.9140,
        "services": ["towing_needed", "engine_overheat", "flat_tyre", "fuel_empty"],
        "rating": 4.9,
        "reviews_count": 310,
        "is_available": True,
        "eta_minutes": 8,
    },
    {
        "id": "mech-005",
        "name": "Anil Gaikwad",
        "shop_name": "Swargate Highway Rescue Hub",
        "phone": "+91 98811 55667",
        "lat": 18.5018,
        "lng": 73.8580,
        "services": ["towing_needed", "engine_overheat", "dead_battery", "flat_tyre"],
        "rating": 4.8,
        "reviews_count": 142,
        "is_available": True,
        "eta_minutes": 14,
    },
    {
        "id": "mech-006",
        "name": "Mahesh Jagtap",
        "shop_name": "Wakad Bridge Roadside Specialists",
        "phone": "+91 98229 66330",
        "lat": 18.5990,
        "lng": 73.7660,
        "services": ["flat_tyre", "dead_battery", "fuel_empty", "towing_needed"],
        "rating": 4.8,
        "reviews_count": 178,
        "is_available": True,
        "eta_minutes": 11,
    },
    {
        "id": "mech-007",
        "name": "Kiran Salunkhe",
        "shop_name": "Hadapsar Magarpatta QuickFix",
        "phone": "+91 99220 88441",
        "lat": 18.5130,
        "lng": 73.9280,
        "services": ["engine_overheat", "flat_tyre", "dead_battery", "mechanical_lockout"],
        "rating": 4.6,
        "reviews_count": 89,
        "is_available": True,
        "eta_minutes": 16,
    },
    {
        "id": "mech-008",
        "name": "Deepak Kamble",
        "shop_name": "Pimpri Chinchwad Heavy Towing",
        "phone": "+91 98500 11992",
        "lat": 18.6280,
        "lng": 73.8000,
        "services": ["towing_needed", "engine_overheat", "dead_battery"],
        "rating": 4.9,
        "reviews_count": 260,
        "is_available": True,
        "eta_minutes": 13,
    }
]

BREAKDOWN_REQUESTS: Dict[str, Dict] = {}
SOS_ALERTS: Dict[str, Dict] = {}
CHAT_MESSAGES: Dict[str, List[Dict]] = {}

def haversine(lat1: float, lon1: float, lat2: float, lon2: float) -> float:
    R = 6371.0
    dlat = math.radians(lat2 - lat1)
    dlon = math.radians(lon2 - lon1)
    a = math.sin(dlat / 2)**2 + math.cos(math.radians(lat1)) * math.cos(math.radians(lat2)) * math.sin(dlon / 2)**2
    c = 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))
    return round(R * c, 2)

def get_nearby_mechanics(lat: float, lng: float, radius_km: float = 10.0, issue_type: Optional[str] = None) -> List[Dict]:
    results = []
    for m in PUNE_MECHANICS:
        dist = haversine(lat, lng, m["lat"], m["lng"])
        if dist <= radius_km:
            if issue_type and issue_type not in m["services"]:
                continue
            item = dict(m)
            item["distance_km"] = dist
            item["eta_minutes"] = max(5, int(3 + dist * 2.5))
            results.append(item)
    results.sort(key=lambda x: x["distance_km"])
    return results

def assign_nearest_mechanic(lat: float, lng: float, issue_type: str) -> Dict:
    nearby = get_nearby_mechanics(lat, lng, radius_km=25.0, issue_type=issue_type)
    if not nearby:
        nearby = get_nearby_mechanics(lat, lng, radius_km=30.0)
    if nearby:
        return dict(nearby[0])
    # Fallback to first mechanic with calculated distance
    fallback = dict(PUNE_MECHANICS[0])
    dist = haversine(lat, lng, fallback["lat"], fallback["lng"])
    fallback["distance_km"] = dist
    fallback["eta_minutes"] = max(5, int(3 + dist * 2.5))
    return fallback
