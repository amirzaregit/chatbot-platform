from rest_framework.views import APIView
from rest_framework.permissions import AllowAny
from rest_framework import status
from api.responses import api_response
from api.serializers.auth_serializer import SignupSerializer, VerifyOtpSerializer
from accounts.services import AuthService
from rest_framework_simplejwt.tokens import RefreshToken

class CreateOtp(APIView):
    permission_classes = [AllowAny]
    authentication_classes = []

    def post(self, request):
        serializer = SignupSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        AuthService.send_signup_otp(serializer.validated_data["email"])
        return api_response(success=True, message="OTP sent successfully.")

class SignupView(APIView):
    permission_classes = [AllowAny]
    authentication_classes = []

    def post(self, request):
        serializer = VerifyOtpSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        user = AuthService.create_user_with_otp(
            email=serializer.validated_data["email"],
            password=serializer.validated_data["password"]
        )

        refresh = RefreshToken.for_user(user)
        tokens = {"access": str(refresh.access_token), "refresh": str(refresh)}

        return api_response(data=tokens, success=True, message="Signup successful.")
