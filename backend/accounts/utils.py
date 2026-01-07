from django.utils import timezone
from datetime import timedelta
import random

def generate_otp() -> dict:
    """
    Generate a 4-digit OTP code and expiration time.
    Returns a dict with otp_code and otp_expiration.
    """
    otp_code = random.randint(1000, 9999)
    otp_expiration = timezone.now() + timedelta(minutes=3)

    # For development / testing only
    print(f"Generated OTP: {otp_code} (expires at {otp_expiration})")

    return {
        "otp_code": otp_code,
        "otp_expiration": otp_expiration
    }

def send_otp(code: int, email: str):
    """
    Send OTP code to the user.
    Currently just prints for development purposes.
    Replace this with actual email/SMS sending logic.
    """
    print(f"Sending OTP {code} to {email}")
