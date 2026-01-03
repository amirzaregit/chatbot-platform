export async function fetchStream(
    url: string,
    body: any,
    onMessage: (chunk: string) => void,
    signal?: AbortSignal
  ) {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal,
    });
  
    if (!res.body) throw new Error("No response body");
  
    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";
  
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
  
      buffer += decoder.decode(value, { stream: true });
  
      // flush on newlines or chunks
      // If backend flushes per token, just append buffer
      if (buffer.length) {
        onMessage(buffer);
        buffer = "";
      }
    }
  }
  