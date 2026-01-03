"use client"; // required if using Next.js 13 App Router

import { useState, useRef } from "react";

export default function Home() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const answerRef = useRef("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAnswer(""); // clear previous answer
    answerRef.current = "";
    setLoading(true);

    try {
      const response = await fetch("http://localhost:8000/api/stream/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ question }),
      });

      if (!response.body) throw new Error("No response body");

      const reader = response.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        // append chunk to the current answer
        answerRef.current += chunk;
        setAnswer(answerRef.current);
      }
    } catch (err) {
      console.error(err);
      setAnswer("Error fetching response.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 600, margin: "50px auto", fontFamily: "sans-serif" }}>
      <h1>AI Chatbot</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask something..."
          style={{ width: "80%", padding: "10px" }}
        />
        <button type="submit" disabled={loading} style={{ padding: "10px" }}>
          {loading ? "Typing..." : "Send"}
        </button>
      </form>

      <div
        style={{
          marginTop: 20,
          padding: 10,
          border: "1px solid #ccc",
          minHeight: 100,
          whiteSpace: "pre-wrap",
        }}
      >
        {answer}
      </div>
    </div>
  );
}
