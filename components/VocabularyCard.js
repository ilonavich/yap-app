"use client";

import { useState, useEffect } from "react";
import SpeakButton from "./SpeakButton";

const accents = [
  "from-orange-400 to-rose-500",
  "from-teal-400 to-cyan-500",
  "from-violet-400 to-purple-500",
  "from-amber-400 to-orange-500",
  "from-emerald-400 to-teal-500",
  "from-sky-400 to-indigo-500",
];

function stripArticle(word) {
  return word.replace(/^(der|die|das)\s+/i, "").trim();
}

export default function VocabularyCard({
  english_word,
  german_word,
  german_sentence,
  english_sentence,
  theme_pack,
  cardNumber,
  accentIndex = 0,
  onDelete,
  isCustom = false,
  variant = "default",
  isLearnt = false,
}) {
  const [flipped, setFlipped] = useState(false);
  const accent = accents[accentIndex % accents.length];
  const wordToSpeak = stripArticle(german_word);
  const isStack = variant === "stack";

  useEffect(() => {
    setFlipped(false);
  }, [english_word, german_word]);

  const heightClass = isStack
    ? "h-[min(400px,72dvh)] min-h-[300px] sm:min-h-[360px] sm:h-[380px] md:h-[400px]"
    : "h-72 sm:h-80";
  const widthClass = isStack ? "w-full max-w-md" : "w-full max-w-[260px] sm:max-w-[280px]";

  return (
    <div className={`relative ${widthClass}`}>
      {isCustom && onDelete && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
          className="absolute -right-2 -top-2 z-20 flex h-7 w-7 items-center justify-center rounded-full bg-zinc-900 text-xs text-white shadow-md transition hover:bg-red-600 dark:bg-zinc-700 dark:hover:bg-red-600"
          aria-label="Delete card"
        >
          ✕
        </button>
      )}

      {isLearnt && (
        <div className="absolute -left-2 -top-2 z-20 flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500 text-white shadow-md">
          <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
            <path d="M20 6 9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      )}

      <div
        className={`${heightClass} w-full cursor-pointer perspective-[1200px] rounded-3xl shadow-2xl shadow-zinc-900/10 ring-1 ring-zinc-200/80 dark:shadow-black/30 dark:ring-zinc-700/80`}
        onClick={() => setFlipped(!flipped)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setFlipped(!flipped);
          }
        }}
        role="button"
        tabIndex={0}
        aria-label={`Flip card for ${english_word}`}
      >
        <div
          className={`relative h-full w-full transition-transform duration-500 ease-out [transform-style:preserve-3d] ${
            flipped ? "[transform:rotateY(180deg)]" : ""
          }`}
        >
          {/* Front — English */}
          <div
            className={`absolute inset-0 flex flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br ${accent} p-5 sm:p-7 text-white [backface-visibility:hidden]`}
          >
            <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/10" />
            <div className="pointer-events-none absolute -bottom-4 -left-4 h-24 w-24 rounded-full bg-black/10" />

            <div className="relative flex items-start justify-between gap-2">
              {theme_pack && (
                <span className="rounded-full bg-white/20 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider backdrop-blur-sm">
                  {theme_pack}
                </span>
              )}
              {cardNumber && (
                <span className="rounded-full bg-black/20 px-2.5 py-0.5 text-xs font-medium backdrop-blur-sm">
                  {cardNumber}
                </span>
              )}
            </div>

            <div className="relative flex flex-1 flex-col items-center justify-center px-2 text-center">
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] opacity-70">
                English
              </span>
              <span className={`mt-3 font-bold leading-tight ${isStack ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl"}`}>
                {english_word}
              </span>
            </div>

            <div className="relative flex items-center justify-center gap-2 text-xs opacity-80">
              <span className="rounded-full bg-white/15 px-3 py-1 backdrop-blur-sm">
                Tap to flip
              </span>
              <span>→</span>
            </div>
          </div>

          {/* Back — German */}
          <div className="absolute inset-0 flex flex-col overflow-hidden rounded-3xl bg-white [backface-visibility:hidden] [transform:rotateY(180deg)] dark:bg-zinc-900">
            <div className="bg-gradient-to-r from-zinc-50 to-zinc-100 px-5 py-4 text-center sm:px-7 sm:py-5 dark:from-zinc-800 dark:to-zinc-900">
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-400">
                German translation
              </span>

              <div className="mt-2 flex items-center justify-center gap-2">
                <p className={`font-bold text-zinc-900 dark:text-zinc-50 ${isStack ? "text-xl sm:text-2xl" : "text-lg sm:text-xl"}`}>
                  {german_word}
                </p>
                <SpeakButton
                  text={wordToSpeak}
                  label={`Pronounce ${wordToSpeak}`}
                  size="sm"
                />
              </div>

              <div className="mt-2 flex items-center justify-center gap-1.5">
                <SpeakButton
                  text={wordToSpeak}
                  label="Slow pronunciation"
                  size="sm"
                  slow
                  className="!h-6 !w-6 opacity-70"
                />
                <span className="text-[10px] font-medium uppercase tracking-wider text-zinc-400">
                  Slow
                </span>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-center gap-3 px-5 py-3 sm:gap-4 sm:px-7 sm:py-4">
              <div className="rounded-xl bg-orange-50 px-4 py-4 dark:bg-orange-950/30">
                <p className="text-xs font-semibold uppercase tracking-wider text-orange-600 dark:text-orange-400">
                  Example in English
                </p>
                <p className="mt-2 text-sm leading-relaxed text-zinc-800 dark:text-zinc-100">
                  &ldquo;{english_sentence}&rdquo;
                </p>
              </div>
              {german_sentence && (
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                      In German
                    </p>
                    <SpeakButton
                      text={german_sentence}
                      label="Listen to German sentence"
                      size="sm"
                    />
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {german_sentence}
                  </p>
                </div>
              )}
            </div>

            <div className="border-t border-zinc-100 py-3 text-center text-xs text-zinc-400 dark:border-zinc-800">
              Tap to flip back
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
