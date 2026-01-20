from typing import Dict, List
from uuid import UUID

from django.shortcuts import get_object_or_404

from chat.models import ChatSession
from config.settings import SHORT_MEMORY_LIMIT


class MemoryService:
    """
    Service for managing chat session memory.

    Supports:
    - Short-term memory: recent messages
    - Summarized memory: for RAG or long-term context
    - User info extraction: relevant metadata or user preferences
    """

    def __init__(self, session_id: UUID, user):
        """
        Initialize memory service for a specific session and user.
        """
        self.current_session = get_object_or_404(
            ChatSession,
            owner=user,
            pk=session_id,
        )

    def get_short_memory(self, last_n: int = int(SHORT_MEMORY_LIMIT)) -> List[Dict[str, str]]:
        """
        Retrieve the last N messages from the session as a structured list.

        Returns:
            List of dicts with 'role' (user/assistant) and 'content' (message text)
            in chronological order.
        """
        last_messages = (
            self.current_session.chat_messages.all()
            .order_by("-created_at")[:last_n]
        )
        last_messages = list(reversed(last_messages))

        return [
            {"role": msg.get_role_display(), "content": msg.text}
            for msg in last_messages
        ]

    def get_summary_memory(self):
        """
        Return a summarized representation of this chat session.

        Intended for long-term memory storage or retrieval-augmented
        generation (RAG) contexts.
        """
        pass

    def get_user_info_memory(self):
        """
        Extract relevant user-specific information from the session.

        Can be used to personalize responses or preserve context across sessions.
        """
        pass
