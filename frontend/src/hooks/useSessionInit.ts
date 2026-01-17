'use client'

import { useState, useEffect, useCallback } from "react"
import { ChatMessage } from "@/types/chat"
import { ChatSession } from "@/types/session"
import { apiFetch } from "@/lib/api"
import { toast } from "react-hot-toast"
import { useRouter } from "next/navigation"
import { ApiFetchError } from "@/types/api"

const API_URL = process.env.NEXT_PUBLIC_API_URL

export function useSessionInit(sessionId?: string) {
  const [sessions, setSessions] = useState<ChatSession[]>([])
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  // fetch all sessions
  const fetchSessions = useCallback(async () => {
    try {
      const res = await apiFetch(`${API_URL}/api/sessions/`, "GET", true)
      setSessions(res.data || [])
    } catch (err: any) {
      toast.error(err.message || "Failed to fetch sessions")
    }
  }, [])

  const createSession = useCallback(async (initMsg: string) => {
    try {
      const res = await apiFetch(`${API_URL}/api/sessions/`,
        "POST",
        true,
        {title: initMsg.slice(0, 30)}
      )
      setSessions(oldSessions => [res.data || [], ... oldSessions])

      if (typeof window === 'undefined') return; // Server-side guard
      try {
        const serializedValue = JSON.stringify({msg: initMsg});
        localStorage.setItem("initMsg", serializedValue);
      } catch (error) {
        // error handling ... 
      }

      router.replace(`/session/${res.data.id}`)
    } catch (err: any) {
      toast.error(err.message || "Failed to create sessions")
    }
  }, [])

  // fetch messages for a specific session
  const fetchMessages = useCallback(async (id: string) => {
    if (!id) return
    setLoading(true)
    try {
      const res = await apiFetch(`${API_URL}/api/sessions/${id}/`, "GET", true)
      const msgs = Array.isArray(res.data?.messages) ? res.data.messages : []
      const mapped: ChatMessage[] = msgs.map((m: any) => ({
        id: m.id,
        role: m.role,
        content: m.text,
        createdAt: m.created_at,
        isStreaming: false,
      }))
      setMessages(mapped)
    } catch (err) {
        setMessages([])
        toast.error("Error")
      }
       finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchSessions()
  }, [fetchSessions])

  useEffect(() => {
    if (sessionId) fetchMessages(sessionId)
  }, [sessionId, fetchMessages])

  return {
    sessions,
    messages,
    loading,
    fetchSessions,
    createSession,
    fetchMessages,
  }
}
