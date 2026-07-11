'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'
import { useAuth } from '@/hooks/useAuth'

export default function SignupBox() {
  const router = useRouter()
  const { sendOtp, signup, loading } = useAuth()

  const [step, setStep] = useState<'email' | 'otp'>('email')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [otp, setOtp] = useState('')

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault()

    const result = await sendOtp(email, password)

    if (result.success) {
      toast.success(result.message)
      setStep('otp')
    } else {
      toast.error(result.message)
    }
  }

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault()

    const result = await signup(email, password, otp)

    if (result.success) {
      toast.success(result.message)
      router.replace('/')
    } else {
      toast.error(result.message)
    }
  }

  return (
    <div className="flex justify-center max-w-md w-full p-6 rounded-3xl shadow bg-gray-100">
      <form
        onSubmit={step === 'email' ? handleSendOtp : handleSignup}
        className="w-full flex flex-col space-y-4"
      >
        {step === 'email' && (
          <>
            <input
              className="rounded-3xl p-4 border border-gray-300 w-full"
              placeholder="Email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              className="rounded-3xl p-4 border border-gray-300 w-full"
              placeholder="Password"
              type="password"
              minLength={6}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              type="submit"
              disabled={loading}
              className="rounded-3xl p-4 bg-black text-white font-bold disabled:opacity-60"
            >
              {loading ? 'Sending...' : 'Next'}
            </button>
          </>
        )}

        {step === 'otp' && (
          <>
            <input
              className="rounded-3xl p-4 border border-gray-300 w-full"
              placeholder="Verification code"
              type="tel"
              minLength={4}
              required
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
            />

            <button
              type="submit"
              disabled={loading}
              className="rounded-3xl p-4 bg-black text-white font-bold disabled:opacity-60"
            >
              {loading ? 'Verifying...' : 'Verify'}
            </button>
          </>
        )}
      </form>
    </div>
  )
}
