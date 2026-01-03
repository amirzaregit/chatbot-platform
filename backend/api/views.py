from rest_framework.views import APIView
from rest_framework.response import Response
from drf_sse import SSEMixin
from .serializers import ChatRequestSerializer
from engine.services.chat_service import ChatService
from django.http import StreamingHttpResponse 

chat_service = ChatService()


class ChatView(SSEMixin, APIView):
    """
    Chat endpoint supporting:
    - POST /chat/ → full answer (optional)
    - POST /chat-stream/ → streaming token-by-token
    """

    def post(self, request):
        """
        Non-streaming fallback (optional)
        """
        serializer = ChatRequestSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        answer = chat_service.ask(serializer.validated_data["question"])
        return Response({"answer": answer})


class ChatStreamView(SSEMixin, APIView):
    """
    Streaming chat endpoint
    """

    def post(self, request):
        serializer = ChatRequestSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        question = serializer.validated_data["question"]

        response = StreamingHttpResponse(chat_service.stream(question), content_type="text/plain")
        return response
