from engine.prompts.educational import build_prompt
from engine.llm.client import LLMClient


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

    def stream(self, question: str):
        prompt = build_prompt(question, "")
        return self.llm_client.stream(prompt)

