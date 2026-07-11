from rest_framework import status
from rest_framework.views import APIView
from rest_framework_simplejwt.tokens import RefreshToken

from api.responses import api_response
from api.serializers.auth_serializer import SignupSerializer, VerifyOtpSerializer
from accounts.services import AuthService


class CreateOtp(APIView):
    """
    API endpoint responsible for initiating the signup flow.

    Validates the email address and triggers OTP generation
    and delivery via the authentication service.
    """

    def post(self, request):
        serializer = SignupSerializer(data=request.data)
        print(request.data)
        serializer.is_valid(raise_exception=True)

        AuthService.send_signup_otp(
            serializer.validated_data["email"]
        )

        return api_response(
            success=True,
            message="OTP sent successfully.",
        )


class SignupView(APIView):
    """
    API endpoint responsible for completing user registration.

    Verifies the OTP, creates the user account, and issues
    JWT access and refresh tokens upon success.
    """

    def post(self, request):
        serializer = VerifyOtpSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        user = AuthService.create_user_with_otp(
            email=serializer.validated_data["email"],
            password=serializer.validated_data["password"],
        )

        refresh = RefreshToken.for_user(user)
        tokens = {
            "access": str(refresh.access_token),
            "refresh": str(refresh),
        }

        return api_response(
            data=tokens,
            success=True,
            message="Signup successful.",
        )
