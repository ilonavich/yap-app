const STORAGE_KEY = "yap-custom-cards";

export function getCustomCards() {
  if (typeof window === "undefined") return [];

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

export function saveCustomCards(cards) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cards));
}

export function addCustomCard(card) {
  const cards = getCustomCards();
  const newCard = {
    ...card,
    id: `custom-${Date.now()}`,
    isCustom: true,
  };
  const updated = [newCard, ...cards];
  saveCustomCards(updated);
  return newCard;
}

export function deleteCustomCard(id) {
  const updated = getCustomCards().filter((card) => card.id !== id);
  saveCustomCards(updated);
  return updated;
}

export function groupCustomCardsByPack(cards) {
  return cards.reduce((groups, card) => {
    const pack = card.theme_pack || "My Cards";
    if (!groups[pack]) groups[pack] = [];
    groups[pack].push(card);
    return groups;
  }, {});
}
