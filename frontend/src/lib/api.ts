import { ApiFetchError } from "@/types/api";

export async function apiFetch(
  url: string,
  method: string = "GET",
  body?: any,
  headers?: Record<string, string>,
  authToken?: string
) {
  const response = await fetch(url, {
      method,
      headers: {
          "Content-Type": "application/json",
          ...headers,
          ...(authToken ? { Authorization: `Bearer ${authToken}` } : {})
      },
      body: body && method !== "GET" ? JSON.stringify(body) : undefined,
      credentials: "include",
  });

  let data: any = null;

  try {
      data = await response.json();
  } catch {
      // backend returned no JSON
  }

  if (!response.ok) {
      throw new ApiFetchError(
          data?.message || "Request failed",
          response.status,
          data?.code,
          data 
      );
  }

  return data;
}
