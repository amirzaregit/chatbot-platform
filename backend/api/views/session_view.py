from rest_framework.views import APIView
from chat.services import ChatSessionService
from api.responses import api_response
from api.serializers.session_serializer import *
from rest_framework.permissions import IsAuthenticated

class SessionListCreateView(APIView):
    permission_classes = [IsAuthenticated]
    
    def get(self, request):
        sessions  = ChatSessionService.all_sessions(request.user)
        serializer = ChatSessionSerializer(sessions, many=True)
        return api_response(data=serializer.data, success=True, message="All sessions for the current user")
    
    def post(self, request):
        ChatSessionSerializer(data={"title": request.data["title"]}).is_valid()
        current_session = ChatSessionService.create_session(user=request.user, title=request.data["title"])
        serializer = ChatSessionSerializer(current_session)
        return api_response(data=serializer.data, success=True, message="Session Created")
    
class SessionRetrieveUpdateDestroyView(APIView):
    permission_classes = [IsAuthenticated]
    
    def get(self, request, session_id: int):
        sessoion_service = ChatSessionService(session_id, user=request.user)
        current_session = sessoion_service.get_session()
        serializer = ChatSessionDetailSerializer(current_session)
        return api_response(data=serializer.data, success=True, message="Session retrieved")
    
    def delete(self, request, session_id: int):
        sessoion_service = ChatSessionService(session_id, user=request.user)
        sessoion_service.delete_session()
        return api_response(success=True, message="Session deleted")