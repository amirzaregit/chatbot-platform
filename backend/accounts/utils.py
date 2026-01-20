from datetime import timedelta
import random

from django.utils import timezone


def generate_otp() -> dict:
    """
    Generate a short-lived One-Time Password (OTP).

    - Produces a 4-digit numeric code
    - Sets a strict expiration window to limit misuse
    - Returns both values for persistence or validation
    """
    otp_code = random.randint(1000, 9999)
    otp_expiration = timezone.now() + timedelta(minutes=3)

    # Development-only visibility for debugging authentication flow
    print(f"Generated OTP: {otp_code} (expires at {otp_expiration})")

    return {
        "otp_code": otp_code,
        "otp_expiration": otp_expiration,
    }


def send_otp(code: int, email: str):
    """
    Deliver the OTP to the user.

    This is a placeholder implementation intended for development.
    In production, this should be replaced with an email or SMS provider.
    """
    print(f"Sending OTP {code} to {email}")
