from rest_framework import serializers
from rest_framework.validators import UniqueValidator
from accounts.models import User, Otp
from django.utils import timezone

class SignupSerializer(serializers.Serializer):
    email = serializers.EmailField(
        validators=[
            UniqueValidator(
                queryset=User.objects.all(),
                message="This email is already registered."
            )
        ]
    )
    
    def validate_email(self, value):
        """
        Check if an OTP already exists and is still valid for this email.
        """
        otp = Otp.objects.filter(email=value).first()
        if otp and timezone.now() <= otp.otp_expiration:
            raise serializers.ValidationError(
                "You must wait 3 minutes before requesting another code."
            )
        return value

class VerifyOtpSerializer(serializers.Serializer):
    email = serializers.EmailField()
    password = serializers.CharField(min_length=6)
    code = serializers.CharField(min_length=4)

    def validate(self, data):
        """
        Check if OTP exists and is valid.
        """
        email = data["email"]
        code = data["code"]
        otp = Otp.objects.filter(email=email).first()
        if not otp:
            raise serializers.ValidationError({"email": ["No OTP found for this email."]})

        if timezone.now() > otp.otp_expiration:
            otp.delete()
            raise serializers.ValidationError({"code": ["OTP has expired."]})

        if otp.otp_code != code:
            raise serializers.ValidationError({"code": ["Invalid OTP code."]})

        return data
