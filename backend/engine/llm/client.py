from openai import OpenAI
from django.conf import settings


class LLMClient:
    """
    Abstracts LLM provider (OpenAI / DeepSeek / Local).
    """

    def __init__(self):
        self.client = OpenAI(
            api_key=settings.LLM_API_KEY,
            base_url=settings.LLM_BASE_URL,
        )

    def complete(self, messages: list[dict]) -> str:
        response = self.client.chat.completions.create(
            model=settings.LLM_MODEL,
            messages=messages,
        )
        return response.choices[0].message.content
                
    def stream(self, messages: list[dict]):
        response = self.client.chat.completions.create(
            model=settings.LLM_MODEL,
            messages=messages,
            stream=True,
        )

        for chunk in response:
            if chunk.choices[0].delta.content:
                yield chunk.choices[0].delta.content