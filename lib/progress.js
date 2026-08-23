const STORAGE_KEY = "yap-learnt-cards";
const REPEAT_STORAGE_KEY = "yap-repeat-cards";

function loadAll(key = STORAGE_KEY) {
  if (typeof window === "undefined") return {};

  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : {};
  } catch {
    return {};
  }
}

function saveAll(data, key = STORAGE_KEY) {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, JSON.stringify(data));
}

export function cardKey(packSlug, cardId) {
  return `${packSlug}::${cardId}`;
}

export function getLearntIds(packSlug) {
  const all = loadAll(STORAGE_KEY);
  return new Set(all[packSlug] || []);
}

export function getRepeatIds(packSlug) {
  const all = loadAll(REPEAT_STORAGE_KEY);
  return new Set(all[packSlug] || []);
}

export function markLearnt(packSlug, cardId) {
  const all = loadAll(STORAGE_KEY);
  const set = new Set(all[packSlug] || []);
  set.add(String(cardId));
  all[packSlug] = [...set];
  saveAll(all, STORAGE_KEY);

  unmarkRepeat(packSlug, cardId);

  return all[packSlug];
}

export function markRepeat(packSlug, cardId) {
  const all = loadAll(REPEAT_STORAGE_KEY);
  const set = new Set(all[packSlug] || []);
  set.add(String(cardId));
  all[packSlug] = [...set];
  saveAll(all, REPEAT_STORAGE_KEY);
  return all[packSlug];
}

export function unmarkLearnt(packSlug, cardId) {
  const all = loadAll(STORAGE_KEY);
  const set = new Set(all[packSlug] || []);
  set.delete(String(cardId));
  all[packSlug] = [...set];
  saveAll(all, STORAGE_KEY);
  return all[packSlug];
}

export function unmarkRepeat(packSlug, cardId) {
  const all = loadAll(REPEAT_STORAGE_KEY);
  const set = new Set(all[packSlug] || []);
  set.delete(String(cardId));
  all[packSlug] = [...set];
  saveAll(all, REPEAT_STORAGE_KEY);
  return all[packSlug];
}

export function resetPackProgress(packSlug) {
  const learntAll = loadAll(STORAGE_KEY);
  delete learntAll[packSlug];
  saveAll(learntAll, STORAGE_KEY);

  const repeatAll = loadAll(REPEAT_STORAGE_KEY);
  delete repeatAll[packSlug];
  saveAll(repeatAll, REPEAT_STORAGE_KEY);
}

export function getPackProgress(packSlug, totalCards) {
  const learnt = getLearntIds(packSlug);
  const repeat = getRepeatIds(packSlug);
  return {
    learntCount: learnt.size,
    repeatCount: repeat.size,
    total: totalCards,
    percent: totalCards > 0 ? Math.round((learnt.size / totalCards) * 100) : 0,
  };
}

function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function buildStudyQueue(vocabulary, packSlug, reviewMode = false) {
  const learnt = getLearntIds(packSlug);
  const repeat = getRepeatIds(packSlug);

  if (reviewMode) {
    const learntCards = vocabulary.filter((c) => learnt.has(String(c.id)));
    return shuffle(learntCards.map((c) => c.id));
  }

  const unlearnt = vocabulary.filter(
    (c) => !learnt.has(String(c.id)) && !repeat.has(String(c.id))
  );
  const repeatCards = vocabulary.filter(
    (c) => repeat.has(String(c.id)) && !learnt.has(String(c.id))
  );

  return [
    ...shuffle(unlearnt.map((c) => c.id)),
    ...shuffle(repeatCards.map((c) => c.id)),
  ];
}
