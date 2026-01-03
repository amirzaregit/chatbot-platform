'use client'

import { useState } from 'react'
import { ChatMessage } from '@/types/chat'
import ReactMarkdown from 'react-markdown'
import { LuCopy, LuCopyCheck } from 'react-icons/lu'

interface MessageBubbleProps {
  message: ChatMessage
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === 'user'
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    if (!message.content) return
    navigator.clipboard.writeText(message.content)
    setCopied(true)

    // Reset copied state after 1.5s
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <div className={`flex w-full ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} max-w-[75%]`}>
        <div
          dir="auto"
          style={{ whiteSpace: 'pre-wrap' }}
          className={`rounded-3xl p-4 break-words ${
            isUser
              ? 'bg-gray-100 text-black text-sm'
              : `text-md ${message.isError ? 'bg-red-400 text-white' : 'text-gray-900'}`
          }`}
        >
          {message.content ? (
            <ReactMarkdown>{message.content}</ReactMarkdown>
          ) : (
            <span className="opacity-50">Typing…</span>
          )}
        </div>

        {/* Copy button only for assistant messages */}
        <div className="px-4 py-2">
          {!isUser && !message.isStreaming && !message.isError &&(
            <button
              onClick={handleCopy}
              className="mt-1 text-xs text-gray-500 hover:text-gray-700"
            >
              {copied ? 
                <LuCopyCheck size={17}/>
              : <LuCopy size={17}/>}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
