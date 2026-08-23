"use client";

import { useState } from "react";
import { findCollocationsForWord } from "../../data/collocations";
import { addActiveCollocations } from "../../lib/collocation-progress";
import { FREQUENCY_LABELS } from "../../lib/collocation-types";

export default function CollocationSuggestionPanel({ englishWord, onDone }) {
  const wordEntry = findCollocationsForWord(englishWord);
  const [selected, setSelected] = useState(() => {
    if (!wordEntry) return new Set();
    return new Set(
      wordEntry.collocations
        .filter((c) => c.frequency === "very_common" || c.frequency === "common")
        .map((c) => c.id)
    );
  });

  if (!wordEntry) return null;

  function toggle(id) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function handleAdd() {
    if (selected.size > 0) {
      addActiveCollocations([...selected]);
    }
    onDone?.([...selected]);
  }

  return (
    <div className="mt-4 rounded-2xl border border-violet-200 bg-violet-50/50 p-5 dark:border-violet-900 dark:bg-violet-950/20">
      <p className="text-sm font-semibold text-violet-900 dark:text-violet-200">
        {wordEntry.collocations.length} relevant collocations found for &ldquo;{wordEntry.word}&rdquo;
      </p>
      <p className="mt-1 text-xs text-violet-700/70 dark:text-violet-300/70">
        Add natural word combinations to your collocation study list.
      </p>

      <ul className="mt-4 space-y-2">
        {wordEntry.collocations.map((c) => (
          <li key={c.id}>
            <label className="flex cursor-pointer items-start gap-3 rounded-xl px-2 py-2 transition hover:bg-violet-100/50 dark:hover:bg-violet-950/40">
              <input
                type="checkbox"
                checked={selected.has(c.id)}
                onChange={() => toggle(c.id)}
                className="mt-0.5 h-4 w-4 rounded border-violet-300 text-violet-600"
              />
              <span className="min-w-0">
                <span className="font-medium text-zinc-900 dark:text-zinc-100">
                  {c.collocation}
                </span>
                <span className="ml-2 text-xs text-zinc-400">
                  {FREQUENCY_LABELS[c.frequency]}
                </span>
                <span className="mt-0.5 block text-xs text-zinc-500">{c.meaning}</span>
              </span>
            </label>
          </li>
        ))}
      </ul>

      <div className="mt-4 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={handleAdd}
          className="rounded-full bg-violet-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-violet-500"
        >
          Add {selected.size} to collocation study
        </button>
        <button
          type="button"
          onClick={() => onDone?.([])}
          className="text-sm text-zinc-500 hover:text-zinc-700"
        >
          Skip
        </button>
        <a
          href={`/collocations/${wordEntry.id}`}
          className="text-sm font-medium text-violet-600 hover:text-violet-500"
        >
          View word profile →
        </a>
      </div>
    </div>
  );
}
