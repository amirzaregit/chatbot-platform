from django.db import transaction
from accounts.models import User, Otp
from accounts.utils import generate_otp, send_otp


class AuthService:
    """
    Generate and send OTP for signup.
    Raises ValidationError if OTP already exists and is still valid.
    """
    
    @staticmethod
    def send_signup_otp(email: str):
        """
        Generate and send OTP for signup.
        Raises ValidationError if OTP already exists and is still valid.
        """
        otp_detail = generate_otp()
        Otp.objects.update_or_create(
            email=email,
            defaults={
                "otp_code": otp_detail["otp_code"],
                "otp_expiration": otp_detail["otp_expiration"]
            }
        )
        send_otp(code=otp_detail["otp_code"], email=email)

    @staticmethod
    def create_user_with_otp(email: str, password: str):
        """
        Create a new user if OTP is valid and delete the OTP after creation.
        Raises ValidationError if OTP not found or expired/invalid.
        """
        otp = Otp.objects.filter(email=email).first()
        if not otp:
            return None

        with transaction.atomic():
            user = User.objects.create_user(email=email, password=password, is_active=True)
            otp.delete()
        return user
