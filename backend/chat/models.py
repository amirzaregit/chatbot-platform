from django.db import models
from accounts.models import User
import uuid

# Create your models here.

class ChatSession(models.Model):
    id = models.UUIDField(primary_key=True, unique=True, default=uuid.uuid4, editable=False)
    owner = models.ForeignKey(User, on_delete=models.CASCADE, related_name="chat_sessions")
    title = models.CharField(max_length=30, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

class ChatMessage(models.Model):
    ROLE_CHOICES = (
        ("u" , "user"),
        ("a", "assistant")
    )
    session = models.ForeignKey(ChatSession, on_delete=models.CASCADE, related_name="chat_messages")
    role = models.CharField(max_length=1, choices=ROLE_CHOICES)
    text = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    
    class  Meta:
        ordering = ['created_at']