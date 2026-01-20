'use client'

import { useRef, useState } from 'react'
import { LuSendHorizontal } from 'react-icons/lu'

interface ChatInputProps {
  onSend: (message: string) => void
  disabled?: boolean,
  createSession: (initMsg: string) => Promise<void>;
}

export function ChatInputInit({ onSend, disabled, createSession }: ChatInputProps) {
  const [value, setValue] = useState('')
  const editorRef = useRef<HTMLDivElement>(null)

  const hasContent = value.trim().length > 0

  const clearEditor = () => {
    if (editorRef.current) {
      editorRef.current.innerText = ''
    }
    setValue('')
  }

  const handleSend = () => {
    const text = value.trim()
    if (!text || disabled) return

    createSession(text)
    clearEditor()
  }

  const handleInput = (e: React.FormEvent<HTMLDivElement>) => {
    setValue(e.currentTarget.innerText)
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const handleFocus = () => {
    setTimeout(() => {
      editorRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      })
    }, 300)
  }

  return (
    <div className="p-4">
      <div className='flex justify-center w-full'>
        <div className="rounded-3xl max-w-4xl w-full bg-gray-100 p-2 shadow-md relative">
          
          {!hasContent && (
            <div className="pointer-events-none absolute left-5 top-4 text-gray-500">
              Type your message...
            </div>
          )}

          <div
            ref={editorRef}
            contentEditable={!disabled}
            role="textbox"
            aria-multiline="true"
            dir="auto"
            onInput={handleInput}
            onKeyDown={handleKeyDown}
            onFocus={handleFocus}
            onPointerDown={handleFocus}
            className="
              min-h-11
              max-h-50
              w-full
              overflow-y-auto
              rounded-xl
              p-3
              text-base
              leading-6
              focus:outline-none
              whitespace-pre-wrap
              break-words
              relative
              z-10
            "
          />

          <div className="mt-2 flex justify-end">
            <button
              onClick={handleSend}
              disabled={disabled || !hasContent}
              className="rounded-full bg-black p-3 text-white disabled:opacity-40"
            >
              <LuSendHorizontal size={20} className="-rotate-90" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
