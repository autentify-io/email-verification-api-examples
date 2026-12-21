"""Verify a list of addresses in one batch. Usage: python batch.py emails.txt (one address per line)"""
import os
import sys
import time

import requests

API = "https://gateway.autentify.io"
HEADERS = {"Authorization": f"Bearer {os.environ['AUTENTIFY_API_KEY']}"}

with open(sys.argv[1], encoding="utf-8") as f:
    emails = [line.strip() for line in f if line.strip()]

batch = requests.post(f"{API}/v1/verify/batches", headers=HEADERS, json={"emails": emails}, timeout=60)
batch.raise_for_status()
batch_id = batch.json()["id"]
print(f"batch {batch_id} created")

# Wait until it is done (queued -> processing -> completed).
while True:
    status = requests.get(f"{API}/v1/verify/batches/{batch_id}", headers=HEADERS, timeout=30).json()
    print(f"{status['status']} {status.get('progress', 0)}%")
    if status["status"] in ("completed", "completed_with_errors", "failed"):
        break
    time.sleep(5)

# Page through the results.
cursor = 0
while cursor is not None:
    page = requests.get(
        f"{API}/v1/verify/batches/{batch_id}/results",
        headers=HEADERS,
        params={"cursor": cursor, "limit": 500},
        timeout=30,
    ).json()
    for row in page["results"]:
        if "result" in row:
            print(f"{row['input']}: {row['result']['state']} ({row['result'].get('reason')})")
        elif "error" in row:
            print(f"{row['input']}: {row['error']['code']}")
    cursor = page.get("next_cursor")
