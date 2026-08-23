"use client";

import { useState, useEffect, useMemo } from "react";
import { themePacks } from "../data/theme-packs";
import {
  getCustomCards,
  addCustomCard,
  deleteCustomCard,
  groupCustomCardsByPack,
} from "../lib/custom-cards";
import { getPackProgress } from "../lib/progress";
import ThemePackSelector from "./ThemePackSelector";
import CardStack from "./CardStack";
import CustomCardForm from "./CustomCardForm";

function buildCustomPacks(cards) {
  const groups = groupCustomCardsByPack(cards);
  return Object.entries(groups).map(([name, vocabulary]) => ({
    theme_pack: name,
    slug: `custom-${name.toLowerCase().replace(/\s+/g, "-")}`,
    emoji: "✏️",
    description: "Your custom vocabulary pack.",
    isCustom: true,
    vocabulary,
  }));
}

export default function LearnPageClient() {
  const [customCards, setCustomCards] = useState([]);
  const [selectedSlug, setSelectedSlug] = useState(themePacks[0].slug);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setCustomCards(getCustomCards());
    setMounted(true);
  }, []);

  const customPacks = useMemo(
    () => buildCustomPacks(customCards),
    [customCards]
  );

  const allPacks = useMemo(
    () => [...themePacks, ...customPacks],
    [customPacks]
  );

  const selectedPack = allPacks.find((p) => p.slug === selectedSlug);

  useEffect(() => {
    const exists = allPacks.some((p) => p.slug === selectedSlug);
    if (!exists && allPacks.length > 0) {
      setSelectedSlug(allPacks[0].slug);
    }
  }, [allPacks, selectedSlug]);

  function handleAddCard(cardData) {
    const newCard = addCustomCard(cardData);
    setCustomCards([newCard, ...customCards]);

    const packSlug = `custom-${(cardData.theme_pack || "My Cards").toLowerCase().replace(/\s+/g, "-")}`;
    setSelectedSlug(packSlug);
  }

  function handleDeleteCard(id) {
    setCustomCards(deleteCustomCard(id));
  }

  if (!mounted) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-orange-500 border-t-transparent" />
      </div>
    );
  }

  const packProgress = selectedPack
    ? getPackProgress(selectedPack.slug, selectedPack.vocabulary.length)
    : null;

  return (
    <div className="space-y-16">
      <section>
        <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
          Theme Stacks
        </h2>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">
          Choose a theme — each stack has 20 flip cards. Tap a card to see the
          German translation, pronunciation, and an English example.
        </p>
        <div className="mt-6">
          <ThemePackSelector
            packs={allPacks.map((pack) => ({
              ...pack,
              progress: getPackProgress(pack.slug, pack.vocabulary.length),
            }))}
            selectedSlug={selectedSlug}
            onSelect={setSelectedSlug}
          />
        </div>
      </section>

      {selectedPack && selectedPack.vocabulary.length > 0 && (
        <section>
          <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-3xl">{selectedPack.emoji}</span>
              <h2 className="mt-2 text-2xl font-bold text-zinc-900 dark:text-zinc-50">
                {selectedPack.theme_pack}
              </h2>
              {selectedPack.description && (
                <p className="mt-1 text-zinc-600 dark:text-zinc-400">
                  {selectedPack.description}
                </p>
              )}
            </div>
            {packProgress && (
              <div className="flex items-center gap-3">
                <span className="rounded-full bg-zinc-100 px-4 py-1.5 text-sm font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
                  {selectedPack.vocabulary.length} cards
                </span>
                {packProgress.learntCount > 0 && (
                  <span className="rounded-full bg-emerald-100 px-4 py-1.5 text-sm font-medium text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                    {packProgress.learntCount} learnt
                  </span>
                )}
              </div>
            )}
          </div>

          <CardStack key={selectedPack.slug} pack={selectedPack} />
        </section>
      )}

      {selectedPack && selectedPack.vocabulary.length === 0 && (
        <div className="rounded-2xl border border-dashed border-zinc-300 py-16 text-center dark:border-zinc-700">
          <p className="text-4xl">📚</p>
          <p className="mt-3 text-zinc-500">
            This pack is empty. Add custom cards below.
          </p>
        </div>
      )}

      <section id="custom-cards">
        <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
          Your Custom Cards
        </h2>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">
          Create personalized vocabulary — they&apos;ll appear in your custom
          theme pack deck.
        </p>

        <div className="mt-6">
          <CustomCardForm onAdd={handleAddCard} />
        </div>

        {customCards.length > 0 && (
          <div className="mt-6">
            <ul className="divide-y divide-zinc-100 rounded-2xl border border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
              {customCards.map((card) => (
                <li
                  key={card.id}
                  className="flex items-center justify-between gap-4 px-5 py-3"
                >
                  <div className="min-w-0">
                    <p className="truncate font-medium text-zinc-900 dark:text-zinc-50">
                      {card.english_word}{" "}
                      <span className="text-zinc-400">→</span>{" "}
                      {card.german_word}
                    </p>
                    <p className="truncate text-xs text-zinc-400">
                      {card.theme_pack || "My Cards"}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteCard(card.id)}
                    className="shrink-0 text-xs text-red-500 hover:text-red-700"
                  >
                    Delete
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>
    </div>
  );
}
