"""
Train a demand prediction model.

SIMPLE EXPLANATION:
    This script:
    1. Reads the synthetic CSV dataset
    2. Converts text features (weather, lot_id) into numbers
    3. Trains a Random Forest model to predict occupancy %
    4. Saves the trained model to models/demand_model.pkl
    
    INPUT FEATURES:  lot_id, hour, day_of_week, weather, nearby_event
    OUTPUT:          occupancy_percent (0-100)
    
    Think of it like teaching the computer:
    "Given it's lot-003 on a Monday at 2 PM with rainy weather and 
    an event nearby, the parking will be about 92% full."
    
    RUN:  python -m src.ml.train_model
    OUTPUT:  models/demand_model.pkl
"""

import csv
import os
import pickle

# We use scikit-learn for the ML model
from sklearn.ensemble import RandomForestRegressor
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_absolute_error, r2_score
from sklearn.preprocessing import LabelEncoder

# Paths
BASE_DIR = os.path.normpath(os.path.join(os.path.dirname(__file__), "..", ".."))
DATA_PATH = os.path.join(BASE_DIR, "data", "parking_demand_synthetic.csv")
MODEL_PATH = os.path.join(BASE_DIR, "models", "demand_model.pkl")
ENCODERS_PATH = os.path.join(BASE_DIR, "models", "label_encoders.pkl")


def load_data(filepath):
    """Read CSV and return list of dicts."""
    with open(filepath, "r", encoding="utf-8") as f:
        return list(csv.DictReader(f))


def train():
    print("[*] Loading dataset...")
    raw = load_data(DATA_PATH)
    print(f"   Loaded {len(raw):,} rows")

    # Encode text columns to numbers
    # "clear"->0, "cloudy"->1, "rainy"->2  |  "lot-001"->0, "lot-002"->1, etc.
    lot_encoder = LabelEncoder()
    weather_encoder = LabelEncoder()

    lot_ids = [r["lot_id"] for r in raw]
    weathers = [r["weather"] for r in raw]

    lot_encoder.fit(lot_ids)
    weather_encoder.fit(weathers)

    # Build feature matrix (X) and target array (y)
    X = []
    y = []
    for r in raw:
        X.append([
            lot_encoder.transform([r["lot_id"]])[0],
            int(r["hour"]),
            int(r["day_of_week"]),
            weather_encoder.transform([r["weather"]])[0],
            int(r["nearby_event"]),
        ])
        y.append(float(r["occupancy_percent"]))

    # Split: 80% train, 20% test
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    print(f"   Train: {len(X_train):,} rows  |  Test: {len(X_test):,} rows")

    # Train a Random Forest (100 decision trees working together)
    print("[*] Training Random Forest model...")
    model = RandomForestRegressor(n_estimators=100, random_state=42, n_jobs=-1)
    model.fit(X_train, y_train)

    # Evaluate
    predictions = model.predict(X_test)
    mae = mean_absolute_error(y_test, predictions)
    r2 = r2_score(y_test, predictions)
    print(f"\n[RESULTS] Model Performance:")
    print(f"   MAE  = {mae:.2f}%  (average prediction error)")
    print(f"   R2   = {r2:.4f}   (1.0 = perfect, 0.0 = useless)")

    # Feature importance -- which inputs matter most?
    feature_names = ["lot_id", "hour", "day_of_week", "weather", "nearby_event"]
    importances = model.feature_importances_
    print(f"\n[INFO] Feature Importance:")
    for name, imp in sorted(zip(feature_names, importances), key=lambda x: -x[1]):
        print(f"   {name:15s} -> {imp:.3f}")

    # Save model + encoders
    os.makedirs(os.path.dirname(MODEL_PATH), exist_ok=True)
    with open(MODEL_PATH, "wb") as f:
        pickle.dump(model, f)
    with open(ENCODERS_PATH, "wb") as f:
        pickle.dump({"lot": lot_encoder, "weather": weather_encoder}, f)

    print(f"\n[OK] Model saved -> {MODEL_PATH}")
    print(f"[OK] Encoders saved -> {ENCODERS_PATH}")
    return model


if __name__ == "__main__":
    train()
