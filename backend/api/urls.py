from django.urls import path
from .views.chat_view import *
from .views.auth_view import *
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView


urlpatterns = [
    path("stream/", ChatStreamView.as_view()),
    path("answer/", ChatView.as_view()),
    
    path('token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    
    path('signup/otp', CreateOtp.as_view()),
    path('signup/', SignupView.as_view())
]
