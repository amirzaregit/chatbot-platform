'use client'

import { ChatMessages } from './ChatMessages'
import { ChatInput } from './ChatInput'
import { useChat } from '@/hooks/useChat'

export function ChatContainer() {
  const { messages, sendMessage, isLoading } = useChat()

  return (
    <div className="flex h-screen flex-col">
      <ChatMessages messages={messages}/>
      <ChatInput onSend={sendMessage} disabled={isLoading} />
    </div>
  )
}
