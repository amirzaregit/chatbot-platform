import { cookies } from "next/headers";
import { NextResponse } from "next/server";

const DJANGO_API = process.env.NEXT_PUBLIC_API_URL;

async function refreshAccessToken(refreshToken: string) {
  const res = await fetch(`${DJANGO_API}/api/token/refresh/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refresh: refreshToken }),
  });

  if (!res.ok) return null;
  return res.json();
}

export async function POST(
  req: Request,
  { params }: { params: { id: string } }
) {
  const { id } = await params;
  const { question } = await req.json();
  const cookieStore = await cookies();

  let accessToken = cookieStore.get("usta")?.value;
  const refreshToken = cookieStore.get("ustr")?.value;

  if (!accessToken || !refreshToken) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const makeStreamRequest = async (token: string) => {
    return fetch(`${DJANGO_API}/api/stream/${id}/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "text/event-stream",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ question }),
    });
  };

  let djangoRes = await makeStreamRequest(accessToken);

  // refresh token
  if (djangoRes.status === 401 && refreshToken) {
    const refreshed = await refreshAccessToken(refreshToken);

    if (!refreshed?.access) {
      return NextResponse.json({ error: "Session expired" }, { status: 401 });
    }

    // Update cookie
    cookieStore.set("usta", refreshed.access, {
      httpOnly: true,
      secure: true,
      sameSite: "lax",
      path: "/",
    });

    // Retry stream ONCE
    djangoRes = await makeStreamRequest(refreshed.access);
  }

  if (!djangoRes.ok || !djangoRes.body) {
    return NextResponse.json({ error: "Stream failed" }, { status: djangoRes.status });
  }

  return new NextResponse(djangoRes.body, {
    status: djangoRes.status,
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      "Connection": "keep-alive",
    },
  });
}
