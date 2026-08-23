"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  FREQUENCY_LABELS,
  COLLOCATION_TYPE_LABELS,
} from "../../lib/collocation-types";
import {
  getActiveCollocationIds,
  addActiveCollocations,
  removeActiveCollocation,
  getWordProgress,
  getCollocationMastery,
} from "../../lib/collocation-progress";

function groupByFrequency(collocations) {
  const groups = {};
  for (const c of collocations) {
    const key = c.frequency;
    if (!groups[key]) groups[key] = [];
    groups[key].push(c);
  }
  return groups;
}

export default function CollocationWordProfile({ wordEntry, onStudy }) {
  const [activeIds, setActiveIds] = useState(new Set());
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setActiveIds(getActiveCollocationIds());
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const progress = getWordProgress(wordEntry.id, wordEntry.collocations);
  const grouped = groupByFrequency(wordEntry.collocations);
  const frequencyOrder = ["very_common", "common", "advanced"];

  function toggleCollocation(id) {
    if (activeIds.has(id)) {
      removeActiveCollocation(id);
      setActiveIds((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    } else {
      addActiveCollocations([id]);
      setActiveIds((prev) => new Set([...prev, id]));
    }
  }

  function addAllInGroup(items) {
    const ids = items.map((c) => c.id);
    addActiveCollocations(ids);
    setActiveIds((prev) => new Set([...prev, ...ids]));
  }

  const activeCount = wordEntry.collocations.filter((c) => activeIds.has(c.id)).length;

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">
              {wordEntry.word}
            </h1>
            <p className="mt-1 text-lg text-zinc-500">{wordEntry.translation}</p>
          </div>
          {activeCount > 0 && (
            <button
              type="button"
              onClick={() => onStudy?.(wordEntry.id)}
              className="shrink-0 rounded-full bg-gradient-to-r from-violet-500 to-purple-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
            >
              Study {activeCount} collocations
            </button>
          )}
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl bg-zinc-50 px-4 py-3 dark:bg-zinc-800/50">
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Word understanding
            </p>
            <p className="mt-1 text-2xl font-bold text-zinc-900 dark:text-zinc-50">
              {progress.wordUnderstanding}%
            </p>
            <p className="mt-1 text-xs text-zinc-500">From vocabulary (if linked)</p>
          </div>
          <div className="rounded-xl bg-violet-50 px-4 py-3 dark:bg-violet-950/30">
            <p className="text-xs font-semibold uppercase tracking-wider text-violet-600 dark:text-violet-400">
              Productive knowledge
            </p>
            <p className="mt-1 text-2xl font-bold text-violet-900 dark:text-violet-100">
              {progress.productiveKnowledge}%
            </p>
            <p className="mt-1 text-xs text-violet-600/70 dark:text-violet-400/70">
              Average collocation mastery
            </p>
          </div>
        </div>
      </div>

      <section>
        <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-50">
          Collocations
        </h2>
        <p className="mt-1 text-sm text-zinc-500">
          Select collocations to add to your study session. Each is tracked separately.
        </p>

        {frequencyOrder.map((freq) => {
          const items = grouped[freq];
          if (!items?.length) return null;

          return (
            <div key={freq} className="mt-6">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-500">
                  {FREQUENCY_LABELS[freq]}
                </h3>
                <button
                  type="button"
                  onClick={() => addAllInGroup(items)}
                  className="text-xs font-medium text-violet-600 hover:text-violet-500"
                >
                  Add all
                </button>
              </div>

              <ul className="mt-3 divide-y divide-zinc-100 rounded-2xl border border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
                {items.map((c) => {
                  const isActive = activeIds.has(c.id);
                  const mastery = getCollocationMastery(c.id);

                  return (
                    <li
                      key={c.id}
                      className="flex items-start gap-4 px-5 py-4 transition hover:bg-zinc-50 dark:hover:bg-zinc-900/50"
                    >
                      <input
                        type="checkbox"
                        checked={isActive}
                        onChange={() => toggleCollocation(c.id)}
                        className="mt-1 h-4 w-4 rounded border-zinc-300 text-violet-600 focus:ring-violet-400"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="font-medium text-zinc-900 dark:text-zinc-50">
                            {c.collocation}
                          </p>
                          <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-[10px] font-medium text-zinc-500 dark:bg-zinc-800">
                            {COLLOCATION_TYPE_LABELS[c.type]}
                          </span>
                        </div>
                        <p className="mt-0.5 text-sm text-zinc-500">{c.meaning}</p>
                        <p className="mt-2 text-xs italic text-zinc-400">
                          &ldquo;{c.example_sentence}&rdquo;
                        </p>
                        {isActive && mastery > 0 && (
                          <div className="mt-2 flex items-center gap-2">
                            <div className="h-1 flex-1 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
                              <div
                                className="h-full rounded-full bg-violet-500"
                                style={{ width: `${mastery}%` }}
                              />
                            </div>
                            <span className="text-xs text-zinc-400">{mastery}%</span>
                          </div>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </section>

      <p className="text-center text-sm text-zinc-400">
        <Link href="/collocations" className="text-violet-600 hover:underline">
          ← All collocation words
        </Link>
      </p>
    </div>
  );
}
