from uuid import UUID

from engine.llm.client import LLMClient
from engine.prompts.assistant import build_prompt
from engine.services.memory_service import MemoryService


class ChatService:
    """
    Orchestrates the chat flow for question-answer interactions.

    Responsibilities:
    - Accept user questions
    - Retrieve relevant session memory/context
    - Build prompts for the LLM
    - Return full or streaming responses
    """

    def __init__(self):
        """
        Initialize the LLM client for generating responses.
        """
        self.llm_client = LLMClient()

    def ask(self, question: str) -> str:
        """
        Process a question and return the LLM's full answer.

        Currently uses an empty context.
        """
        prompt = build_prompt(question, "")
        answer = self.llm_client.complete(prompt)
        return answer

    def stream(self, question: str, user, session_id: UUID):
        """
        Process a question and stream the LLM's response token by token.

        Includes short-term session memory in the prompt for context.
        """
        memory_service = MemoryService(session_id, user)
        prompt = build_prompt(question, memory_service.get_short_memory())

        return self.llm_client.stream(
            prompt,
            session_id=session_id,
            user=user,
            user_message=question,
        )
