"use client";

import VocabularyCard from "./VocabularyCard";

const sampleWords = [
  {
    id: "hero-1",
    english_word: "coffee",
    german_word: "der Kaffee",
    german_sentence: "Ich hätte gern einen Kaffee, bitte.",
    english_sentence: "I'd like a coffee, please.",
    theme_pack: "Ordering Coffee",
  },
  {
    id: "hero-2",
    english_word: "check-in",
    german_word: "der Check-in",
    german_sentence: "Unser Check-in ist ab 15 Uhr möglich.",
    english_sentence: "Our check-in is possible from 3 PM.",
    theme_pack: "AirBnB Check-In",
  },
  {
    id: "hero-3",
    english_word: "cappuccino",
    german_word: "der Cappuccino",
    german_sentence: "Kann ich bitte einen Cappuccino mit Hafermilch bekommen?",
    english_sentence: "Can I please get a cappuccino with oat milk?",
    theme_pack: "Ordering Coffee",
  },
];

export default function HeroCards() {
  return (
    <div className="-mx-2 flex snap-x snap-mandatory gap-4 overflow-x-auto px-2 pb-2 sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0 sm:pb-0">
      {sampleWords.map((card, index) => (
        <div
          key={card.id}
          className="w-[min(260px,78vw)] shrink-0 snap-center sm:w-auto sm:shrink"
        >
          <VocabularyCard
            {...card}
            cardNumber={`${index + 1}/3`}
            accentIndex={index}
          />
        </div>
      ))}
    </div>
  );
}
