import { ANSWER_QUALITY } from "./collocation-types";

function normalize(text) {
  return text
    .trim()
    .toLowerCase()
    .replace(/[.,!?;:'"]/g, "")
    .replace(/\s+/g, " ");
}

function levenshtein(a, b) {
  const matrix = Array.from({ length: b.length + 1 }, (_, i) => [i]);
  for (let j = 0; j <= a.length; j++) matrix[0][j] = j;
  for (let i = 1; i <= b.length; i++) {
    for (let j = 1; j <= a.length; j++) {
      matrix[i][j] =
        b[i - 1] === a[j - 1]
          ? matrix[i - 1][j - 1]
          : Math.min(matrix[i - 1][j - 1] + 1, matrix[i][j - 1] + 1, matrix[i - 1][j] + 1);
    }
  }
  return matrix[b.length][a.length];
}

function similarity(a, b) {
  const na = normalize(a);
  const nb = normalize(b);
  if (na === nb) return 1;
  if (!na || !nb) return 0;
  const maxLen = Math.max(na.length, nb.length);
  return 1 - levenshtein(na, nb) / maxLen;
}

function matchesAny(input, candidates) {
  const n = normalize(input);
  return candidates.some((c) => {
    const nc = normalize(c);
    return n === nc || n.includes(nc) || nc.includes(n);
  });
}

/**
 * Evaluate a user answer against a collocation item.
 * @returns {{ quality: string, feedback: string, matchedAnswer?: string }}
 */
export function evaluateAnswer(userInput, collocation, exerciseType, wordCollocations = []) {
  const input = userInput.trim();
  if (!input) {
    return {
      quality: ANSWER_QUALITY.WRONG,
      feedback: "Please enter an answer.",
    };
  }

  const {
    accepted_answers = [],
    acceptable_answers = [],
    collocation: primary,
    gap_answer,
    context_answer,
    combo_answer,
    meaning,
  } = collocation;

  let expectedPrimary = primary;
  if (exerciseType === "gap_fill" && gap_answer) expectedPrimary = gap_answer;
  if (exerciseType === "context" && context_answer) expectedPrimary = context_answer;
  if (exerciseType === "word_combo" && combo_answer) expectedPrimary = combo_answer;
  if (exerciseType === "translation") expectedPrimary = primary;

  if (matchesAny(input, accepted_answers) || normalize(input) === normalize(expectedPrimary)) {
    return {
      quality: ANSWER_QUALITY.NATURAL,
      feedback: "Correct — natural and idiomatic.",
      matchedAnswer: primary,
    };
  }

  if (matchesAny(input, acceptable_answers)) {
    return {
      quality: ANSWER_QUALITY.ACCEPTABLE,
      feedback: "Correct, but less common than the most natural option.",
      matchedAnswer: primary,
    };
  }

  if (exerciseType === "free_production") {
    const pools =
      wordCollocations.length > 0 ? wordCollocations : [collocation];
    for (const c of pools) {
      const allAccepted = [...(c.accepted_answers ?? []), ...(c.acceptable_answers ?? [])];
      if (matchesAny(input, allAccepted)) {
        const isPrimary = c.id === collocation.id;
        return {
          quality: isPrimary ? ANSWER_QUALITY.NATURAL : ANSWER_QUALITY.ACCEPTABLE,
          feedback: isPrimary
            ? "Correct — natural and idiomatic."
            : "Correct — another natural collocation with this word.",
          matchedAnswer: c.collocation,
        };
      }
    }

    const allAnswers = pools.flatMap((c) => [
      ...(c.accepted_answers ?? []),
      ...(c.acceptable_answers ?? []),
    ]);
    const sim = Math.max(...allAnswers.map((a) => similarity(input, a)), 0);
    if (sim >= 0.85) {
      return {
        quality: ANSWER_QUALITY.ACCEPTABLE,
        feedback: "Close — acceptable collocation.",
        matchedAnswer: primary,
      };
    }
    if (sim >= 0.6) {
      return {
        quality: ANSWER_QUALITY.UNNATURAL,
        feedback: "Grammatically possible, but this combination sounds unnatural.",
        matchedAnswer: primary,
      };
    }
  } else {
    const sim = similarity(input, expectedPrimary);
    if (sim >= 0.8) {
      return {
        quality: ANSWER_QUALITY.ACCEPTABLE,
        feedback: "Almost — minor spelling difference, but accepted.",
        matchedAnswer: expectedPrimary,
      };
    }
  }

  if (exerciseType === "translation" && matchesAny(input, [meaning])) {
    return {
      quality: ANSWER_QUALITY.NATURAL,
      feedback: "Correct translation.",
      matchedAnswer: primary,
    };
  }

  return {
    quality: ANSWER_QUALITY.WRONG,
    feedback: `Not quite. Expected something like: "${expectedPrimary}"`,
    matchedAnswer: expectedPrimary,
  };
}

export function qualityLabel(quality) {
  switch (quality) {
    case ANSWER_QUALITY.NATURAL:
      return { text: "Natural", color: "emerald" };
    case ANSWER_QUALITY.ACCEPTABLE:
      return { text: "Acceptable", color: "amber" };
    case ANSWER_QUALITY.UNNATURAL:
      return { text: "Unnatural", color: "orange" };
    default:
      return { text: "Incorrect", color: "red" };
  }
}
