"use client";

import { useState } from "react";

export default function FlipCard({ word, definition, example, accent = "coral" }) {
  const [flipped, setFlipped] = useState(false);

  const accents = {
    coral: "from-orange-400 to-rose-500",
    teal: "from-teal-400 to-cyan-500",
    violet: "from-violet-400 to-purple-500",
  };

  return (
    <button
      type="button"
      onClick={() => setFlipped(!flipped)}
      className="group h-48 w-full max-w-[200px] cursor-pointer perspective-[1000px] focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2 rounded-2xl"
      aria-label={`Flip card for ${word}`}
    >
      <div
        className={`relative h-full w-full transition-transform duration-500 [transform-style:preserve-3d] ${
          flipped ? "[transform:rotateY(180deg)]" : ""
        }`}
      >
        <div
          className={`absolute inset-0 flex flex-col items-center justify-center rounded-2xl bg-gradient-to-br ${accents[accent]} p-6 text-white shadow-lg [backface-visibility:hidden]`}
        >
          <span className="text-xs font-medium uppercase tracking-widest opacity-80">
            Tap to reveal
          </span>
          <span className="mt-2 text-2xl font-bold">{word}</span>
        </div>

        <div className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl bg-white p-5 text-left shadow-lg ring-1 ring-zinc-200 [backface-visibility:hidden] [transform:rotateY(180deg)] dark:bg-zinc-900 dark:ring-zinc-700">
          <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
            {definition}
          </p>
          {example && (
            <p className="mt-2 text-xs italic text-zinc-500 dark:text-zinc-400">
              &ldquo;{example}&rdquo;
            </p>
          )}
        </div>
      </div>
    </button>
  );
}
