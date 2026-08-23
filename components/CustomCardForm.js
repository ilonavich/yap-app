"use client";

import { useState } from "react";
import VocabularyCard from "./VocabularyCard";
import CollocationSuggestionPanel from "./collocations/CollocationSuggestionPanel";
import { findCollocationsForWord } from "../data/collocations";

const emptyForm = {
  theme_pack: "",
  english_word: "",
  german_word: "",
  german_sentence: "",
  english_sentence: "",
};

export default function CustomCardForm({ onAdd }) {
  const [form, setForm] = useState(emptyForm);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState("");
  const [pendingCard, setPendingCard] = useState(null);
  const [showCollocations, setShowCollocations] = useState(false);

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError("");
  }

  function finishAdd(cardData) {
    onAdd(cardData);
    setForm(emptyForm);
    setShowForm(false);
    setPendingCard(null);
    setShowCollocations(false);
    setError("");
  }

  function handleSubmit(e) {
    e.preventDefault();

    const required = [
      "english_word",
      "german_word",
      "german_sentence",
      "english_sentence",
    ];
    const missing = required.filter((field) => !form[field].trim());

    if (missing.length > 0) {
      setError("Please fill in all required fields.");
      return;
    }

    const cardData = {
      theme_pack: form.theme_pack.trim() || "My Cards",
      english_word: form.english_word.trim(),
      german_word: form.german_word.trim(),
      german_sentence: form.german_sentence.trim(),
      english_sentence: form.english_sentence.trim(),
    };

    const match = findCollocationsForWord(cardData.english_word);
    if (match) {
      setPendingCard(cardData);
      setShowCollocations(true);
      return;
    }

    finishAdd(cardData);
  }

  return (
    <div className="rounded-2xl border border-dashed border-zinc-300 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-900">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
            Create a custom card
          </h3>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            Build your own vocabulary cards and group them into theme packs.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowForm(!showForm)}
          className="shrink-0 rounded-full bg-gradient-to-r from-violet-500 to-purple-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
        >
          {showForm ? "Cancel" : "+ New card"}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="theme_pack"
              className="mb-1.5 block text-sm font-medium text-zinc-700 dark:text-zinc-300"
            >
              Theme pack name{" "}
              <span className="font-normal text-zinc-400">(optional)</span>
            </label>
            <input
              id="theme_pack"
              name="theme_pack"
              value={form.theme_pack}
              onChange={handleChange}
              placeholder="e.g. At the Pharmacy"
              className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-sm outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-400/20 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="english_word"
                className="mb-1.5 block text-sm font-medium text-zinc-700 dark:text-zinc-300"
              >
                English word / phrase *
              </label>
              <input
                id="english_word"
                name="english_word"
                value={form.english_word}
                onChange={handleChange}
                placeholder="e.g. prescription"
                required
                className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-sm outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-400/20 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
              />
            </div>
            <div>
              <label
                htmlFor="german_word"
                className="mb-1.5 block text-sm font-medium text-zinc-700 dark:text-zinc-300"
              >
                German word / phrase *
              </label>
              <input
                id="german_word"
                name="german_word"
                value={form.german_word}
                onChange={handleChange}
                placeholder="e.g. das Rezept"
                required
                className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-sm outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-400/20 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="german_sentence"
              className="mb-1.5 block text-sm font-medium text-zinc-700 dark:text-zinc-300"
            >
              German context sentence *
            </label>
            <textarea
              id="german_sentence"
              name="german_sentence"
              value={form.german_sentence}
              onChange={handleChange}
              placeholder="e.g. Ich brauche ein Rezept für dieses Medikament."
              required
              rows={2}
              className="w-full resize-none rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-sm outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-400/20 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
            />
          </div>

          <div>
            <label
              htmlFor="english_sentence"
              className="mb-1.5 block text-sm font-medium text-zinc-700 dark:text-zinc-300"
            >
              English translation *
            </label>
            <textarea
              id="english_sentence"
              name="english_sentence"
              value={form.english_sentence}
              onChange={handleChange}
              placeholder="e.g. I need a prescription for this medication."
              required
              rows={2}
              className="w-full resize-none rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-sm outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-400/20 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
            />
          </div>

          {error && (
            <p className="text-sm text-red-500">{error}</p>
          )}

          <button
            type="submit"
            className="rounded-full bg-zinc-900 px-8 py-2.5 text-sm font-semibold text-white transition hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            Save card
          </button>

          {showCollocations && pendingCard && (
            <CollocationSuggestionPanel
              englishWord={pendingCard.english_word}
              onDone={() => finishAdd(pendingCard)}
            />
          )}
        </form>
      )}
    </div>
  );
}

export function CustomCardsGrid({ cards, onDelete }) {
  if (cards.length === 0) {
    return (
      <div className="rounded-2xl border border-zinc-200 bg-zinc-50 py-12 text-center dark:border-zinc-800 dark:bg-zinc-900/50">
        <p className="text-4xl">✨</p>
        <p className="mt-3 text-sm text-zinc-500 dark:text-zinc-400">
          No custom cards yet. Create your first one above!
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap justify-center gap-6">
      {cards.map((card, index) => (
        <VocabularyCard
          key={card.id}
          {...card}
          cardNumber={`${index + 1}/${cards.length}`}
          accentIndex={index + 3}
          isCustom
          onDelete={() => onDelete(card.id)}
        />
      ))}
    </div>
  );
}
