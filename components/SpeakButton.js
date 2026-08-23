"use client";

import { useState, useEffect } from "react";
import { speakGerman, stopSpeaking, isSpeechSupported } from "../lib/speech";

export default function SpeakButton({
  text,
  label,
  size = "md",
  slow = false,
  className = "",
}) {
  const [speaking, setSpeaking] = useState(false);
  const [supported, setSupported] = useState(false);

  useEffect(() => {
    setSupported(isSpeechSupported());

    if (isSpeechSupported()) {
      window.speechSynthesis.getVoices();
    }
  }, []);

  function handleClick(e) {
    e.stopPropagation();
    e.preventDefault();

    if (speaking) {
      stopSpeaking();
      setSpeaking(false);
      return;
    }

    const started = speakGerman(text, {
      rate: slow ? 0.65 : 0.85,
      onStart: () => setSpeaking(true),
      onEnd: () => setSpeaking(false),
      onError: () => setSpeaking(false),
    });

    if (!started) setSpeaking(false);
  }

  if (!supported) return null;

  const sizes = {
    sm: "h-7 w-7",
    md: "h-9 w-9",
    lg: "h-11 w-11",
  };

  const iconSizes = {
    sm: "h-3.5 w-3.5",
    md: "h-4 w-4",
    lg: "h-5 w-5",
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={label || `Listen to pronunciation: ${text}`}
      title={speaking ? "Stop" : label || "Listen"}
      className={`inline-flex shrink-0 items-center justify-center rounded-full transition ${
        speaking
          ? "bg-orange-500 text-white shadow-md shadow-orange-500/30"
          : "bg-zinc-100 text-zinc-600 hover:bg-orange-100 hover:text-orange-600 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-orange-950 dark:hover:text-orange-400"
      } ${sizes[size]} ${className}`}
    >
      {speaking ? (
        <span className={`flex items-end gap-0.5 ${iconSizes[size]}`}>
          <span className="h-full w-0.5 animate-pulse rounded-full bg-current" />
          <span className="h-2/3 w-0.5 animate-pulse rounded-full bg-current [animation-delay:150ms]" />
          <span className="h-full w-0.5 animate-pulse rounded-full bg-current [animation-delay:300ms]" />
        </span>
      ) : (
        <svg
          className={iconSizes[size]}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
          <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
          <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
        </svg>
      )}
    </button>
  );
}
