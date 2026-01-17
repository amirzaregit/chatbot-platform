"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"

export default function GlobalError({ error }: { error: any }) {
  const router = useRouter()

  useEffect(() => {
    if (error?.code === "session_expired" || error?.status === 401) {
      router.replace("/login")
    }
  }, [error, router])

  return (
    <div className="flex h-screen items-center justify-center">
      <p>Redirecting to login…</p>
    </div>
  )
}
