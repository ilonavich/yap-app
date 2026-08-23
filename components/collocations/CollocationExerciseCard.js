"use client";

import { useState } from "react";
import { evaluateAnswer, qualityLabel } from "../../lib/collocation-evaluate";
import { exerciseTypeLabel } from "../../lib/collocation-exercises";
import { EXERCISE_TYPES } from "../../lib/collocation-types";

export default function CollocationExerciseCard({
  exercise,
  collocation,
  wordCollocations = [],
  onComplete,
}) {
  const [answer, setAnswer] = useState("");
  const [selected, setSelected] = useState(null);
  const [result, setResult] = useState(null);

  function handleSubmit(e) {
    e?.preventDefault();
    const input =
      exercise.type === EXERCISE_TYPES.MULTIPLE_CHOICE ? selected : answer;
    if (!input?.trim()) return;

    const evaluation = evaluateAnswer(input, collocation, exercise.type, wordCollocations);
    setResult(evaluation);
  }

  function handleContinue() {
    onComplete(result);
    setAnswer("");
    setSelected(null);
    setResult(null);
  }

  const typeLabel = exerciseTypeLabel(exercise.type);

  return (
    <div className="mx-auto w-full max-w-xl">
      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
        <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-violet-700 dark:bg-violet-950 dark:text-violet-300">
          {typeLabel}
        </span>
        <span className="truncate text-xs text-zinc-400">
          {collocation.target_word} · {collocation.type.replace(/_/g, " + ")}
        </span>
      </div>

      <div className="rounded-3xl border border-zinc-200 bg-white p-5 shadow-xl shadow-zinc-900/5 sm:p-8 dark:border-zinc-800 dark:bg-zinc-900">
        {exercise.promptLabel && (
          <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
            {exercise.promptLabel}
          </p>
        )}

        <p className="mt-3 text-xl font-bold leading-snug text-zinc-900 sm:text-2xl dark:text-zinc-50">
          {exercise.type === EXERCISE_TYPES.FREE_PRODUCTION ? (
            <span className="text-violet-600 dark:text-violet-400">{exercise.prompt}</span>
          ) : (
            exercise.prompt
          )}
        </p>

        {exercise.hint && (
          <p className="mt-2 text-sm text-zinc-500">{exercise.hint}</p>
        )}

        {!result && (
          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            {exercise.type === EXERCISE_TYPES.MULTIPLE_CHOICE ? (
              <div className="space-y-2">
                {exercise.options.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setSelected(opt)}
                    className={`w-full rounded-xl border px-4 py-3 text-left text-sm transition ${
                      selected === opt
                        ? "border-violet-400 bg-violet-50 dark:border-violet-500 dark:bg-violet-950/40"
                        : "border-zinc-200 hover:border-zinc-300 dark:border-zinc-700 dark:hover:border-zinc-600"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            ) : (
              <input
                type="text"
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                placeholder="Type your answer…"
                autoFocus
                className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-base outline-none transition focus:border-violet-400 focus:ring-2 focus:ring-violet-400/20 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
              />
            )}

            <button
              type="submit"
              disabled={
                exercise.type === EXERCISE_TYPES.MULTIPLE_CHOICE
                  ? !selected
                  : !answer.trim()
              }
              className="w-full rounded-full bg-gradient-to-r from-violet-500 to-purple-600 px-8 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Check answer
            </button>
          </form>
        )}

        {result && (
          <div className="mt-8 space-y-4">
            {(() => {
              const label = qualityLabel(result.quality);
              const colorMap = {
                emerald: "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300",
                amber: "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-300",
                orange: "border-orange-200 bg-orange-50 text-orange-800 dark:border-orange-900 dark:bg-orange-950/40 dark:text-orange-300",
                red: "border-red-200 bg-red-50 text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300",
              };
              return (
                <div className={`rounded-xl border px-4 py-4 ${colorMap[label.color]}`}>
                  <p className="font-semibold">{label.text}</p>
                  <p className="mt-1 text-sm opacity-90">{result.feedback}</p>
                  {result.matchedAnswer && result.quality !== "natural" && (
                    <p className="mt-2 text-sm">
                      Natural option: <strong>{result.matchedAnswer}</strong>
                    </p>
                  )}
                </div>
              );
            })()}

            <div className="rounded-xl bg-zinc-50 px-4 py-3 dark:bg-zinc-800/50">
              <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Example
              </p>
              <p className="mt-1 text-sm text-zinc-700 dark:text-zinc-300">
                {collocation.example_sentence}
              </p>
              <p className="mt-1 text-sm text-zinc-500">{collocation.translation}</p>
            </div>

            <button
              type="button"
              onClick={handleContinue}
              className="w-full rounded-full bg-zinc-900 px-8 py-3 text-sm font-semibold text-white transition hover:bg-zinc-700 dark:bg-white dark:text-zinc-900"
            >
              Continue
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
