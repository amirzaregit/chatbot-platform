from openai import OpenAI
from django.conf import settings
from uuid import UUID
from engine.services.memory_service import MemoryService
from engine.prompts.educational import build_prompt
from chat.services import ChatSessionService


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
                
    def stream(self, messages: list[dict], session_id: UUID, user, user_message):
        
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
                yield chunk.choices[0].delta.content
            
        full_assistant_text = "".join(assistant_buffer)
        session_service.add_messages(user_message, full_assistant_text)
        
        
    
    
