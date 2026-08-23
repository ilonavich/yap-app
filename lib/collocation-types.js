export const COLLOCATION_TYPES = {
  VERB_NOUN: "verb_noun",
  ADJECTIVE_NOUN: "adjective_noun",
  NOUN_NOUN: "noun_noun",
  ADVERB_ADJECTIVE: "adverb_adjective",
  VERB_PREPOSITION: "verb_preposition",
  ADJECTIVE_PREPOSITION: "adjective_preposition",
  FIXED_EXPRESSION: "fixed_expression",
};

export const COLLOCATION_TYPE_LABELS = {
  [COLLOCATION_TYPES.VERB_NOUN]: "Verb + Noun",
  [COLLOCATION_TYPES.ADJECTIVE_NOUN]: "Adjective + Noun",
  [COLLOCATION_TYPES.NOUN_NOUN]: "Noun + Noun",
  [COLLOCATION_TYPES.ADVERB_ADJECTIVE]: "Adverb + Adjective",
  [COLLOCATION_TYPES.VERB_PREPOSITION]: "Verb + Preposition",
  [COLLOCATION_TYPES.ADJECTIVE_PREPOSITION]: "Adjective + Preposition",
  [COLLOCATION_TYPES.FIXED_EXPRESSION]: "Fixed expression",
};

export const FREQUENCY_LEVELS = {
  VERY_COMMON: "very_common",
  COMMON: "common",
  ADVANCED: "advanced",
};

export const FREQUENCY_LABELS = {
  [FREQUENCY_LEVELS.VERY_COMMON]: "Very common",
  [FREQUENCY_LEVELS.COMMON]: "Common",
  [FREQUENCY_LEVELS.ADVANCED]: "Advanced",
};

export const EXERCISE_TYPES = {
  FREE_PRODUCTION: "free_production",
  GAP_FILL: "gap_fill",
  TRANSLATION: "translation",
  CONTEXT: "context",
  WORD_COMBO: "word_combo",
  MULTIPLE_CHOICE: "multiple_choice",
};

/** Weighted priority — higher = more likely early in learning */
export const EXERCISE_PRIORITY = [
  EXERCISE_TYPES.FREE_PRODUCTION,
  EXERCISE_TYPES.GAP_FILL,
  EXERCISE_TYPES.TRANSLATION,
  EXERCISE_TYPES.CONTEXT,
  EXERCISE_TYPES.WORD_COMBO,
  EXERCISE_TYPES.MULTIPLE_CHOICE,
];

export const ANSWER_QUALITY = {
  NATURAL: "natural",
  ACCEPTABLE: "acceptable",
  UNNATURAL: "unnatural",
  WRONG: "wrong",
};
