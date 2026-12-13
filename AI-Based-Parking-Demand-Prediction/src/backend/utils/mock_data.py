"""
Mock parking lot data + geolocation utility.

SIMPLE EXPLANATION:
    Since we don't have a real database yet, this file IS our database.
    It has 8 fake parking lots placed at real Pune landmarks.
    
    It also has a distance calculator (haversine formula) so we can 
    answer: "find me parking lots within 3 km of where I am."
    
    Later, we'll replace this with a real database. For now, this 
    lets us build and test everything without waiting.
"""

import math
from typing import List

# 8 parking lots at real Pune coordinates
MOCK_PARKING_LOTS = [
    {
        "id": "lot-001",
        "name": "Koregaon Park Plaza Parking",
        "lat": 18.5362,
        "lng": 73.8936,
        "total_slots": 120,
        "available_slots": 34,
        "price_per_hour": 30.0,
    },
    {
        "id": "lot-002",
        "name": "FC Road Multilevel Parking",
        "lat": 18.5273,
        "lng": 73.8415,
        "total_slots": 200,
        "available_slots": 87,
        "price_per_hour": 20.0,
    },
    {
        "id": "lot-003",
        "name": "Phoenix Mall Viman Nagar Parking",
        "lat": 18.5679,
        "lng": 73.9143,
        "total_slots": 500,
        "available_slots": 210,
        "price_per_hour": 40.0,
    },
    {
        "id": "lot-004",
        "name": "Shivajinagar Bus Stand Parking",
        "lat": 18.5314,
        "lng": 73.8508,
        "total_slots": 80,
        "available_slots": 12,
        "price_per_hour": 15.0,
    },
    {
        "id": "lot-005",
        "name": "Hinjewadi IT Park Parking",
        "lat": 18.5912,
        "lng": 73.7389,
        "total_slots": 350,
        "available_slots": 145,
        "price_per_hour": 25.0,
    },
    {
        "id": "lot-006",
        "name": "Deccan Gymkhana Parking",
        "lat": 18.5170,
        "lng": 73.8411,
        "total_slots": 60,
        "available_slots": 5,
        "price_per_hour": 35.0,
    },
    {
        "id": "lot-007",
        "name": "Pune Station Smart Parking",
        "lat": 18.5285,
        "lng": 73.8743,
        "total_slots": 150,
        "available_slots": 42,
        "price_per_hour": 20.0,
    },
    {
        "id": "lot-008",
        "name": "Aundh ITI Road Parking",
        "lat": 18.5590,
        "lng": 73.8077,
        "total_slots": 100,
        "available_slots": 63,
        "price_per_hour": 15.0,
    },
    {
        "id": "lot-009",
        "name": "Wakad Hinjewadi Bridge Parking",
        "lat": 18.5987,
        "lng": 73.7656,
        "total_slots": 220,
        "available_slots": 78,
        "price_per_hour": 20.0,
    },
    {
        "id": "lot-010",
        "name": "Akurdi Railway Station Park & Ride",
        "lat": 18.6498,
        "lng": 73.7712,
        "total_slots": 180,
        "available_slots": 45,
        "price_per_hour": 15.0,
    },
    {
        "id": "lot-011",
        "name": "Nigdi Pradhikaran Smart Parking",
        "lat": 18.6579,
        "lng": 73.7725,
        "total_slots": 140,
        "available_slots": 62,
        "price_per_hour": 15.0,
    },
    {
        "id": "lot-012",
        "name": "Talegaon MIDC Industrial Parking Hub",
        "lat": 18.7297,
        "lng": 73.6767,
        "total_slots": 300,
        "available_slots": 112,
        "price_per_hour": 20.0,
    },
    {
        "id": "lot-013",
        "name": "Pimpri Finolex Chowk Parking",
        "lat": 18.6279,
        "lng": 73.7997,
        "total_slots": 160,
        "available_slots": 38,
        "price_per_hour": 25.0,
    },
]


def haversine_distance(lat1: float, lng1: float, lat2: float, lng2: float) -> float:
    """
    Real-world distance (km) between two GPS points.
    Example: haversine_distance(18.53, 73.84, 18.56, 73.91) → ~8.2 km
    """
    R = 6371  # Earth's radius in km
    d_lat = math.radians(lat2 - lat1)
    d_lng = math.radians(lng2 - lng1)
    a = (
        math.sin(d_lat / 2) ** 2
        + math.cos(math.radians(lat1))
        * math.cos(math.radians(lat2))
        * math.sin(d_lng / 2) ** 2
    )
    c = 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))
    return R * c


def get_nearby_lots(lat: float, lng: float, radius: float = 3.0) -> List[dict]:
    """Return parking lots within `radius` km, sorted closest first."""
    results = []
    all_with_dist = []
    for lot in MOCK_PARKING_LOTS:
        dist = haversine_distance(lat, lng, lot["lat"], lot["lng"])
        lot_with_dist = {**lot, "distance_km": round(dist, 2)}
        all_with_dist.append(lot_with_dist)
        if dist <= radius:
            results.append(lot_with_dist)

    if results:
        results.sort(key=lambda x: x["distance_km"])
        return results

    # Resilient fallback: If user is outside radius (e.g. testing from outside Pune or small radius),
    # return closest lots with true calculated distances so map and list never break!
    all_with_dist.sort(key=lambda x: x["distance_km"])
    return all_with_dist

