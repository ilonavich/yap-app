"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import VocabularyCard from "./VocabularyCard";
import {
  getLearntIds,
  getRepeatIds,
  markLearnt,
  markRepeat,
  resetPackProgress,
  buildStudyQueue,
} from "../lib/progress";

function Staple() {
  return (
    <div className="absolute -top-3 left-1/2 z-30 -translate-x-1/2">
      <div className="relative h-8 w-10">
        <div className="absolute left-1 top-0 h-6 w-1.5 rounded-full bg-gradient-to-b from-zinc-300 to-zinc-500 shadow-sm dark:from-zinc-500 dark:to-zinc-700" />
        <div className="absolute right-1 top-0 h-6 w-1.5 rounded-full bg-gradient-to-b from-zinc-300 to-zinc-500 shadow-sm dark:from-zinc-500 dark:to-zinc-700" />
        <div className="absolute left-1 top-0 h-2 w-8 rounded-t-sm border-2 border-b-0 border-zinc-400 dark:border-zinc-500" />
      </div>
    </div>
  );
}

function StackLayer({ offset, scale, opacity, className = "" }) {
  return (
    <div
      className={`absolute inset-x-2 rounded-2xl ring-1 ${className}`}
      style={{
        top: offset,
        height: `calc(100% - ${offset}px)`,
        transform: `scale(${scale})`,
        opacity,
        zIndex: 0,
      }}
    />
  );
}

function SidePile({ label, count, variant, onClick, active, compact = false }) {
  const depth = Math.min(count, 4);
  const styles =
    variant === "learnt"
      ? {
          layer: "bg-emerald-50 ring-emerald-200 dark:bg-emerald-950/50 dark:ring-emerald-800",
          front: "bg-gradient-to-br from-emerald-400 to-teal-500",
          badge: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300",
          activeRing: "ring-emerald-400",
        }
      : {
          layer: "bg-orange-50 ring-orange-200 dark:bg-orange-950/40 dark:ring-orange-800",
          front: "bg-gradient-to-br from-orange-400 to-amber-500",
          badge: "bg-orange-100 text-orange-800 dark:bg-orange-950 dark:text-orange-300",
          activeRing: "ring-orange-400",
        };

  const clickable = count > 0 && onClick;

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={!clickable}
      className={`flex flex-col items-center gap-2 rounded-2xl transition ${
        compact ? "flex-1 p-2" : "p-3"
      } ${
        clickable ? "cursor-pointer hover:bg-zinc-100 dark:hover:bg-zinc-900" : "cursor-default"
      } ${active ? `ring-2 ${styles.activeRing}` : ""}`}
      aria-label={`${label}: ${count} cards`}
    >
      <div className={`relative ${compact ? "h-14 w-12" : "h-20 w-16"}`}>
        {depth === 0 ? (
          <div
            className={`absolute inset-0 rounded-xl border-2 border-dashed border-zinc-200 dark:border-zinc-700`}
          />
        ) : (
          <>
            {depth >= 3 && (
              <StackLayer
                offset={10}
                scale={0.88}
                opacity={0.45}
                className={styles.layer}
              />
            )}
            {depth >= 2 && (
              <StackLayer
                offset={6}
                scale={0.93}
                opacity={0.65}
                className={styles.layer}
              />
            )}
            {depth >= 1 && (
              <div
                className={`absolute inset-x-0 bottom-0 top-2 z-10 rounded-xl shadow-md ${styles.front}`}
              />
            )}
          </>
        )}
        {count > 0 && (
          <span
            className={`absolute -right-1 -top-1 z-20 flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${styles.badge}`}
          >
            {count}
          </span>
        )}
      </div>
      <div className="text-center">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          {label}
        </p>
        <p className="text-xs text-zinc-400">
          {count === 0 ? "empty" : `${count} card${count !== 1 ? "s" : ""}`}
        </p>
      </div>
    </button>
  );
}

export default function CardStack({ pack }) {
  const [learntIds, setLearntIds] = useState(new Set());
  const [repeatIds, setRepeatIds] = useState(new Set());
  const [queue, setQueue] = useState([]);
  const [stackMode, setStackMode] = useState("study");
  const [mounted, setMounted] = useState(false);
  const [animating, setAnimating] = useState(null);

  const vocabulary = pack.vocabulary;
  const total = vocabulary.length;

  useEffect(() => {
    const learnt = getLearntIds(pack.slug);
    const repeat = getRepeatIds(pack.slug);
    setLearntIds(learnt);
    setRepeatIds(repeat);
    setStackMode("study");
    setQueue(buildStudyQueue(vocabulary, pack.slug, false));
    setMounted(true);
  }, [pack.slug, vocabulary]);

  const currentCard = useMemo(() => {
    if (queue.length === 0) return null;
    return vocabulary.find((c) => c.id === queue[0]) ?? null;
  }, [queue, vocabulary]);

  const learntCount = learntIds.size;
  const repeatCount = repeatIds.size;
  const percent = total > 0 ? Math.round((learntCount / total) * 100) : 0;
  const remaining = total - learntCount;
  const stackDepth = Math.min(queue.length - 1, 3);
  const isReviewMode = stackMode === "learnt";
  const isRepeatMode = stackMode === "repeat";

  const advanceQueue = useCallback((action) => {
    setAnimating(action);
    setTimeout(() => {
      setAnimating(null);
    }, 300);
  }, []);

  function handleMarkRepeat() {
    if (!currentCard || queue.length === 0) return;
    advanceQueue("repeat");

    const cardId = String(currentCard.id);
    markRepeat(pack.slug, currentCard.id);

    setRepeatIds((prev) => new Set([...prev, cardId]));
    setLearntIds((prev) => {
      if (!prev.has(cardId)) return prev;
      const next = new Set(prev);
      next.delete(cardId);
      return next;
    });

    setQueue((prev) => {
      const without = prev.filter((id) => id !== currentCard.id);
      if (isReviewMode) return without;
      return [...without, currentCard.id];
    });
  }

  function handleMarkLearnt() {
    if (!currentCard) return;
    advanceQueue("learnt");

    const cardId = String(currentCard.id);
    markLearnt(pack.slug, currentCard.id);

    setLearntIds((prev) => new Set([...prev, cardId]));
    setRepeatIds((prev) => {
      if (!prev.has(cardId)) return prev;
      const next = new Set(prev);
      next.delete(cardId);
      return next;
    });

    setQueue((prev) => {
      const next = prev.filter((id) => id !== currentCard.id);
      if (isReviewMode || isRepeatMode) return next;
      if (next.length === 0 && learntCount + 1 === total) {
        return [];
      }
      return next;
    });
  }

  function handleStudyRepeatStack() {
    const repeatQueue = vocabulary
      .filter((c) => repeatIds.has(String(c.id)) && !learntIds.has(String(c.id)))
      .map((c) => c.id);

    if (repeatQueue.length === 0) return;
    setStackMode("repeat");
    setQueue(repeatQueue);
  }

  function handleStudyLearntStack() {
    const learntQueue = vocabulary
      .filter((c) => learntIds.has(String(c.id)))
      .map((c) => c.id);

    if (learntQueue.length === 0) return;
    setStackMode("learnt");
    setQueue(shuffleIds(learntQueue));
  }

  function shuffleIds(ids) {
    const arr = [...ids];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function handleBackToStudy() {
    setStackMode("study");
    setQueue(buildStudyQueue(vocabulary, pack.slug, false));
  }

  function handleReset() {
    resetPackProgress(pack.slug);
    setLearntIds(new Set());
    setRepeatIds(new Set());
    setStackMode("study");
    setQueue(buildStudyQueue(vocabulary, pack.slug, false));
  }

  if (!mounted) {
    return (
      <div className="flex h-[480px] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-orange-500 border-t-transparent" />
      </div>
    );
  }

  const allDone =
    learntCount === total && queue.length === 0 && stackMode === "study";

  return (
    <div className="mx-auto w-full max-w-2xl">
      <div className="mb-8">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-xs sm:text-sm">
          <span className="font-medium text-zinc-700 dark:text-zinc-300">
            {isReviewMode ? (
              <span className="text-emerald-600 dark:text-emerald-400">
                Reviewing learnt stack
              </span>
            ) : isRepeatMode ? (
              <span className="text-orange-600 dark:text-orange-400">
                Practising repeat stack
              </span>
            ) : (
              <>
                <span className="text-emerald-600 dark:text-emerald-400">
                  {learntCount} learnt
                </span>
                <span className="mx-2 text-zinc-300">·</span>
                <span className="text-orange-600 dark:text-orange-400">
                  {repeatCount} to repeat
                </span>
                <span className="mx-2 text-zinc-300">·</span>
                <span className="text-zinc-500">{remaining} new</span>
              </>
            )}
          </span>
          <span className="font-semibold text-zinc-900 dark:text-zinc-50">
            {percent}%
          </span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
          <div
            className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-teal-500 transition-all duration-500"
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>

      {allDone ? (
        <div className="rounded-3xl border border-emerald-200 bg-emerald-50 p-6 text-center sm:p-10 dark:border-emerald-900 dark:bg-emerald-950/40">
          <p className="text-5xl">🎉</p>
          <h3 className="mt-4 text-xl font-bold text-zinc-900 sm:text-2xl dark:text-zinc-50">
            Pack complete!
          </h3>
          <p className="mt-2 text-zinc-600 dark:text-zinc-400">
            You&apos;ve learnt all {total} cards in {pack.theme_pack}.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <button
              type="button"
              onClick={handleStudyLearntStack}
              className="rounded-full bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-500"
            >
              Review learnt stack
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="rounded-full border border-zinc-300 px-6 py-2.5 text-sm font-semibold text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-600 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              Reset progress
            </button>
          </div>
        </div>
      ) : currentCard ? (
        <>
          <div className="flex justify-center gap-3 md:hidden">
            <SidePile
              label="To repeat"
              count={repeatCount}
              variant="repeat"
              onClick={handleStudyRepeatStack}
              active={isRepeatMode}
              compact
            />
            <SidePile
              label="Learnt"
              count={learntCount}
              variant="learnt"
              onClick={handleStudyLearntStack}
              active={isReviewMode}
              compact
            />
          </div>

          <div className="flex items-start justify-center gap-2 sm:gap-6">
            <div className="hidden md:block">
              <SidePile
                label="To repeat"
                count={repeatCount}
                variant="repeat"
                onClick={handleStudyRepeatStack}
                active={isRepeatMode}
              />
            </div>

            <div className="relative mx-auto w-full max-w-md flex-1 pt-4" style={{ minHeight: "min(420px, 72dvh)" }}>
              <Staple />

              {stackDepth >= 3 && (
                <StackLayer
                  offset={16}
                  scale={0.92}
                  opacity={0.4}
                  className="bg-white ring-zinc-200 dark:bg-zinc-800 dark:ring-zinc-700"
                />
              )}
              {stackDepth >= 2 && (
                <StackLayer
                  offset={10}
                  scale={0.96}
                  opacity={0.6}
                  className="bg-white ring-zinc-200 dark:bg-zinc-800 dark:ring-zinc-700"
                />
              )}
              {stackDepth >= 1 && (
                <StackLayer
                  offset={5}
                  scale={0.98}
                  opacity={0.8}
                  className="bg-white ring-zinc-200 dark:bg-zinc-800 dark:ring-zinc-700"
                />
              )}

              <div
                className={`relative z-10 transition-all duration-300 ${
                  animating === "learnt"
                    ? "translate-x-24 -translate-y-4 rotate-12 opacity-0"
                    : animating === "repeat"
                      ? "translate-x-[-24px] translate-y-2 -rotate-6 opacity-0"
                      : "translate-x-0 translate-y-0 rotate-0 opacity-100"
                }`}
              >
                <VocabularyCard
                  key={`${stackMode}-${currentCard.id}`}
                  {...currentCard}
                  theme_pack={pack.isCustom ? undefined : pack.theme_pack}
                  cardNumber={
                    isReviewMode || isRepeatMode
                      ? `${stackMode === "learnt" ? "Learnt" : "Repeat"} · ${queue.length} left`
                      : `${total - queue.length + 1} / ${total}`
                  }
                  accentIndex={vocabulary.findIndex((c) => c.id === currentCard.id)}
                  variant="stack"
                  isLearnt={learntIds.has(String(currentCard.id))}
                />
              </div>

              {queue.length > 1 && (
                <p className="mt-4 text-center text-xs text-zinc-400">
                  +{queue.length - 1} card{queue.length - 1 !== 1 ? "s" : ""} stapled behind
                </p>
              )}
            </div>

            <div className="hidden md:block">
              <SidePile
                label="Learnt"
                count={learntCount}
                variant="learnt"
                onClick={handleStudyLearntStack}
                active={isReviewMode}
              />
            </div>
          </div>

          {(isReviewMode || isRepeatMode) && (
            <div className="mt-4 flex justify-center">
              <button
                type="button"
                onClick={handleBackToStudy}
                className="text-sm font-medium text-zinc-500 transition hover:text-zinc-800 dark:hover:text-zinc-200"
              >
                ← Back to new cards
              </button>
            </div>
          )}

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <button
              type="button"
              onClick={handleMarkRepeat}
              className="flex items-center justify-center gap-2 rounded-2xl border border-orange-200 bg-orange-50 px-6 py-3.5 text-sm font-semibold text-orange-800 shadow-sm transition hover:border-orange-300 hover:bg-orange-100 dark:border-orange-900 dark:bg-orange-950/40 dark:text-orange-300 dark:hover:bg-orange-950/60"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="M1 4v6h6" strokeLinecap="round" strokeLinejoin="round" />
                <path
                  d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Mark to repeat
            </button>
            <button
              type="button"
              onClick={handleMarkLearnt}
              className="flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/25 transition hover:opacity-90"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                aria-hidden="true"
              >
                <path d="M20 6 9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {isReviewMode ? "Got it — next" : "Mark as learnt"}
            </button>
          </div>

          <div className="mt-4 flex justify-center">
            <button
              type="button"
              onClick={handleReset}
              className="text-xs text-zinc-400 transition hover:text-zinc-600 dark:hover:text-zinc-300"
            >
              Reset pack progress
            </button>
          </div>
        </>
      ) : (
        <div className="rounded-3xl border border-zinc-200 bg-white p-10 text-center dark:border-zinc-800 dark:bg-zinc-900">
          <p className="text-zinc-600 dark:text-zinc-400">No cards in this stack right now.</p>
          <button
            type="button"
            onClick={handleBackToStudy}
            className="mt-4 text-sm font-medium text-orange-600 hover:text-orange-500"
          >
            Back to study
          </button>
        </div>
      )}
    </div>
  );
}
