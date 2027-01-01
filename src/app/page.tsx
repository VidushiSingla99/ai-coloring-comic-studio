"use client";

import { useState } from "react";

import StoryMaker from "@/components/StoryMaker";

const colors = ["#f4a6a6", "#f7d08a", "#a8d5ba", "#a9c6ea", "#cdb4db", "#b08968"];

export default function Home() {
  const [color, setColor] = useState(colors[0]);
  const [fills, setFills] = useState<Record<string, string>>({});

  const shape = (id: string) => ({
    fill: fills[id] ?? "#ffffff",
    stroke: "#333333",
    strokeWidth: 3,
    onClick: () => setFills((f) => ({ ...f, [id]: color })),
  });

  return (
    <main className="min-h-screen bg-stone-50 p-4 flex flex-col items-center gap-4 text-stone-800">
      <h1 className="text-2xl font-semibold">Rainy evening at the tea stall</h1>

      <svg viewBox="0 0 400 300" className="w-full max-w-xl cursor-pointer">
        <rect width="400" height="300" {...shape("sky")} />
        <path d="M60 90 Q90 50 130 75 Q170 55 180 95 Z" {...shape("cloud")} />
        <rect y="240" width="400" height="60" {...shape("ground")} />
        <rect x="190" y="140" width="160" height="100" {...shape("stall")} />
        <polygon points="175,140 270,80 365,140" {...shape("roof")} />
        <rect x="230" y="180" width="80" height="60" {...shape("counter")} />
        <path d="M95 190 h50 v30 q-25 25 -50 0 Z" {...shape("cup")} />
      </svg>

      <div className="flex gap-3">
        {colors.map((c) => (
          <button
            key={c}
            aria-label={`Choose colour ${c}`}
            onClick={() => setColor(c)}
            className={`h-10 w-10 rounded-full ${color === c ? "ring-4 ring-stone-700" : ""}`}
            style={{ backgroundColor: c }}
          />
        ))}
      </div>

      <button onClick={() => setFills({})} className="underline">Start again</button>
    <StoryMaker />
    </main>
  );
}
