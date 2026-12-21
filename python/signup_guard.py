"""Sign-up guard: block non-existent and disposable emails, never block on our own failure."""
import logging
import os

import requests

API = "https://gateway.autentify.io"
KEY = os.environ["AUTENTIFY_API_KEY"]


def check_signup_email(email: str) -> str | None:
    """Return an error message to show the user, or None to let the sign-up go on."""
    try:
        response = requests.post(
            f"{API}/v1/verify",
            headers={"Authorization": f"Bearer {KEY}"},
            json={"email": email},
            timeout=8,
        )
        response.raise_for_status()
        result = response.json()
    except requests.RequestException as exc:  # timeout, 429, network: let it go and log
        logging.warning("email check skipped: %s", exc)
        return None

    if result["state"] == "undeliverable":
        return "This email doesn't exist. Please check what you typed."
    if result["state"] == "risky" and result.get("reason") == "disposable_email":
        return "Please use a permanent email. Temporary emails are not accepted."
    return None


if __name__ == "__main__":
    print(check_signup_email("jane@acme.com") or "ok")
