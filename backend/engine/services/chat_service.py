from engine.prompts.educational import build_prompt
from engine.llm.client import LLMClient
from engine.services.memory_service import *


class ChatService:
    """
    Orchestrates the chat flow:
    question -> retrieve context -> build prompt -> call LLM
    """

    def __init__(self):
        self.llm_client = LLMClient()

    def ask(self, question: str) -> str:
        prompt = build_prompt(question, "")
        answer = self.llm_client.complete(prompt)
        return answer

    def stream(self, question: str, user, session_id: UUID):
        memory_service = MemoryService(session_id, user)
        prompt = build_prompt(question, memory_service.get_short_memory())
        return self.llm_client.stream(prompt, session_id=session_id, user=user, user_message=question)

