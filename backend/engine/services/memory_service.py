from chat.models import ChatSession
from typing import List, Dict
from uuid import UUID
from config.settings import SHORT_MEMORY_LIMIT
from django.shortcuts import get_object_or_404

class MemoryService:
    """
    Handles chat session memory, including short-term, summaries, and user info.
    """

    def __init__(self, session_id: UUID, user):
        self.current_session = get_object_or_404(ChatSession, owner=user, pk=session_id)

    def get_short_memory(self, last_n: int = SHORT_MEMORY_LIMIT) -> List[Dict[str, str]]:
        """
        Return last N messages of a session as a list of dicts:
        """
        last_messages = self.current_session.chat_messages.all().order_by('-created_at')[:last_n]
        last_messages = list(reversed(last_messages))
        return [{"role": msg.get_role_display(), "content": msg.text} for msg in last_messages]

    def get_summary_memory(self):
        """
        Return a summarized representation of this chat session.
        Useful for long-term memory or RAG context.
        """
        pass

    def get_user_info_memory(self):
        """
        Return relevant user info extracted from session.
        """
        pass
