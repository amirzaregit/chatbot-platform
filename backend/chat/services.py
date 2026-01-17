from django.db import transaction
from chat.models import ChatSession, ChatMessage
from django.db.models import QuerySet
from uuid import UUID
from django.shortcuts import get_object_or_404


class ChatSessionService:
    """
    Handles lifecycle and persistence of chat sessions and messages.
    """

    def __init__(self, session_id: UUID, user):
        self.current_session = get_object_or_404(ChatSession, owner=user, pk=session_id)

    @staticmethod
    def all_sessions(user) -> QuerySet[ChatSession]:
        return ChatSession.objects.filter(owner=user).order_by("-created_at")

    @staticmethod
    def create_session(user, title: str = "") -> ChatSession:
        return ChatSession.objects.create(owner=user, title=title)

    def delete_session(self) -> None:
        self.current_session.delete()
        
    def get_session(self) -> ChatSession:
        return self.current_session

    def add_messages(self, user_message: str, assistant_message: str) -> None:
        """
        Save user and assistant messages atomically.
        """
        with transaction.atomic():
            ChatMessage.objects.create(
                session=self.current_session,
                role="u",
                text=user_message
            )
            ChatMessage.objects.create(
                session=self.current_session,
                role="a",
                text=assistant_message
            )