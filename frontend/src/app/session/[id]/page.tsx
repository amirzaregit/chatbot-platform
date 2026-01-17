'use client'

import { use } from "react"
import { SessionSideBar } from "@/components/session/SessionSideBar"
import { ChatContainer } from "@/components/chat/ChatContainer"
import { useSessions } from "@/hooks/useSession"

export default function Page({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)

  const { sessions, messages, loading } = useSessions(id)

  return (
    <div className="flex h-screen">
      <SessionSideBar sessions={sessions} activeId={id} />

      <div className="flex-1">
        <ChatContainer lastMessages={messages} id={id} />
      </div>
    </div>
  )
}
