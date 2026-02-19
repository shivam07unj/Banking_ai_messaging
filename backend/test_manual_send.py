import requests
import json

url = "http://localhost:8000/analyze/notification/send"
headers = {"Content-Type": "application/json"}
data = {
    "user_id": "b2e98ead-2d90-4fa5-8887-da7b14092e0f", # Valid User ID from DB (verified)
    "message": "Manual test message via python script",
    "channel": "email"
}

try:
    response = requests.post(url, headers=headers, json=data)
    print(f"Status Code: {response.status_code}")
    print(f"Response Body: {response.text}")
except Exception as e:
    print(f"Request failed: {e}")
