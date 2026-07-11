from django.utils import timezone
from rest_framework import serializers
from rest_framework.validators import UniqueValidator
from django.contrib.auth.password_validation import validate_password

from accounts.models import User, Otp


class SignupSerializer(serializers.Serializer):
    """
    Serializer responsible for validating signup requests
    and controlling OTP generation frequency per email.
    """

    email = serializers.EmailField(
        validators=[
            UniqueValidator(
                queryset=User.objects.all(),
                message="This email is already registered.",
            )
        ]
    )
    
    password = serializers.CharField(write_only=True)
    
    def validate_password(self, value):
        validate_password(value)
        return value

    def validate_email(self, value):
        """
        Prevent OTP spamming by enforcing a cooldown window.

        If a valid (non-expired) OTP already exists for this email,
        a new one cannot be requested until it expires.
        """
        otp = Otp.objects.filter(email=value).first()

        if otp and timezone.now() <= otp.otp_expiration:
            raise serializers.ValidationError(
                "You must wait 3 minutes before requesting another code."
            )

        return value


class VerifyOtpSerializer(serializers.Serializer):
    """
    Serializer responsible for OTP verification and credential validation.
    """

    email = serializers.EmailField()
    password = serializers.CharField(write_only=True)
    code = serializers.CharField(min_length=4)

    def validate_password(self, value):
        validate_password(value)
        return value

    def validate(self, data):
        """
        Validate OTP existence, expiration, and correctness.

        Ensures that:
        - An OTP was generated for the given email
        - The OTP has not expired
        - The provided code matches the stored value
        """
        email = data["email"]
        code = data["code"]

        otp = Otp.objects.filter(email=email).first()
        if not otp:
            raise serializers.ValidationError(
                {"email": ["No OTP found for this email."]}
            )

        if timezone.now() > otp.otp_expiration:
            otp.delete()
            raise serializers.ValidationError(
                {"code": ["OTP has expired."]}
            )

        if otp.otp_code != code:
            raise serializers.ValidationError(
                {"code": ["Invalid OTP code."]}
            )

        return data
