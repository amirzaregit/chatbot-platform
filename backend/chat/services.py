from uuid import UUID

from django.db import transaction
from django.db.models import QuerySet
from django.shortcuts import get_object_or_404

from chat.models import ChatMessage, ChatSession


class ChatSessionService:
    """
    Service layer for managing chat sessions and their messages.

    Provides methods for:
    - Retrieving all sessions for a user
    - Creating new sessions
    - Accessing, updating, or deleting a specific session
    - Adding messages atomically
    """

    def __init__(self, session_id: UUID, user):
        """
        Initialize service with a specific session and user.

        Raises 404 if session does not belong to the user.
        """
        self.current_session = get_object_or_404(
            ChatSession,
            owner=user,
            pk=session_id,
        )

    @staticmethod
    def all_sessions(user) -> QuerySet[ChatSession]:
        """
        Retrieve all chat sessions for a given user, most recent first.
        """
        return ChatSession.objects.filter(owner=user).order_by("-created_at")

    @staticmethod
    def create_session(user, title: str = "") -> ChatSession:
        """
        Create a new chat session for the user with an optional title.
        """
        return ChatSession.objects.create(owner=user, title=title)

    def delete_session(self) -> None:
        """
        Delete the current chat session.
        """
        self.current_session.delete()

    def get_session(self) -> ChatSession:
        """
        Retrieve the current chat session instance.
        """
        return self.current_session

    def add_messages(self, user_message: str, assistant_message: str) -> None:
        """
        Persist user and assistant messages in a single transaction.

        Ensures both messages are saved atomically to maintain
        session consistency.
        """
        with transaction.atomic():
            ChatMessage.objects.create(
                session=self.current_session,
                role="u",
                text=user_message,
            )
            ChatMessage.objects.create(
                session=self.current_session,
                role="a",
                text=assistant_message,
            )
