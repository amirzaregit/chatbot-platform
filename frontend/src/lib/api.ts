'use server'

import { ApiFetchError } from "@/types/api"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"

const API_URL = process.env.NEXT_PUBLIC_API_URL

async function refreshAccessToken(refreshToken: string) {
  const res = await fetch(`${API_URL}/api/token/refresh/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refresh: refreshToken }),
  })

  if (!res.ok) return null
  return res.json()
}

export async function apiFetch(
  url: string,
  method: string = "GET",
  sendAuthToken: boolean,
  body?: any,
  headers?: Record<string, string>,
) {
  const cookieStore = await cookies()

  const makeRequest = async (accessToken?: string) => {
    return fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
        ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
        ...headers,
      },
      body: body && method !== "GET" ? JSON.stringify(body) : undefined,
      credentials: "include",
    })
  }

  let accessToken = cookieStore.get("usta")?.value
  const refreshToken = cookieStore.get("ustr")?.value

  // 🔹 No auth required
  if (!sendAuthToken) {
    const res = await makeRequest()
    const data = await safeJson(res)

    if (!res.ok) {
      throw new ApiFetchError(data?.message || "Request failed", res.status, data?.code, data)
    }
    return data
  }

  //  First attempt with access token
  let res = await makeRequest(accessToken)
  let data = await safeJson(res)

  //  Access expired → try refresh
  if (res.status === 401) {
    if(!refreshToken){
        redirect("/login")
    }
    const refreshed = await refreshAccessToken(refreshToken)

    if (!refreshed?.access) {
      cookieStore.delete("usta")
      cookieStore.delete("ustr")
      

      redirect("/login")
    }

    // Save new access token
    const accessExpires = new Date()
    accessExpires.setMinutes(accessExpires.getMinutes() + 30)

    cookieStore.set("usta", refreshed.access, {
      httpOnly: true,
      secure: true,
      sameSite: "lax",
      path: "/",
      expires: accessExpires,
    })

    //  Retry original request with new token
    res = await makeRequest(refreshed.access)
    data = await safeJson(res)
  }

  if (!res.ok) {
    throw new ApiFetchError(data?.message || "Request failed", res.status, data?.code, data)
  }

  return data
}

async function safeJson(res: Response) {
  try {
    return await res.json()
  } catch {
    return null
  }
}
