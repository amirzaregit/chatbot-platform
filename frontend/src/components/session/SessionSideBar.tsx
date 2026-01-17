"use client"
import { useState } from "react"
import Link from "next/link"
import { LuArrowLeft, LuCirclePlus } from "react-icons/lu"
import { useRouter } from "next/navigation"

type Session = {
  id: string
  title?: string
}

export function SessionSideBar({ sessions, activeId }: { sessions: Session[]; activeId?: string }) {
  const [open, setOpen] = useState(true)
  const router = useRouter()

  const newChat = () => {
    router.push("/")
  }

  return (
    <div className={`flex flex-col h-screen transition-all duration-300 ${open ? "w-64 p-4" : "w-16 p-4"} bg-gray-100 text-black shadow-md space-y-4`}>
      
      {/* Header with toggle */}
      <div className="flex items-center justify-between border-b border-white/10">
        {open && <span className="font-bold text-lg">Chats</span>}
        <div className="space-x-2 flex">
          {open && (
            <button
              onClick={() => newChat()}
              className="p-1 rounded-full  text-sm duration-100 text-black"
            >
              <LuCirclePlus size={20} />
            </button>
          )}
          <button
            onClick={() => setOpen(!open)}
            className="p-1 rounded-full"
          >
            {open ? <LuArrowLeft size={20} /> : <LuArrowLeft size={20} className="rotate-180"/>}
          </button>
        </div>
      </div>

      {!open && (
        <button
          onClick={() => newChat()}
          className="p-1 rounded-full  text-sm duration-100 text-black"
        >
          <LuCirclePlus size={20} />
        </button>
      )}

      {/* Session list */}
      <div className="flex-1 overflow-y-auto">
        {open && 
        <>
          {sessions.map((s) => (
            <Link
              key={s.id}
              href={`/session/${s.id}`}
              className={`block px-4 py-3 truncate rounded-3xl ${
                s.id === activeId ? "bg-gray-200" : ""
              }`}
            >
              {open ? s.title || "New chat" : ""}
            </Link>
          ))}
        </>
        }
      </div>
    </div>
  )
}
