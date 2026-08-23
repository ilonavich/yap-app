"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { collocationWords, getCollocationWordById } from "../../data/collocations";
import {
  getActiveCollocationIds,
  getDueCollocationIds,
  getWordProgress,
} from "../../lib/collocation-progress";
import CollocationStudyStack from "./CollocationStudyStack";
import CollocationWordProfile from "./CollocationWordProfile";

export default function CollocationsPageClient({ initialWordId = null }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [mounted, setMounted] = useState(false);
  const [viewMode, setViewMode] = useState(initialWordId ? "word" : "browse");
  const [selectedWordId, setSelectedWordId] = useState(initialWordId);
  const [studyMode, setStudyMode] = useState(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const word = searchParams.get("word");
    const study = searchParams.get("study");
    if (word) {
      setSelectedWordId(word);
      setViewMode("word");
    }
    if (study === "due") {
      setStudyMode("due");
      setViewMode("study");
    } else if (study === "all") {
      setStudyMode("all");
      setViewMode("study");
    }
  }, [searchParams]);

  const openWord = useCallback(
    (wordId) => {
      setSelectedWordId(wordId);
      setViewMode("word");
      router.replace(`/collocations/${wordId}`, { scroll: false });
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [router]
  );

  const openStudy = useCallback(
    (mode, wordId = null) => {
      setStudyMode(mode);
      setSelectedWordId(wordId);
      setViewMode("study");
      const params = new URLSearchParams();
      params.set("study", mode === "due" ? "due" : "all");
      if (wordId) params.set("word", wordId);
      router.replace(`/collocations?${params.toString()}`, { scroll: false });
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [router]
  );

  const backToBrowse = useCallback(() => {
    setViewMode("browse");
    setStudyMode(null);
    setSelectedWordId(null);
    router.replace("/collocations", { scroll: false });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [router]);

  if (!mounted) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-violet-500 border-t-transparent" />
      </div>
    );
  }

  const activeIds = getActiveCollocationIds();
  const dueCount = getDueCollocationIds(activeIds).length;
  const wordEntry = selectedWordId ? getCollocationWordById(selectedWordId) : null;

  if (viewMode === "study") {
    return (
      <div className="space-y-8">
        <button
          type="button"
          onClick={backToBrowse}
          className="inline-flex items-center gap-2 text-sm font-medium text-zinc-500 transition hover:text-zinc-900 dark:hover:text-zinc-100"
        >
          <span aria-hidden="true">←</span>
          All collocations
        </button>

        <div className="text-center">
          <p className="text-sm font-medium text-violet-600 dark:text-violet-400">
            {studyMode === "due" ? "Due for review" : "Study session"}
          </p>
          <h1 className="mt-2 text-3xl font-bold text-zinc-900 dark:text-zinc-50">
            {wordEntry ? `Collocations: ${wordEntry.word}` : "Collocation practice"}
          </h1>
          <p className="mt-2 text-zinc-500">
            Recall and production — not just recognition.
          </p>
        </div>

        <CollocationStudyStack
          wordFilter={selectedWordId}
          dueOnly={studyMode === "due"}
        />
      </div>
    );
  }

  if (viewMode === "word" && wordEntry) {
    return (
      <div className="space-y-8">
        <button
          type="button"
          onClick={backToBrowse}
          className="inline-flex items-center gap-2 text-sm font-medium text-zinc-500 transition hover:text-zinc-900 dark:hover:text-zinc-100"
        >
          <span aria-hidden="true">←</span>
          All collocations
        </button>

        <CollocationWordProfile
          wordEntry={wordEntry}
          onStudy={(wordId) => openStudy("all", wordId)}
        />
      </div>
    );
  }

  return (
    <div className="space-y-12">
      <section className="text-center">
        <p className="mb-3 inline-block rounded-full bg-violet-100 px-4 py-1 text-sm font-medium text-violet-700 dark:bg-violet-950 dark:text-violet-300">
          Collocations
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl dark:text-zinc-50">
          Learn how words work together
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-zinc-600 dark:text-zinc-400">
          Not just vocabulary — train natural word combinations through recall,
          gap-fill, translation, and free production.
        </p>

        {activeIds.size > 0 && (
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => openStudy("all")}
              className="rounded-full bg-gradient-to-r from-violet-500 to-purple-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
            >
              Study all ({activeIds.size})
            </button>
            {dueCount > 0 && (
              <button
                type="button"
                onClick={() => openStudy("due")}
                className="rounded-full border border-violet-300 px-6 py-2.5 text-sm font-semibold text-violet-700 transition hover:bg-violet-50 dark:border-violet-700 dark:text-violet-300 dark:hover:bg-violet-950/40"
              >
                Review due ({dueCount})
              </button>
            )}
          </div>
        )}
      </section>

      <section>
        <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-50">
          Words with collocations
        </h2>
        <p className="mt-1 text-sm text-zinc-500">
          Each word has its own collocation profile and separate learning progress.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {collocationWords.map((word) => {
            const progress = getWordProgress(word.id, word.collocations);
            const activeForWord = word.collocations.filter((c) =>
              activeIds.has(c.id)
            ).length;

            return (
              <button
                key={word.id}
                type="button"
                onClick={() => openWord(word.id)}
                className="group flex flex-col items-start rounded-2xl border border-zinc-200 bg-white p-5 text-left transition hover:border-violet-300 hover:shadow-md dark:border-zinc-700 dark:bg-zinc-900 dark:hover:border-violet-700"
              >
                <span className="text-3xl">🔗</span>
                <h3 className="mt-3 text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                  {word.word}
                </h3>
                <p className="text-sm text-zinc-500">{word.translation}</p>
                <div className="mt-3 flex flex-wrap gap-2 text-xs">
                  <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
                    {word.collocations.length} collocations
                  </span>
                  {activeForWord > 0 && (
                    <span className="rounded-full bg-violet-100 px-2.5 py-0.5 font-medium text-violet-700 dark:bg-violet-950 dark:text-violet-300">
                      {activeForWord} active
                    </span>
                  )}
                </div>
                {progress.productiveKnowledge > 0 && (
                  <div className="mt-3 w-full">
                    <div className="flex justify-between text-xs text-zinc-400">
                      <span>Productive</span>
                      <span>{progress.productiveKnowledge}%</span>
                    </div>
                    <div className="mt-1 h-1 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
                      <div
                        className="h-full rounded-full bg-violet-500"
                        style={{ width: `${progress.productiveKnowledge}%` }}
                      />
                    </div>
                  </div>
                )}
                <span className="mt-3 text-xs font-semibold uppercase tracking-wider text-violet-600 opacity-0 transition group-hover:opacity-100 dark:text-violet-400">
                  View profile →
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
          How it works
        </h2>
        <ul className="mt-4 space-y-3 text-sm text-zinc-600 dark:text-zinc-400">
          <li>
            <strong className="text-zinc-900 dark:text-zinc-200">1.</strong> Open a
            word profile and select collocations to learn.
          </li>
          <li>
            <strong className="text-zinc-900 dark:text-zinc-200">2.</strong> Practice
            with gap-fill, translation, context, and free production exercises.
          </li>
          <li>
            <strong className="text-zinc-900 dark:text-zinc-200">3.</strong> Each
            collocation has its own spaced repetition schedule and mastery score.
          </li>
          <li>
            <strong className="text-zinc-900 dark:text-zinc-200">4.</strong> When you
            add vocabulary on{" "}
            <Link href="/learn" className="text-violet-600 hover:underline">
              Learn
            </Link>
            , matching collocations are suggested automatically.
          </li>
        </ul>
      </section>
    </div>
  );
}
