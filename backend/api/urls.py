from django.urls import path
from .views.chat_view import *
from .views.auth_view import *
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from api.views.session_view import *


urlpatterns = [
    path("stream/<uuid:session_id>/", ChatStreamView.as_view()),
    path("answer/", ChatView.as_view()),
    
    path('token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    
    path('signup/otp/', CreateOtp.as_view()),
    path('signup/', SignupView.as_view()),
    
    path("sessions/", SessionListCreateView.as_view()),
    path("sessions/<uuid:session_id>/", SessionRetrieveUpdateDestroyView.as_view()),
]
