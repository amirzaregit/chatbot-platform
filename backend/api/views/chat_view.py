from rest_framework.views import APIView
from rest_framework.response import Response
from drf_sse import SSEMixin
from api.serializers.chat_serializer import ChatRequestSerializer
from engine.services.chat_service import ChatService
from django.http import StreamingHttpResponse
from rest_framework.permissions import IsAuthenticated
from uuid import UUID

chat_service = ChatService()

class ChatView(APIView):
    """
    Chat endpoint supporting:
    - POST /chat/ → full answer (optional)
    - POST /chat-stream/ → streaming token-by-token
    """

    permission_classes = [IsAuthenticated]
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
    
    permission_classes = [IsAuthenticated]
    def post(self, request, session_id: UUID):
        serializer = ChatRequestSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        question = serializer.validated_data["question"]

        response = StreamingHttpResponse(chat_service.stream(question, user=request.user, session_id=session_id), content_type="text/plain")
        return response
