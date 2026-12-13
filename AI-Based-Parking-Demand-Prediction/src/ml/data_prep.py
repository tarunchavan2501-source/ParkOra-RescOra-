"""
Generate synthetic parking demand dataset.

SIMPLE EXPLANATION:
    We don't have real parking data, so we CREATE realistic fake data.
    
    Each row says something like:
    "At Koregaon Park lot, on a Monday at 9 AM, with clear weather 
    and no event nearby, parking was 72% full."
    
    We generate ~17,000 rows across all 8 lots for 90 days.
    
    The fake data follows real-world patterns:
    - Morning rush (8-10 AM) → busier
    - Lunch (12-2 PM) → peak
    - Night (10 PM-6 AM) → empty
    - Weekends → less busy (except malls)
    - Rain → more people drive
    - Events → much busier
    
    RUN:  python -m src.ml.data_prep
    OUTPUT:  data/parking_demand_synthetic.csv
"""

import csv
import random
import os

LOT_IDS = [f"lot-00{i}" for i in range(1, 9)]
WEATHER_OPTIONS = ["clear", "cloudy", "rainy"]

# Base occupancy by hour (0-23). Higher = busier.
HOUR_BASE = {
    0: 15, 1: 10, 2: 8, 3: 5, 4: 5, 5: 10,
    6: 20, 7: 35, 8: 55, 9: 70, 10: 75, 11: 80,
    12: 85, 13: 82, 14: 78, 15: 72, 16: 70, 17: 75,
    18: 80, 19: 70, 20: 55, 21: 40, 22: 30, 23: 20,
}

# Some lots are naturally busier than others
LOT_MULTIPLIER = {
    "lot-001": 1.0,   # Koregaon Park
    "lot-002": 1.1,   # FC Road — busy
    "lot-003": 1.15,  # Phoenix Mall — very busy
    "lot-004": 0.9,   # Shivajinagar
    "lot-005": 1.05,  # Hinjewadi IT
    "lot-006": 1.2,   # Deccan — always packed, small lot
    "lot-007": 0.95,  # Pune Station
    "lot-008": 0.85,  # Aundh — quieter
}


def calc_occupancy(hour, day_of_week, weather, event, lot_id):
    """Generate realistic occupancy % from input features."""
    base = HOUR_BASE[hour]

    # Weekends: malls busier, offices quieter
    if day_of_week >= 5:
        if lot_id in ("lot-003", "lot-001", "lot-006"):
            base *= 1.15
        else:
            base *= 0.75

    # Hinjewadi IT: packed Mon-Fri 9-6, dead on weekends
    if lot_id == "lot-005":
        if day_of_week >= 5:
            base *= 0.4
        elif 9 <= hour <= 17:
            base *= 1.3

    if weather == "rainy":
        base *= 1.1
    elif weather == "cloudy":
        base *= 1.02

    if event == 1:
        base *= 1.35

    base *= LOT_MULTIPLIER.get(lot_id, 1.0)
    noise = random.uniform(-10, 10)
    return round(max(2, min(100, base + noise)), 1)


def generate(num_days=90):
    """Generate dataset for num_days across all lots, every hour."""
    rows = []
    for day in range(num_days):
        day_of_week = day % 7  # 0=Mon ... 6=Sun
        weather = random.choices(WEATHER_OPTIONS, weights=[0.55, 0.30, 0.15])[0]
        event = 1 if random.random() < 0.10 else 0

        for lot_id in LOT_IDS:
            for hour in range(24):
                rows.append({
                    "lot_id": lot_id,
                    "hour": hour,
                    "day_of_week": day_of_week,
                    "weather": weather,
                    "nearby_event": event,
                    "occupancy_percent": calc_occupancy(hour, day_of_week, weather, event, lot_id),
                })
    return rows


def save_csv(rows, filepath):
    os.makedirs(os.path.dirname(filepath), exist_ok=True)
    fields = ["lot_id", "hour", "day_of_week", "weather", "nearby_event", "occupancy_percent"]
    with open(filepath, "w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=fields)
        writer.writeheader()
        writer.writerows(rows)
    print(f"[OK] Saved {len(rows):,} rows -> {filepath}")


if __name__ == "__main__":
    print("[*] Generating synthetic parking demand data...")
    data = generate(num_days=90)
    out = os.path.normpath(os.path.join(os.path.dirname(__file__), "..", "..", "data", "parking_demand_synthetic.csv"))
    save_csv(data, out)
    print(f"\nSample: {data[0]}")
