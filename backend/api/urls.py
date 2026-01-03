from django.urls import path
from .views import *

urlpatterns = [
    path("stream/", ChatStreamView.as_view()),
    path("answer/", ChatView.as_view())
]
