'use client'

import { useEffect, useRef } from 'react'
import { ChatMessage } from '@/types/chat'
import { MessageBubble } from './MessageBubble'

interface ChatMessagesProps {
  messages: ChatMessage[]
}

export function ChatMessages({ messages }: ChatMessagesProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const endRef = useRef<HTMLDivElement>(null)

  // Auto-scroll when messages change
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  return (
    <div
      ref={containerRef}
      className="flex-1 relative overflow-y-auto p-4"
    >
      {messages.length === 0 && (
        <div className="absolute inset-0 flex items-center justify-center text-2xl text-gray-800">
          Ask me, I will answer you!
        </div>
      )}

      <div className="mx-auto max-w-4xl space-y-4">
        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}
      </div>

      <div ref={endRef} />
    </div>
  )
}
