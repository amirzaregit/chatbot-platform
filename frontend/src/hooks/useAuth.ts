'use client'

import { useState } from 'react'
import { apiFetch } from '@/lib/api'
import { ApiFetchError } from '@/types/api'
import { addAutCookie } from '@/actions/auth'

const API_URL = process.env.NEXT_PUBLIC_API_URL

export type AuthState = {
  success: boolean
  message?: string
}

export function useAuth() {
  const [loading, setLoading] = useState(false)
  const [state, setState] = useState<AuthState>({ success: false, message: '' })

  const login = async (email: string, password: string) => {
    setLoading(true)
    try {
      if (!email || !password) {
        const msg = 'Email and password are required'
        setState({ success: false, message: msg })
        return { success: false, message: msg }
      }

      const response = await apiFetch(`${API_URL}/api/token/`, 'POST', false, { email, password })

      if (response.status == 401) {
        const msg = 'email or password is wrong'
        setState({ success: false, message: msg })
        return { success: false, message: msg }
      }

      addAutCookie(response?.refresh, response?.access)

      setState({ success: true, message: 'Login was successful' })
      return { success: true, message: 'Login was successful', data: response }
    } catch (err) {
      const msg = err instanceof ApiFetchError ? err.message : 'Unexpected error during login'
      setState({ success: false, message: msg })
      return { success: false, message: msg }
    } finally {
      setLoading(false)
    }
  }

  const sendOtp = async (email: string, password: string) => {
    setLoading(true)
    try {
      const response = await apiFetch(`${API_URL}/api/signup/otp/`, 'POST', false, { email, password })
      if (response.status == 400){
        const msg = 'email is already exists or not valid'
        setState({ success: false, message: msg })
        return { success: false, message: msg }
      }
      setState({ success: true, message: 'OTP sent to your email' })
      return { success: true, message: 'OTP sent to your email' }
    } catch (err) {
      const msg = err instanceof ApiFetchError ? err.message : 'Unexpected error'
      setState({ success: false, message: msg })
      return { success: false, message: msg }
    } finally {
      setLoading(false)
    }
  }

  const signup = async (email: string, password: string, otp: string) => {
    setLoading(true)
    try {
      const response = await apiFetch(`${API_URL}/api/signup/`, 'POST', false, {
        email,
        password,
        code: otp,
      })

      if (!response.data?.access || !response.data?.refresh) {
        const msg = 'code is wrong'
        setState({ success: false, message: msg })
        return { success: false, message: msg }
      }

      setState({ success: true, message: 'Account created' })
      addAutCookie(response.data?.refresh, response.data?.access)
      return { success: true, message: 'Account created', data: response.data }
    } catch (err) {
      const msg = err instanceof ApiFetchError ? err.message : 'Unexpected error'
      setState({ success: false, message: msg })
      return { success: false, message: msg }
    } finally {
      setLoading(false)
    }
  }

  return { state, loading, login, sendOtp, signup }
}
