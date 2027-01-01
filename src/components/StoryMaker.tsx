"use client";

import { useState } from "react";

type Story = {
  crisis?: boolean;
  error?: string;
  title?: string;
  panels?: { scene: string; dialogue: string }[];
};

export default function StoryMaker() {
  const [line, setLine] = useState("");
  const [story, setStory] = useState<Story | null>(null);
  const [busy, setBusy] = useState(false);

  async function create() {
    setBusy(true);
    setStory(null);
    const res = await fetch("/api/story", { method: "POST", body: JSON.stringify({ line }) });
    setStory(await res.json());
    setBusy(false);
  }

  return (
    <section className="w-full max-w-xl flex flex-col gap-3">
      <input value={line} onChange={(e) => setLine(e.target.value)} maxLength={200}
        placeholder="Rainy evening at a tea stall" className="border rounded p-2" />
      <button onClick={create} disabled={busy || !line.trim()}
        className="rounded bg-stone-800 text-white p-2 disabled:opacity-50">
        {busy ? "Writing..." : "Make my story"}
      </button>

      {story?.crisis && (
        <p role="alert">It sounds like things may be very hard right now. You can call Tele-MANAS on 14416, or 112 if you are in immediate danger. Please also reach out to someone you trust.</p>
      )}
      {story?.error && <p role="alert">{story.error}</p>}
      {story?.title && <h2 className="text-xl font-semibold">{story.title}</h2>}
      {story?.panels?.map((p, i) => (
        <div key={i} className="border rounded p-3">
          <p>{p.scene}</p>
          <p className="italic">{p.dialogue}</p>
        </div>
      ))}

      <p className="text-sm">A creative space, not a substitute for professional care. Your line is sent to OpenAI to write the story.</p>
    </section>
  );
}
