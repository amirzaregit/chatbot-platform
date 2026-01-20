from uuid import UUID

from django.conf import settings
from openai import OpenAI

from chat.services import ChatSessionService
from engine.prompts.assistant import build_prompt
from engine.services.memory_service import MemoryService


class LLMClient:
    """
    Wrapper around LLM providers (OpenAI, DeepSeek, or local models).

    Handles:
    - Sending structured prompts to the model
    - Receiving full or streaming responses
    - Persisting conversation messages
    """

    def __init__(self):
        """
        Initialize the LLM client with API credentials and base URL.
        """
        self.client = OpenAI(
            api_key=settings.LLM_API_KEY,
            base_url=settings.LLM_BASE_URL,
        )

    def complete(self, messages: list[dict]) -> str:
        """
        Generate a full response from the LLM for the given messages.

        Returns:
            The assistant's complete text reply.
        """
        response = self.client.chat.completions.create(
            model=settings.LLM_MODEL,
            messages=messages,
        )
        return response.choices[0].message.content

    def stream(self, messages: list[dict], session_id: UUID, user, user_message):
        """
        Stream the LLM's response token-by-token.

        - Yields each piece of text as it arrives
        - Collects the full response and saves both user and assistant messages
          to the session at the end
        """
        session_service = ChatSessionService(session_id, user)
        assistant_buffer = []

        response = self.client.chat.completions.create(
            model=settings.LLM_MODEL,
            messages=messages,
            stream=True,
        )

        for chunk in response:
            delta_content = chunk.choices[0].delta.content
            if delta_content:
                assistant_buffer.append(delta_content)
                yield delta_content

        # Persist the conversation after streaming completes
        full_assistant_text = "".join(assistant_buffer)
        session_service.add_messages(user_message, full_assistant_text)
