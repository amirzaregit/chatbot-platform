from rest_framework import serializers
from chat.models import *

class ChatSessionSerializer(serializers.ModelSerializer):
    class Meta:
        model = ChatSession
        fields = [
            "id",
            "title",
            "created_at",
        ]

class ChatMessageSerializer(serializers.ModelSerializer):
    role = serializers.SerializerMethodField()

    class Meta:
        model = ChatMessage
        fields = ["id", "role", "text", "created_at"]

    def get_role(self, obj):
        return "user" if obj.role == "u" else "assistant"

class ChatSessionDetailSerializer(serializers.ModelSerializer):
    messages = ChatMessageSerializer(
        source="chat_messages",
        many=True,
        read_only=True
    )

    class Meta:
        model = ChatSession
        fields = [
            "id",
            "title",
            "created_at",
            "messages",
        ]
