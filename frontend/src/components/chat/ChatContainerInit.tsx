'use client'

import { ChatMessages } from './ChatMessages'
import { useChat } from '@/hooks/useChat'
import { ChatInputInit } from './ChatInputInit'

interface ChatContainerInitProps {
  createSession: (initMsg: string) => Promise<void>;
}


export function ChatContainerInit({createSession}: ChatContainerInitProps) {

  const { messages, sendMessage, isLoading } = useChat([], "id")

  return (
    <div className="flex h-screen flex-col">
      <ChatMessages messages={messages}/>
      <ChatInputInit onSend={sendMessage} disabled={isLoading} createSession={createSession}/>
    </div>
  )
}
