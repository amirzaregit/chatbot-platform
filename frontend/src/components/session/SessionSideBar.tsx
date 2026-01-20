'use client'

import { useState } from 'react'
import Link from 'next/link'
import { LuArrowLeft, LuCirclePlus, LuMenu } from 'react-icons/lu'
import { useRouter } from 'next/navigation'

type Session = {
  id: string
  title?: string
}

export function SessionSideBar({
  sessions,
  activeId,
}: {
  sessions: Session[]
  activeId?: string
}) {
  const [open, setOpen] = useState(false)
  const router = useRouter()

  const newChat = () => {
    router.push('/')
    setOpen(false)
  }

  return (
    <>
      {/* 🔹 Floating open button (ONLY when closed) */}
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="fixed top-4 left-4 z-30 rounded-full text-black p-2"
          aria-label="Open sidebar"
        >
          <LuMenu size={20} className=''/>
        </button>
      )}

      {/* 🔹 Sidebar overlay */}
      {open && (
        <div className="fixed inset-0 z-10 flex transition-all duration-300">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setOpen(false)}
          />

          {/* Sidebar */}
          <aside className="relative h-dvh w-64 bg-gray-100 p-4 flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between pb-2">
              <span className="font-bold text-lg">Chat</span>

              <div className="flex gap-2">
                <button
                  onClick={newChat}
                  className="p-1 rounded-full"
                >
                  <LuCirclePlus size={20} />
                </button>

                <button
                  onClick={() => setOpen(false)}
                  className="p-1 rounded-full"
                >
                  <LuArrowLeft size={20} />
                </button>
              </div>
            </div>

            {/* Sessions */}
            <div className="flex-1 overflow-y-auto mt-4 space-y-1">
              {sessions.map((s) => (
                <Link
                  key={s.id}
                  href={`/session/${s.id}`}
                  onClick={() => setOpen(false)}
                  className={`block px-4 py-3 truncate rounded-3xl ${
                    s.id === activeId ? 'bg-gray-200' : ''
                  }`}
                >
                  {s.title || 'New chat'}
                </Link>
              ))}
            </div>
          </aside>
        </div>
      )}
    </>
  )
}
