"""Test script for the FastAPI Spam/Ham prediction API.

Tests:
- GET /health
- POST /predict with the 5 custom portfolio/SMS test examples
- Empty input, whitespace-only input, excessively long input, and malformed JSON

Usage:
  1. Start FastAPI in one terminal:
       cd ml-service && .venv/bin/uvicorn app:app --host 127.0.0.1 --port 8000
  2. Run tests in another terminal:
       cd ml-service && .venv/bin/python test_model.py
"""

from __future__ import annotations

import json
import os
import sys
import urllib.error
import urllib.request

BASE_URL = os.getenv("SPAM_API_URL", "http://127.0.0.1:8000").rstrip("/")

TEST_MESSAGES = [
    "Congratulations! You have won a free ticket. Claim now.",
    "Are we still meeting in the library at 4 pm?",
    "Your package is ready for collection tomorrow.",
    "URGENT! Click this link to claim your cash reward.",
    "Hello, I am interested in discussing an internship opportunity.",
]


def http_request(
    method: str,
    path: str,
    body: bytes | None = None,
    headers: dict[str, str] | None = None,
) -> tuple[int, dict | str]:
    req = urllib.request.Request(
        f"{BASE_URL}{path}",
        data=body,
        method=method,
        headers=headers or {},
    )
    try:
        with urllib.request.urlopen(req, timeout=10) as res:
            raw = res.read().decode("utf-8")
            try:
                return res.status, json.loads(raw)
            except json.JSONDecodeError:
                return res.status, raw
    except urllib.error.HTTPError as err:
        raw = err.read().decode("utf-8", errors="replace")
        try:
            return err.code, json.loads(raw)
        except json.JSONDecodeError:
            return err.code, raw


def main() -> None:
    failures = 0

    print("=== 1. Health Endpoint Check ===")
    status, health_data = http_request("GET", "/health")
    print(f"GET /health -> HTTP {status}: {health_data}")
    if status != 200 or not isinstance(health_data, dict) or not health_data.get("model_loaded"):
        print("FAIL: /health did not report model_loaded=True")
        failures += 1

    print("\n=== 2. Custom Message Predictions ===")
    for idx, text in enumerate(TEST_MESSAGES, start=1):
        payload = json.dumps({"message": text}).encode("utf-8")
        status, data = http_request(
            "POST",
            "/predict",
            body=payload,
            headers={"Content-Type": "application/json"},
        )
        print(f"\n[{idx}] Message: \"{text}\"")
        print(f"    HTTP Status:       {status}")
        if status == 200 and isinstance(data, dict):
            print(f"    Predicted Category: {data.get('prediction')}")
            print(f"    Spam Probability:   {data.get('spam_probability'):.4f}")
            print(f"    Ham Probability:    {data.get('ham_probability'):.4f}")
        else:
            print(f"    FAIL: Unexpected response: {data}")
            failures += 1

    print("\n=== 3. Validation & Invalid Request Checks ===")
    invalid_cases = [
        ("Empty string", json.dumps({"message": ""}).encode("utf-8")),
        ("Whitespace only", json.dumps({"message": "    "}).encode("utf-8")),
        ("Missing message field", json.dumps({}).encode("utf-8")),
        ("Excessively long (>5000 chars)", json.dumps({"message": "a" * 5001}).encode("utf-8")),
        ("Malformed JSON", b"{not-valid-json"),
    ]

    for label, raw_body in invalid_cases:
        status, data = http_request(
            "POST",
            "/predict",
            body=raw_body,
            headers={"Content-Type": "application/json"},
        )
        ok = status in (400, 422)
        print(f"{'PASS' if ok else 'FAIL'} - {label} -> HTTP {status}: {data}")
        if not ok:
            failures += 1

    if failures > 0:
        print(f"\nCompleted with {failures} failure(s).", file=sys.stderr)
        sys.exit(1)

    print("\nAll API tests passed successfully.")


if __name__ == "__main__":
    main()
