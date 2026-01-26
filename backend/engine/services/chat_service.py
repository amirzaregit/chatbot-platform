from uuid import UUID

from engine.llm.client import LLMClient
from engine.prompts.assistant import build_prompt
from engine.retrieval.retriever import *
from engine.services.memory_service import MemoryService


# Shared retriever instance for semantic context lookup
retriever = RetrieverEn()


class ChatService:
    """
    Orchestrates the full chat pipeline.

    Flow:
    user question
        → retrieve semantic context (RAG)
        → retrieve short-term session memory
        → build structured prompt
        → invoke LLM (streaming or full)
    """

    def __init__(self):
        """
        Initialize the chat service with an LLM client.
        """
        self.llm_client = LLMClient()

    def ask(self, question: str) -> str:
        """
        Handle a non-streaming chat request.

        Uses a minimal prompt without session memory or retrieval
        context (simple fallback interaction).
        """
        prompt = build_prompt(
            question=question,
            history="",
        )

        answer = self.llm_client.complete(prompt)
        return answer

    def stream(self, question: str, user, session_id: UUID):
        """
        Handle a streaming chat request with memory and retrieval.

        - Retrieves short-term conversation memory
        - Retrieves relevant external context via semantic search
        - Streams the model response token-by-token
        """
        memory_service = MemoryService(session_id, user)

        context = retriever.get_context(
            query=question,
            top_n=6,
        )

        prompt = build_prompt(
            question=question,
            history=memory_service.get_short_memory(),
            context=context,
        )

        return self.llm_client.stream(
            prompt,
            session_id=session_id,
            user=user,
            user_message=question,
        )
