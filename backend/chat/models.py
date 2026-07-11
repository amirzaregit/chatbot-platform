import uuid

from django.db import models

from accounts.models import User


class ChatSession(models.Model):
    """
    Represents a user's chat session.

    - Each session has a unique UUID
    - Tied to a specific user (owner)
    - Optional title for easy identification
    - Timestamped at creation
    """
    id = models.UUIDField(
        primary_key=True,
        unique=True,
        default=uuid.uuid4,
        editable=False,
    )
    owner = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="chat_sessions",
    )
    title = models.CharField(
        max_length=30,
        blank=False,
        null=False
    )
    created_at = models.DateTimeField(auto_now_add=True)


class ChatMessage(models.Model):
    """
    Represents a single message within a chat session.

    - Belongs to a specific ChatSession
    - Role indicates sender: user or assistant
    - Text stores the message content
    - Messages are timestamped at creation
    """
    ROLE_CHOICES = (
        ("u", "user"),
        ("a", "assistant"),
    )

    session = models.ForeignKey(
        ChatSession,
        on_delete=models.CASCADE,
        related_name="chat_messages",
    )
    role = models.CharField(
        max_length=1,
        choices=ROLE_CHOICES,
    )
    text = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["created_at"]  # Ensures messages are returned in chronological order
