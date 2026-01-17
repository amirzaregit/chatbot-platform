import { apiFetch } from "@/lib/api"
import { ApiFetchError } from "@/types/api"
import { ChatMessage } from "@/types/chat"
import { ChatSession } from "@/types/session"
import { redirect } from "next/navigation"

const API_URL = process.env.NEXT_PUBLIC_API_URL

export async function getSessionMessages(id: string): Promise<ChatMessage[]> {
  'use server';

  try {
    const response = await apiFetch(`${API_URL}/api/sessions/${id}/`, "GET", true);

    const messages = Array.isArray(response.data?.messages)
      ? response.data.messages
      : [];

    return messages.map((msg: any): ChatMessage => ({
      id: msg.id,
      role: msg.role,
      content: msg.text,
      createdAt: msg.created_at,
      isStreaming: false,
    }));
  } catch (err) {
    if (err instanceof ApiFetchError && err.message === "Session expired") {
      redirect("/login");
    }
    throw err; // rethrow other errors
  }
}

export async function getSessions(): Promise<ChatSession[]> {
  'use server';
    const res = await apiFetch(`${API_URL}/api/sessions/`, "GET", true);
    return Array.isArray(res.data) ? res.data : [];
}