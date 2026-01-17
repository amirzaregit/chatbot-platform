'use client'

import Link from "next/link"
import { useRouter } from "next/navigation"
import toast from "react-hot-toast"
import { useState } from "react"
import { useAuth } from "@/hooks/useAuth"

export default function LoginBox() {
  const router = useRouter()
  const { login, loading } = useAuth()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const result = await login(email, password)

    if (result.success) {
      toast.success(result.message)
      router.replace("/")
    } else {
      toast.error(result.message)
    }
  }

  return (
    <div className="flex justify-center max-w-md w-full p-6 rounded-3xl shadow bg-gray-100">
      <form onSubmit={handleSubmit} className="w-full flex flex-col space-y-4 relative">
        <div className="w-full">
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="rounded-3xl p-4 border border-gray-300 focus:outline-none w-full"
            placeholder="Email"
            type="email"
            required
          />
        </div>

        <div className="w-full">
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="rounded-3xl p-4 border border-gray-300 focus:outline-none placeholder:text-sm w-full"
            placeholder="Password"
            type="password"
            minLength={6}
            required
          />
        </div>

        <button
          type="submit"
          className="rounded-3xl p-4 bg-black text-white font-bold disabled:opacity-60"
          disabled={loading}
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <Link
          href="/signup"
          className="rounded-3xl p-4 border border-gray-300 bg-white font-bold text-center"
        >
          Signup
        </Link>
      </form>
    </div>
  )
}
