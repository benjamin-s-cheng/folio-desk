"use client";

import { useState } from "react";

export default function Page() {
  const [question, setQuestion] = useState("when was the basil potted");
  const [reply, setReply] = useState("");

  async function ask(event: React.FormEvent) {
    event.preventDefault();
    const response = await fetch("/api/ask", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question }),
    });
    const payload = await response.json();
    setReply(payload.answer);
  }

  return (
    <main>
      <h1>folio desk</h1>
      <p>Questions over the shop notes. The answer is a sentence I already wrote down.</p>
      <form onSubmit={ask}>
        <input
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          style={{ width: "100%", padding: "0.5rem" }}
        />
        <button type="submit" style={{ marginTop: "0.75rem" }}>
          Ask
        </button>
      </form>
      {reply ? <p>{reply}</p> : null}
    </main>
  );
}
