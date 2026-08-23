"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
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
  const router = useRouter();
  const searchParams = useSearchParams();
  const [customCards, setCustomCards] = useState([]);
  const [selectedSlug, setSelectedSlug] = useState(null);
  const [viewMode, setViewMode] = useState("browse");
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

  const selectedPack = allPacks.find((p) => p.slug === selectedSlug) ?? null;

  useEffect(() => {
    const packFromUrl = searchParams.get("pack");
    if (!packFromUrl) return;

    const pack = allPacks.find((p) => p.slug === packFromUrl);
    if (pack) {
      setSelectedSlug(pack.slug);
      setViewMode("study");
    }
  }, [searchParams, allPacks]);

  const openStudy = useCallback(
    (slug) => {
      setSelectedSlug(slug);
      setViewMode("study");
      router.replace(`/learn?pack=${encodeURIComponent(slug)}`, { scroll: false });
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [router]
  );

  const backToBrowse = useCallback(() => {
    setViewMode("browse");
    router.replace("/learn", { scroll: false });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [router]);

  function handleAddCard(cardData) {
    const newCard = addCustomCard(cardData);
    setCustomCards([newCard, ...customCards]);

    const packSlug = `custom-${(cardData.theme_pack || "My Cards").toLowerCase().replace(/\s+/g, "-")}`;
    openStudy(packSlug);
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

  if (viewMode === "study" && selectedPack) {
    return (
      <div className="space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            onClick={backToBrowse}
            className="inline-flex items-center gap-2 text-sm font-medium text-zinc-500 transition hover:text-zinc-900 dark:hover:text-zinc-100"
          >
            <span aria-hidden="true">←</span>
            All theme packs
          </button>
          {packProgress && selectedPack.vocabulary.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
                {selectedPack.vocabulary.length} cards
              </span>
              {packProgress.learntCount > 0 && (
                <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                  {packProgress.learntCount} learnt
                </span>
              )}
            </div>
          )}
        </div>

        <div className="text-center">
          <span className="text-5xl">{selectedPack.emoji}</span>
          <h1 className="mt-4 text-3xl font-bold text-zinc-900 md:text-4xl dark:text-zinc-50">
            {selectedPack.theme_pack}
          </h1>
          {selectedPack.description && (
            <p className="mx-auto mt-2 max-w-xl text-zinc-600 dark:text-zinc-400">
              {selectedPack.description}
            </p>
          )}
        </div>

        {selectedPack.vocabulary.length > 0 ? (
          <CardStack key={selectedPack.slug} pack={selectedPack} />
        ) : (
          <div className="mx-auto max-w-lg rounded-3xl border border-dashed border-zinc-300 py-16 text-center dark:border-zinc-700">
            <p className="text-4xl">📚</p>
            <p className="mt-3 text-zinc-500">This pack is empty.</p>
            <button
              type="button"
              onClick={backToBrowse}
              className="mt-6 text-sm font-medium text-orange-600 hover:text-orange-500"
            >
              Choose another pack
            </button>
          </div>
        )}

        {selectedPack.isCustom && (
          <details className="mx-auto max-w-lg rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
            <summary className="cursor-pointer px-5 py-4 text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Manage cards in this pack
            </summary>
            <div className="border-t border-zinc-100 px-5 py-4 dark:border-zinc-800">
              <CustomCardForm onAdd={handleAddCard} />
              {customCards.filter((c) => c.theme_pack === selectedPack.theme_pack).length > 0 && (
                <ul className="mt-4 divide-y divide-zinc-100 dark:divide-zinc-800">
                  {customCards
                    .filter((c) => c.theme_pack === selectedPack.theme_pack)
                    .map((card) => (
                      <li
                        key={card.id}
                        className="flex items-center justify-between gap-4 py-3"
                      >
                        <p className="truncate text-sm">
                          {card.english_word}{" "}
                          <span className="text-zinc-400">→</span> {card.german_word}
                        </p>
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
              )}
            </div>
          </details>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-12 sm:space-y-16">
      <section className="text-center">
        <p className="mb-3 inline-block rounded-full bg-orange-100 px-4 py-1 text-sm font-medium text-orange-700 dark:bg-orange-950 dark:text-orange-300">
          German for English speakers
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl dark:text-zinc-50">
          Choose a theme to study
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-zinc-600 dark:text-zinc-400">
          Tap a pack to start learning right away — no scrolling needed.
        </p>
      </section>

      <section>
        <ThemePackSelector
          packs={allPacks.map((pack) => ({
            ...pack,
            progress: getPackProgress(pack.slug, pack.vocabulary.length),
          }))}
          selectedSlug={selectedSlug}
          onSelect={openStudy}
        />
      </section>

      <section id="custom-cards">
        <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
          Your Custom Cards
        </h2>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">
          Build your own vocabulary — each pack you create appears above.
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
