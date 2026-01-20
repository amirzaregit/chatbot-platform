from uuid import UUID

from django.http import StreamingHttpResponse
from drf_sse import SSEMixin
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from api.serializers.chat_serializer import ChatRequestSerializer
from engine.services.chat_service import ChatService


# Shared service instance to handle chat interactions
chat_service = ChatService()


class ChatView(APIView):
    """
    Standard (non-streaming) chat endpoint.

    Intended as a fallback or simple interaction mode where
    the full model response is returned in a single payload.
    """

    permission_classes = [IsAuthenticated]

    def post(self, request):
        """
        Process a chat request and return the complete answer.
        """
        serializer = ChatRequestSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        answer = chat_service.ask(
            serializer.validated_data["question"]
        )

        return Response(
            {"answer": answer}
        )


class ChatStreamView(SSEMixin, APIView):
    """
    Streaming chat endpoint using Server-Sent Events (SSE).

    Streams tokens incrementally to support real-time UI updates
    and long-running model responses.
    """

    permission_classes = [IsAuthenticated]

    def post(self, request, session_id: UUID):
        serializer = ChatRequestSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        question = serializer.validated_data["question"]

        response = StreamingHttpResponse(
            chat_service.stream(
                question,
                user=request.user,
                session_id=session_id,
            ),
            content_type="text/plain",
        )

        return response
