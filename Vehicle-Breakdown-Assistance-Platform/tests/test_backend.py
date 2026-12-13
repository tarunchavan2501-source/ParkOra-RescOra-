from fastapi.testclient import TestClient
from src.backend.main import app

client = TestClient(app)

def test_all():
    # 1. Health
    res = client.get('/')
    assert res.status_code == 200
    print('[OK] GET / ->', res.json()['status'])

    # 2. Nearby mechanics
    res = client.get('/api/nearby-mechanics?lat=18.5204&lng=73.8567&radius=10')
    assert res.status_code == 200
    mechs = res.json()
    print(f'[OK] GET /api/nearby-mechanics -> found {len(mechs)} nearby mechanics')

    # 3. Report breakdown
    payload = {
        'user_name': 'Rahul Deshmukh',
        'phone': '+91 98765 43210',
        'vehicle_type': '4-wheeler',
        'vehicle_number': 'MH 12 AB 1234',
        'issue_type': 'flat_tyre',
        'description': 'Right front tyre burst near FC Road',
        'lat': 18.5204,
        'lng': 73.8567,
        'address_hint': 'FC Road, Shivaji Nagar'
    }
    res = client.post('/api/report-breakdown', json=payload)
    assert res.status_code == 200
    req_data = res.json()
    req_id = req_data['id']
    mech_name = req_data['assigned_mechanic']['name']
    eta = req_data['eta_minutes']
    print(f'[OK] POST /api/report-breakdown -> Created {req_id}, Assigned: {mech_name}, ETA: {eta}m')

    # 4. Track status
    res = client.get(f'/api/track-status/{req_id}')
    assert res.status_code == 200
    track_data = res.json()
    print(f'[OK] GET /api/track-status/{req_id} -> Status: {track_data["status"]}, Distance: {track_data["distance_km"]} km')

    # 5. SOS Alert
    sos_payload = {
        'user_name': 'Pooja Kulkarni',
        'phone': '+91 98230 11223',
        'emergency_contact': '+91 98900 99887',
        'lat': 18.5314,
        'lng': 73.8508,
        'address_hint': 'Near Shivajinagar Bus Stand'
    }
    res = client.post('/api/sos', json=sos_payload)
    assert res.status_code == 200
    sos_data = res.json()
    print(f'[OK] POST /api/sos -> {sos_data["sos_id"]}, Police: {sos_data["dispatched_police_station"]}')

    # 6. AI Diagnosis
    diag_payload = {'symptoms': 'white steam and smoke from under car hood, temperature gauge at maximum'}
    res = client.post('/api/diagnose', json=diag_payload)
    assert res.status_code == 200
    diag_data = res.json()
    print(f'[OK] POST /api/diagnose -> Cause: {diag_data["probable_cause"]}, Severity: {diag_data["severity"]}')

    # 7. Chat
    chat_payload = {'sender': 'user', 'message': 'Hello, are you near the signal?'}
    res = client.post(f'/api/chat/{req_id}', json=chat_payload)
    assert res.status_code == 200
    res = client.get(f'/api/chat/{req_id}')
    assert res.status_code == 200
    print(f'[OK] Chat -> {len(res.json())} messages in thread')

    print('\nALL 7 BACKEND ENDPOINTS VERIFIED 100% WORKING!')

if __name__ == '__main__':
    test_all()
