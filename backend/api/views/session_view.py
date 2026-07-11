from rest_framework.permissions import IsAuthenticated
from rest_framework.views import APIView

from api.responses import api_response
from api.serializers.session_serializer import *
from chat.services import ChatSessionService


class SessionListCreateView(APIView):
    """
    API endpoint for listing and creating chat sessions
    belonging to the authenticated user.
    """

    permission_classes = [IsAuthenticated]

    def get(self, request):
        """
        Return all chat sessions for the current user.
        """
        sessions = ChatSessionService.all_sessions(request.user)

        serializer = ChatSessionSerializer(
            sessions,
            many=True,
        )

        return api_response(
            data=serializer.data,
            success=True,
            message="All sessions for the current user",
        )

    def post(self, request):
        """
        Create a new chat session for the current user.
        """
        serializer = ChatSessionSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        current_session = ChatSessionService.create_session(
            user=request.user,
            title=serializer.validated_data['title'],
        )

        serializer = ChatSessionSerializer(current_session)

        return api_response(
            data=serializer.data,
            success=True,
            message="Session Created",
        )


class SessionRetrieveUpdateDestroyView(APIView):
    """
    API endpoint for retrieving or deleting a single chat session.

    Access is scoped to the authenticated user to prevent
    cross-user session access.
    """

    permission_classes = [IsAuthenticated]

    def get(self, request, session_id: int):
        sessoion_service = ChatSessionService(
            session_id,
            user=request.user,
        )

        current_session = sessoion_service.get_session()
        serializer = ChatSessionDetailSerializer(current_session)

        return api_response(
            data=serializer.data,
            success=True,
            message="Session retrieved",
        )

    def delete(self, request, session_id: int):
        sessoion_service = ChatSessionService(
            session_id,
            user=request.user,
        )

        sessoion_service.delete_session()

        return api_response(
            success=True,
            message="Session deleted",
        )
