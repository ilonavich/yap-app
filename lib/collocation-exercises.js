import {
  EXERCISE_TYPES,
  EXERCISE_PRIORITY,
} from "./collocation-types";
import { getSrsState } from "./collocation-progress";

/**
 * Pick exercise type based on SRS mastery — prioritise production early.
 */
export function pickExerciseType(collocationId) {
  const { mastery, reviewCount } = getSrsState(collocationId);

  if (reviewCount === 0) {
    return weightedPick([
      [EXERCISE_TYPES.TRANSLATION, 3],
      [EXERCISE_TYPES.GAP_FILL, 2],
      [EXERCISE_TYPES.WORD_COMBO, 2],
    ]);
  }

  if (mastery < 40) {
    return weightedPick([
      [EXERCISE_TYPES.GAP_FILL, 3],
      [EXERCISE_TYPES.TRANSLATION, 3],
      [EXERCISE_TYPES.WORD_COMBO, 2],
      [EXERCISE_TYPES.CONTEXT, 1],
    ]);
  }

  if (mastery < 70) {
    return weightedPick([
      [EXERCISE_TYPES.CONTEXT, 3],
      [EXERCISE_TYPES.GAP_FILL, 2],
      [EXERCISE_TYPES.TRANSLATION, 2],
      [EXERCISE_TYPES.FREE_PRODUCTION, 2],
    ]);
  }

  return weightedPick([
    [EXERCISE_TYPES.FREE_PRODUCTION, 4],
    [EXERCISE_TYPES.CONTEXT, 3],
    [EXERCISE_TYPES.GAP_FILL, 2],
    [EXERCISE_TYPES.TRANSLATION, 1],
  ]);
}

function weightedPick(options) {
  const total = options.reduce((s, [, w]) => s + w, 0);
  let r = Math.random() * total;
  for (const [type, weight] of options) {
    r -= weight;
    if (r <= 0) return type;
  }
  return options[0][0];
}

/**
 * Build exercise payload for a collocation.
 */
export function buildExercise(collocation, wordEntry, type = null) {
  const exerciseType = type ?? pickExerciseType(collocation.id);

  const base = {
    id: `${collocation.id}-${exerciseType}-${Date.now()}`,
    collocationId: collocation.id,
    wordId: wordEntry.id,
    type: exerciseType,
    targetWord: collocation.target_word,
    primaryAnswer: collocation.collocation,
    meaning: collocation.meaning,
  };

  switch (exerciseType) {
    case EXERCISE_TYPES.GAP_FILL:
      return {
        ...base,
        prompt: collocation.gap_sentence ?? collocation.example_sentence.replace(
          collocation.gap_answer ?? collocation.collocation.split(" ")[0],
          "___"
        ),
        hint: `Complete with the natural word for "${collocation.target_word}".`,
        expectedAnswer: collocation.gap_answer ?? collocation.collocation,
      };

    case EXERCISE_TYPES.TRANSLATION:
      return {
        ...base,
        prompt: collocation.meaning,
        promptLabel: "Translate into English",
        expectedAnswer: collocation.collocation,
      };

    case EXERCISE_TYPES.WORD_COMBO:
      return {
        ...base,
        prompt: collocation.combo_prompt ?? `? + ${collocation.target_word}`,
        promptLabel: "Complete the collocation",
        expectedAnswer: collocation.combo_answer ?? collocation.target_word,
        partnerWord: collocation.collocation.split(" ")[0],
      };

    case EXERCISE_TYPES.CONTEXT:
      return {
        ...base,
        prompt:
          collocation.context_sentence ??
          collocation.example_sentence.replace(
            collocation.context_answer ?? collocation.collocation,
            "______"
          ),
        promptLabel: "Complete the sentence with the natural collocation",
        expectedAnswer: collocation.context_answer ?? collocation.collocation,
      };

    case EXERCISE_TYPES.FREE_PRODUCTION:
      return {
        ...base,
        prompt: collocation.target_word,
        promptLabel: `Name a natural collocation with "${collocation.target_word}"`,
        expectedAnswer: collocation.collocation,
        relatedAnswers: [
          ...collocation.accepted_answers,
          ...(collocation.acceptable_answers ?? []),
        ],
      };

    case EXERCISE_TYPES.MULTIPLE_CHOICE:
      return buildMultipleChoice(base, collocation, wordEntry);

    default:
      return buildExercise(collocation, wordEntry, EXERCISE_TYPES.TRANSLATION);
  }
}

function buildMultipleChoice(base, collocation, wordEntry) {
  const distractors = wordEntry.collocations
    .filter((c) => c.id !== collocation.id)
    .slice(0, 3)
    .map((c) => c.collocation);

  while (distractors.length < 3) {
    distractors.push(`use ${collocation.target_word}`);
  }

  const options = shuffle([collocation.collocation, ...distractors]).slice(0, 4);

  return {
    ...base,
    prompt: collocation.meaning,
    promptLabel: "Choose the most natural collocation",
    options,
    expectedAnswer: collocation.collocation,
  };
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function exerciseTypeLabel(type) {
  const labels = {
    [EXERCISE_TYPES.GAP_FILL]: "Gap fill",
    [EXERCISE_TYPES.TRANSLATION]: "Translation",
    [EXERCISE_TYPES.WORD_COMBO]: "Word combination",
    [EXERCISE_TYPES.CONTEXT]: "Context",
    [EXERCISE_TYPES.FREE_PRODUCTION]: "Free production",
    [EXERCISE_TYPES.MULTIPLE_CHOICE]: "Multiple choice",
  };
  return labels[type] ?? type;
}

export { EXERCISE_PRIORITY };
