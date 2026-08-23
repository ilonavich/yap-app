import { ANSWER_QUALITY } from "./collocation-types";

const STORAGE_KEY = "yap-collocation-srs";
const ACTIVE_KEY = "yap-collocation-active";
const WORD_PROGRESS_KEY = "yap-collocation-word-progress";

function load(key) {
  if (typeof window === "undefined") return {};
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : {};
  } catch {
    return {};
  }
}

function save(key, data) {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, JSON.stringify(data));
}

const DEFAULT_SRS = {
  ease: 2.5,
  interval: 0,
  repetitions: 0,
  nextReview: 0,
  mastery: 0,
  lastQuality: null,
  reviewCount: 0,
};

export function getSrsState(collocationId) {
  const all = load(STORAGE_KEY);
  return all[collocationId] ?? { ...DEFAULT_SRS };
}

export function getAllSrsStates() {
  return load(STORAGE_KEY);
}

export function getActiveCollocationIds() {
  const active = load(ACTIVE_KEY);
  return new Set(active.ids ?? []);
}

export function setActiveCollocationIds(ids) {
  save(ACTIVE_KEY, { ids: [...ids] });
}

export function addActiveCollocations(ids) {
  const current = getActiveCollocationIds();
  ids.forEach((id) => current.add(id));
  setActiveCollocationIds([...current]);
}

export function removeActiveCollocation(id) {
  const current = getActiveCollocationIds();
  current.delete(id);
  setActiveCollocationIds([...current]);
}

function qualityToScore(quality) {
  switch (quality) {
    case ANSWER_QUALITY.NATURAL:
      return 1.0;
    case ANSWER_QUALITY.ACCEPTABLE:
      return 0.75;
    case ANSWER_QUALITY.UNNATURAL:
      return 0.35;
    default:
      return 0;
  }
}

/**
 * Lightweight SM-2-inspired update.
 * @param {string} collocationId
 * @param {string} quality - ANSWER_QUALITY value
 */
export function recordCollocationReview(collocationId, quality) {
  const all = load(STORAGE_KEY);
  const state = all[collocationId] ?? { ...DEFAULT_SRS };
  const score = qualityToScore(quality);
  const isCorrect = score >= 0.5;

  state.reviewCount += 1;
  state.lastQuality = quality;

  if (isCorrect) {
    state.repetitions += 1;
    if (state.repetitions === 1) {
      state.interval = 1;
    } else if (state.repetitions === 2) {
      state.interval = 3;
    } else {
      state.interval = Math.round(state.interval * state.ease);
    }
    state.ease = Math.min(3.0, state.ease + (score >= 0.9 ? 0.15 : 0.05));
    state.mastery = Math.min(100, Math.round(state.mastery + score * 18));
  } else {
    state.repetitions = 0;
    state.interval = 0;
    state.ease = Math.max(1.3, state.ease - 0.2);
    state.mastery = Math.max(0, Math.round(state.mastery - 12));
  }

  const dayMs = 24 * 60 * 60 * 1000;
  state.nextReview = Date.now() + state.interval * dayMs;
  all[collocationId] = state;
  save(STORAGE_KEY, all);
  return state;
}

export function getCollocationMastery(collocationId) {
  return getSrsState(collocationId).mastery;
}

export function isDue(collocationId) {
  const state = getSrsState(collocationId);
  return state.nextReview <= Date.now() || state.reviewCount === 0;
}

export function getDueCollocationIds(activeIds) {
  return [...activeIds].filter(isDue);
}

export function getWordProgress(wordId, collocations) {
  const stored = load(WORD_PROGRESS_KEY);
  const wordState = stored[wordId] ?? { wordUnderstanding: 0 };

  const activeCollocations = collocations.filter((c) =>
    getActiveCollocationIds().has(c.id)
  );

  if (activeCollocations.length === 0) {
    return {
      wordUnderstanding: wordState.wordUnderstanding,
      productiveKnowledge: 0,
      collocations: {},
    };
  }

  const collocationProgress = {};
  let totalMastery = 0;

  for (const c of activeCollocations) {
    const mastery = getCollocationMastery(c.id);
    collocationProgress[c.id] = mastery;
    totalMastery += mastery;
  }

  return {
    wordUnderstanding: wordState.wordUnderstanding,
    productiveKnowledge: Math.round(totalMastery / activeCollocations.length),
    collocations: collocationProgress,
  };
}

export function setWordUnderstanding(wordId, score) {
  const all = load(WORD_PROGRESS_KEY);
  all[wordId] = { ...(all[wordId] ?? {}), wordUnderstanding: score };
  save(WORD_PROGRESS_KEY, all);
}

export function resetCollocationProgress(collocationId) {
  const all = load(STORAGE_KEY);
  delete all[collocationId];
  save(STORAGE_KEY, all);
}

export function resetWordCollocationProgress(wordId, collocationIds) {
  const all = load(STORAGE_KEY);
  collocationIds.forEach((id) => delete all[id]);
  save(STORAGE_KEY, all);
}

export function buildCollocationStudyQueue(activeIds, dueOnly = false) {
  const ids = dueOnly ? getDueCollocationIds(activeIds) : [...activeIds];
  const shuffled = [...ids];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}
