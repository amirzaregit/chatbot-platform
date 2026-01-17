'use client'

import { SessionSideBar } from "@/components/session/SessionSideBar"
import { ChatContainerInit } from "@/components/chat/ChatContainerInit"
import { useSessionInit } from "@/hooks/useSessionInit"

export default function Page({ sessionId }: { sessionId: string }) {
  const { sessions, messages, loading, createSession } = useSessionInit(sessionId)

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <SessionSideBar sessions={sessions}/>

      {/* Chat */}
      <div className="flex-1">
        <ChatContainerInit createSession={createSession}/>
      </div>
    </div>
  )
}
