'use client'

import { ChatMessages } from './ChatMessages'
import { useChat } from '@/hooks/useChat'
import { ChatMessage } from '@/types/chat'
import { ChatInput } from './ChatInput'

export function ChatContainer({lastMessages, id} : {lastMessages: ChatMessage[], id: string}) {

  const { messages, sendMessage, isLoading } = useChat(lastMessages, id)

  return (
    <div className="flex h-screen flex-col">
      <ChatMessages messages={messages}/>
      <ChatInput onSend={sendMessage} disabled={isLoading} />
    </div>
  )
}
