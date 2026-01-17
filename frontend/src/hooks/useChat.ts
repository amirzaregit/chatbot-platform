'use client'

import { useState, useRef, useEffect } from 'react'
import { ChatMessage } from '@/types/chat'
import { useRouter } from 'next/navigation'

export function useChat(lastMessages: ChatMessage[], id: string) {
  const API_URL = process.env.NEXT_PUBLIC_API_URL
  const [messages, setMessages] = useState<ChatMessage[]>(lastMessages)
  const [isLoading, setIsLoading] = useState(false)
  const abortControllerRef = useRef<AbortController | null>(null)
  const initializedRef = useRef(false) 
  const router = useRouter()


  const sendMessage = async (text: string) => {
    if (!text.trim()) return

    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: 'user',
      content: text,
      createdAt: Date.now(),
    }

    const assistantMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: 'assistant',
      content: '',
      createdAt: Date.now(),
      isStreaming: true,
    }

    setMessages(prev => [...prev, userMessage, assistantMessage])
    setIsLoading(true)

    abortControllerRef.current?.abort()
    const controller = new AbortController()
    abortControllerRef.current = controller

    try {
      const buffer: string[] = []

      const res = await fetch(`/api/chat/stream/${id}/`, {
        method: "POST",
        body: JSON.stringify({ question: text }),
        signal: controller.signal,
      });
      
      if (res.status == 401) {
        router.replace('/login')
      }

      if (!res.body) throw new Error('No response body')

      const reader = res.body.getReader()
      const decoder = new TextDecoder()

      while (true) {
        const { value, done } = await reader.read()
        if (done) break
        buffer.push(decoder.decode(value, { stream: true }))

        if (buffer.join('').length > 20) {
          const chunk = buffer.join('')
          setMessages(prev =>
            prev.map(msg =>
              msg.id === assistantMessage.id
                ? { ...msg, content: msg.content + chunk }
                : msg
            )
          )
          buffer.length = 0
        }
      }

      if (buffer.length > 0) {
        setMessages(prev =>
          prev.map(msg =>
            msg.id === assistantMessage.id
              ? { ...msg, content: msg.content + buffer.join('') }
              : msg
          )
        )
      }

      setMessages(prev =>
        prev.map(msg =>
          msg.id === assistantMessage.id
            ? { ...msg, isStreaming: false }
            : msg
        )
      )

    } catch (err: any) {
      assistantMessage.isError = true
      if (err.name === 'AbortError') {
        setMessages(prev =>
          prev.map(msg =>
            msg.id === assistantMessage.id
              ? { ...msg, content: '(Cancelled)', isStreaming: false }
              : msg
          )
        )
      } else {
        setMessages(prev =>
          prev.map(msg =>
            msg.id === assistantMessage.id
              ? { ...msg, content: 'Error generating response.', isStreaming: false }
              : msg
          )
        )
      }
    } finally {
      setIsLoading(false)
      abortControllerRef.current = null
    }
  }

  const cancelStreaming = () => {
    abortControllerRef.current?.abort()
  }

  const syncedRef = useRef(false)

  useEffect(() => {
    syncedRef.current = false
  }, [id])
  
  useEffect(() => {
    if (syncedRef.current) return
    if (lastMessages.length === 0) return
  
    setMessages(lastMessages)
    syncedRef.current = true
  }, [lastMessages, id])
  
  
  useEffect(() => {
    if (initializedRef.current) return
    initializedRef.current = true
  
    if (lastMessages.length > 0) return
  
    const raw = localStorage.getItem("initMsg")
    if (!raw) return
  
    const parsed = JSON.parse(raw)
  
    // just send it
    sendMessage(parsed.msg)
  
    localStorage.removeItem("initMsg")
  }, [id])
  
  

  return {
    messages,
    sendMessage,
    isLoading,
    cancelStreaming,
  }
}
