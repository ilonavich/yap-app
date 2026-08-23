"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import { getCollocationById } from "../../data/collocations";
import { buildExercise } from "../../lib/collocation-exercises";
import {
  buildCollocationStudyQueue,
  getActiveCollocationIds,
  recordCollocationReview,
  getCollocationMastery,
} from "../../lib/collocation-progress";
import CollocationExerciseCard from "./CollocationExerciseCard";

export default function CollocationStudyStack({ wordFilter = null, dueOnly = false }) {
  const [mounted, setMounted] = useState(false);
  const [queue, setQueue] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [sessionStats, setSessionStats] = useState({ correct: 0, total: 0 });

  useEffect(() => {
    setMounted(true);
  }, []);

  const activeIds = useMemo(() => {
    if (!mounted) return [];
    let ids = [...getActiveCollocationIds()];
    if (wordFilter) {
      ids = ids.filter((id) => id.startsWith(`${wordFilter}-`));
    }
    return buildCollocationStudyQueue(new Set(ids), dueOnly);
  }, [mounted, wordFilter, dueOnly]);

  useEffect(() => {
    if (mounted) {
      setQueue(activeIds);
      setCurrentIndex(0);
    }
  }, [mounted, activeIds]);

  const currentId = queue[currentIndex] ?? null;
  const current = currentId ? getCollocationById(currentId) : null;

  const exercise = useMemo(() => {
    if (!current) return null;
    return buildExercise(current.collocation, current.word);
  }, [current]);

  const handleComplete = useCallback(
    (evaluation) => {
      if (!currentId) return;

      recordCollocationReview(currentId, evaluation.quality);
      setSessionStats((s) => ({
        correct: s.correct + (evaluation.quality !== "wrong" ? 1 : 0),
        total: s.total + 1,
      }));

      if (currentIndex < queue.length - 1) {
        setCurrentIndex((i) => i + 1);
      } else {
        setCurrentIndex(queue.length);
      }
    },
    [currentId, currentIndex, queue.length]
  );

  if (!mounted) {
    return (
      <div className="flex min-h-[300px] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-violet-500 border-t-transparent" />
      </div>
    );
  }

  if (activeIds.length === 0) {
    return (
      <div className="mx-auto max-w-lg rounded-3xl border border-dashed border-zinc-300 py-16 text-center dark:border-zinc-700">
        <p className="text-4xl">🔗</p>
        <p className="mt-3 font-medium text-zinc-700 dark:text-zinc-300">
          No collocations in your study list yet
        </p>
        <p className="mt-1 text-sm text-zinc-500">
          Open a word profile and add collocations to start practising.
        </p>
      </div>
    );
  }

  if (currentIndex >= queue.length) {
    const pct = sessionStats.total
      ? Math.round((sessionStats.correct / sessionStats.total) * 100)
      : 0;
    return (
      <div className="mx-auto max-w-lg rounded-3xl border border-violet-200 bg-violet-50 py-16 text-center dark:border-violet-900 dark:bg-violet-950/30">
        <p className="text-4xl">🎯</p>
        <h2 className="mt-4 text-2xl font-bold text-zinc-900 dark:text-zinc-50">
          Session complete
        </h2>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">
          {sessionStats.correct} of {sessionStats.total} natural or acceptable ({pct}%)
        </p>
        <button
          type="button"
          onClick={() => {
            setQueue(buildCollocationStudyQueue(new Set(activeIds), dueOnly));
            setCurrentIndex(0);
            setSessionStats({ correct: 0, total: 0 });
          }}
          className="mt-6 text-sm font-medium text-violet-600 hover:text-violet-500"
        >
          Study again
        </button>
      </div>
    );
  }

  if (!current || !exercise) return null;

  const mastery = getCollocationMastery(currentId);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-zinc-500">
        <span>
          Card {currentIndex + 1} of {queue.length}
        </span>
        <span>Mastery: {mastery}%</span>
      </div>

      <div className="h-1 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
        <div
          className="h-full rounded-full bg-violet-500 transition-all"
          style={{ width: `${((currentIndex + 1) / queue.length) * 100}%` }}
        />
      </div>

      <CollocationExerciseCard
        key={exercise.id}
        exercise={exercise}
        collocation={current.collocation}
        wordCollocations={current.word.collocations}
        onComplete={handleComplete}
      />
    </div>
  );
}
