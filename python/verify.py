"""Verify one email address. Usage: python verify.py jane@acme.com"""
import os
import sys

import requests

API = "https://gateway.autentify.io"
KEY = os.environ["AUTENTIFY_API_KEY"]

email = sys.argv[1] if len(sys.argv) > 1 else "jane@acme.com"
response = requests.post(
    f"{API}/v1/verify",
    headers={"Authorization": f"Bearer {KEY}"},
    json={"email": email},
    timeout=30,
)
response.raise_for_status()
result = response.json()
print(f"{result['email']}: {result['state']} ({result.get('reason')}), score {result.get('score')}")
