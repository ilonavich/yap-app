import {
  COLLOCATION_TYPES,
  FREQUENCY_LEVELS,
} from "../lib/collocation-types";

/**
 * @typedef {Object} Collocation
 * @property {string} id
 * @property {string} collocation
 * @property {string} target_word
 * @property {string} meaning
 * @property {string} part_of_speech
 * @property {string} type
 * @property {string} register
 * @property {string} frequency
 * @property {string} example_sentence
 * @property {string} translation
 * @property {string} difficulty
 * @property {string[]} accepted_answers
 * @property {string[]} acceptable_answers
 * @property {string} [gap_sentence]
 * @property {string} [gap_answer]
 * @property {string} [context_sentence]
 * @property {string} [context_answer]
 * @property {string} [combo_prompt]
 * @property {string} [combo_answer]
 */

/**
 * @typedef {Object} CollocationWord
 * @property {string} id
 * @property {string} word
 * @property {string} translation
 * @property {string} part_of_speech
 * @property {Collocation[]} collocations
 */

/** @type {CollocationWord[]} */
export const collocationWords = [
  {
    id: "decision",
    word: "decision",
    translation: "die Entscheidung",
    part_of_speech: "noun",
    collocations: [
      {
        id: "decision-make-a-decision",
        collocation: "make a decision",
        target_word: "decision",
        meaning: "eine Entscheidung treffen",
        part_of_speech: "verb + noun",
        type: COLLOCATION_TYPES.VERB_NOUN,
        register: "neutral",
        frequency: FREQUENCY_LEVELS.VERY_COMMON,
        example_sentence: "We need to make a decision by Friday.",
        translation: "Wir müssen bis Freitag eine Entscheidung treffen.",
        difficulty: "A2",
        accepted_answers: ["make a decision", "make the decision"],
        acceptable_answers: ["take a decision"],
        gap_sentence: "We need to ___ a decision by Friday.",
        gap_answer: "make",
        context_sentence: "After hours of debate, the team finally ___ a decision.",
        context_answer: "made",
        combo_prompt: "make + ?",
        combo_answer: "decision",
      },
      {
        id: "decision-reach-a-decision",
        collocation: "reach a decision",
        target_word: "decision",
        meaning: "eine Entscheidung erreichen / treffen",
        part_of_speech: "verb + noun",
        type: COLLOCATION_TYPES.VERB_NOUN,
        register: "neutral",
        frequency: FREQUENCY_LEVELS.VERY_COMMON,
        example_sentence:
          "After two hours of discussion, the committee finally reached a decision.",
        translation:
          "Nach zwei Stunden Diskussion traf das Komitee endlich eine Entscheidung.",
        difficulty: "B1",
        accepted_answers: ["reach a decision", "reached a decision", "reach the decision"],
        acceptable_answers: ["come to a decision", "arrive at a decision"],
        gap_sentence: "The board hopes to ___ a decision before the meeting ends.",
        gap_answer: "reach",
        context_sentence:
          "After several hours of discussion, they finally ___ a decision.",
        context_answer: "reached",
        combo_prompt: "reach + ?",
        combo_answer: "decision",
      },
      {
        id: "decision-difficult-decision",
        collocation: "a difficult decision",
        target_word: "decision",
        meaning: "eine schwierige Entscheidung",
        part_of_speech: "adjective + noun",
        type: COLLOCATION_TYPES.ADJECTIVE_NOUN,
        register: "neutral",
        frequency: FREQUENCY_LEVELS.COMMON,
        example_sentence: "Leaving her job was a difficult decision.",
        translation: "Ihren Job zu kündigen war eine schwierige Entscheidung.",
        difficulty: "A2",
        accepted_answers: [
          "a difficult decision",
          "difficult decision",
          "a tough decision",
        ],
        acceptable_answers: ["a hard decision"],
        gap_sentence: "It was ___ decision, but she knew it was right.",
        gap_answer: "a difficult",
        combo_prompt: "difficult + ?",
        combo_answer: "decision",
      },
      {
        id: "decision-informed-decision",
        collocation: "an informed decision",
        target_word: "decision",
        meaning: "eine fundierte Entscheidung",
        part_of_speech: "adjective + noun",
        type: COLLOCATION_TYPES.ADJECTIVE_NOUN,
        register: "neutral",
        frequency: FREQUENCY_LEVELS.COMMON,
        example_sentence: "Make sure you have all the facts before making an informed decision.",
        translation:
          "Stellen Sie sicher, dass Sie alle Fakten haben, bevor Sie eine fundierte Entscheidung treffen.",
        difficulty: "B1",
        accepted_answers: ["an informed decision", "informed decision"],
        acceptable_answers: ["a well-informed decision"],
        gap_sentence: "Patients should be able to make ___ about their treatment.",
        gap_answer: "informed decisions",
        combo_prompt: "informed + ?",
        combo_answer: "decision",
      },
      {
        id: "decision-reverse-a-decision",
        collocation: "reverse a decision",
        target_word: "decision",
        meaning: "eine Entscheidung rückgängig machen",
        part_of_speech: "verb + noun",
        type: COLLOCATION_TYPES.VERB_NOUN,
        register: "formal",
        frequency: FREQUENCY_LEVELS.ADVANCED,
        example_sentence: "The court reversed the earlier decision.",
        translation: "Das Gericht machte die frühere Entscheidung rückgängig.",
        difficulty: "B2",
        accepted_answers: ["reverse a decision", "reverse the decision", "reversed a decision"],
        acceptable_answers: ["overturn a decision", "overturn the decision"],
        gap_sentence: "The judge agreed to ___ the decision on appeal.",
        gap_answer: "reverse",
        combo_prompt: "reverse + ?",
        combo_answer: "decision",
      },
      {
        id: "decision-unanimous-decision",
        collocation: "a unanimous decision",
        target_word: "decision",
        meaning: "eine einstimmige Entscheidung",
        part_of_speech: "adjective + noun",
        type: COLLOCATION_TYPES.ADJECTIVE_NOUN,
        register: "formal",
        frequency: FREQUENCY_LEVELS.ADVANCED,
        example_sentence: "The jury reached a unanimous decision.",
        translation: "Die Jury traf eine einstimmige Entscheidung.",
        difficulty: "B2",
        accepted_answers: ["a unanimous decision", "unanimous decision"],
        acceptable_answers: [],
        gap_sentence: "It was ___ — everyone voted the same way.",
        gap_answer: "a unanimous decision",
        combo_prompt: "unanimous + ?",
        combo_answer: "decision",
      },
    ],
  },
  {
    id: "mistake",
    word: "mistake",
    translation: "der Fehler",
    part_of_speech: "noun",
    collocations: [
      {
        id: "mistake-make-a-mistake",
        collocation: "make a mistake",
        target_word: "mistake",
        meaning: "einen Fehler machen",
        part_of_speech: "verb + noun",
        type: COLLOCATION_TYPES.VERB_NOUN,
        register: "neutral",
        frequency: FREQUENCY_LEVELS.VERY_COMMON,
        example_sentence: "Everyone makes mistakes from time to time.",
        translation: "Jeder macht ab und zu Fehler.",
        difficulty: "A1",
        accepted_answers: ["make a mistake", "make mistakes", "made a mistake"],
        acceptable_answers: [],
        gap_sentence: "Don't worry — we all ___ sometimes.",
        gap_answer: "make mistakes",
        context_sentence: "I think I ___ a mistake on the form.",
        context_answer: "made",
        combo_prompt: "make + ?",
        combo_answer: "mistake",
      },
      {
        id: "mistake-common-mistake",
        collocation: "a common mistake",
        target_word: "mistake",
        meaning: "ein häufiger Fehler",
        part_of_speech: "adjective + noun",
        type: COLLOCATION_TYPES.ADJECTIVE_NOUN,
        register: "neutral",
        frequency: FREQUENCY_LEVELS.COMMON,
        example_sentence: "Mixing up 'du' and 'Sie' is a common mistake for learners.",
        translation: "‚Du‘ und ‚Sie‘ zu verwechseln ist ein häufiger Fehler für Lernende.",
        difficulty: "A2",
        accepted_answers: ["a common mistake", "common mistake"],
        acceptable_answers: ["a typical mistake", "a frequent mistake"],
        gap_sentence: "Using the wrong article is ___ among beginners.",
        gap_answer: "a common mistake",
        combo_prompt: "common + ?",
        combo_answer: "mistake",
      },
      {
        id: "mistake-learn-from-mistakes",
        collocation: "learn from your mistakes",
        target_word: "mistake",
        meaning: "aus Fehlern lernen",
        part_of_speech: "fixed expression",
        type: COLLOCATION_TYPES.FIXED_EXPRESSION,
        register: "neutral",
        frequency: FREQUENCY_LEVELS.COMMON,
        example_sentence: "The best students learn from their mistakes.",
        translation: "Die besten Lernenden lernen aus ihren Fehlern.",
        difficulty: "B1",
        accepted_answers: [
          "learn from your mistakes",
          "learn from mistakes",
          "learn from my mistakes",
        ],
        acceptable_answers: ["learn from our mistakes"],
        gap_sentence: "The important thing is to ___ and move on.",
        gap_answer: "learn from your mistakes",
        combo_prompt: "learn from + ?",
        combo_answer: "mistakes",
      },
    ],
  },
  {
    id: "progress",
    word: "progress",
    translation: "der Fortschritt",
    part_of_speech: "noun",
    collocations: [
      {
        id: "progress-make-progress",
        collocation: "make progress",
        target_word: "progress",
        meaning: "Fortschritte machen",
        part_of_speech: "verb + noun",
        type: COLLOCATION_TYPES.VERB_NOUN,
        register: "neutral",
        frequency: FREQUENCY_LEVELS.VERY_COMMON,
        example_sentence: "You're making good progress with your German.",
        translation: "Du machst gute Fortschritte mit deinem Deutsch.",
        difficulty: "A2",
        accepted_answers: ["make progress", "making progress", "made progress"],
        acceptable_answers: ["make good progress"],
        gap_sentence: "Keep practising — you're really ___!",
        gap_answer: "making progress",
        context_sentence: "After three months, she finally ___ with her speaking.",
        context_answer: "made progress",
        combo_prompt: "make + ?",
        combo_answer: "progress",
      },
      {
        id: "progress-steady-progress",
        collocation: "steady progress",
        target_word: "progress",
        meaning: "stetiger Fortschritt",
        part_of_speech: "adjective + noun",
        type: COLLOCATION_TYPES.ADJECTIVE_NOUN,
        register: "neutral",
        frequency: FREQUENCY_LEVELS.COMMON,
        example_sentence: "The project is making steady progress.",
        translation: "Das Projekt macht stetige Fortschritte.",
        difficulty: "B1",
        accepted_answers: ["steady progress", "make steady progress"],
        acceptable_answers: ["slow but steady progress"],
        gap_sentence: "We're seeing ___ on the new feature.",
        gap_answer: "steady progress",
        combo_prompt: "steady + ?",
        combo_answer: "progress",
      },
      {
        id: "progress-progress-on",
        collocation: "progress on",
        target_word: "progress",
        meaning: "Fortschritt bei / in Bezug auf",
        part_of_speech: "noun + preposition",
        type: COLLOCATION_TYPES.NOUN_NOUN,
        register: "neutral",
        frequency: FREQUENCY_LEVELS.COMMON,
        example_sentence: "Have you made any progress on the report?",
        translation: "Hast du Fortschritte beim Bericht gemacht?",
        difficulty: "B1",
        accepted_answers: ["progress on", "make progress on", "any progress on"],
        acceptable_answers: [],
        gap_sentence: "I'd like an update on our ___ the budget.",
        gap_answer: "progress on",
        combo_prompt: "progress + ?",
        combo_answer: "on",
      },
    ],
  },
  {
    id: "opportunity",
    word: "opportunity",
    translation: "die Gelegenheit",
    part_of_speech: "noun",
    collocations: [
      {
        id: "opportunity-seize-an-opportunity",
        collocation: "seize an opportunity",
        target_word: "opportunity",
        meaning: "eine Gelegenheit ergreifen / nutzen",
        part_of_speech: "verb + noun",
        type: COLLOCATION_TYPES.VERB_NOUN,
        register: "neutral",
        frequency: FREQUENCY_LEVELS.COMMON,
        example_sentence: "When the offer came, she seized the opportunity immediately.",
        translation: "Als das Angebot kam, nutzte sie die Gelegenheit sofort.",
        difficulty: "B1",
        accepted_answers: [
          "seize an opportunity",
          "seize the opportunity",
          "seized an opportunity",
        ],
        acceptable_answers: ["grab an opportunity", "take the opportunity"],
        gap_sentence: "You should ___ while you can.",
        gap_answer: "seize the opportunity",
        combo_prompt: "seize + ?",
        combo_answer: "opportunity",
      },
      {
        id: "opportunity-golden-opportunity",
        collocation: "a golden opportunity",
        target_word: "opportunity",
        meaning: "eine goldene Gelegenheit",
        part_of_speech: "adjective + noun",
        type: COLLOCATION_TYPES.ADJECTIVE_NOUN,
        register: "neutral",
        frequency: FREQUENCY_LEVELS.COMMON,
        example_sentence: "Studying abroad is a golden opportunity to improve your language skills.",
        translation:
          "Im Ausland zu studieren ist eine goldene Gelegenheit, die Sprachkenntnisse zu verbessern.",
        difficulty: "B1",
        accepted_answers: ["a golden opportunity", "golden opportunity"],
        acceptable_answers: ["a great opportunity", "a perfect opportunity"],
        gap_sentence: "This internship is ___ — don't pass it up.",
        gap_answer: "a golden opportunity",
        combo_prompt: "golden + ?",
        combo_answer: "opportunity",
      },
      {
        id: "opportunity-miss-an-opportunity",
        collocation: "miss an opportunity",
        target_word: "opportunity",
        meaning: "eine Gelegenheit verpassen",
        part_of_speech: "verb + noun",
        type: COLLOCATION_TYPES.VERB_NOUN,
        register: "neutral",
        frequency: FREQUENCY_LEVELS.VERY_COMMON,
        example_sentence: "Don't miss this opportunity to practise with native speakers.",
        translation:
          "Verpassen Sie nicht diese Gelegenheit, mit Muttersprachlern zu üben.",
        difficulty: "A2",
        accepted_answers: ["miss an opportunity", "miss the opportunity", "missed an opportunity"],
        acceptable_answers: [],
        gap_sentence: "If you wait too long, you might ___ completely.",
        gap_answer: "miss the opportunity",
        combo_prompt: "miss + ?",
        combo_answer: "opportunity",
      },
    ],
  },
  {
    id: "difference",
    word: "difference",
    translation: "der Unterschied",
    part_of_speech: "noun",
    collocations: [
      {
        id: "difference-make-a-difference",
        collocation: "make a difference",
        target_word: "difference",
        meaning: "einen Unterschied machen / etwas bewirken",
        part_of_speech: "verb + noun",
        type: COLLOCATION_TYPES.VERB_NOUN,
        register: "neutral",
        frequency: FREQUENCY_LEVELS.VERY_COMMON,
        example_sentence: "Even small changes can make a big difference.",
        translation: "Selbst kleine Veränderungen können einen großen Unterschied machen.",
        difficulty: "A2",
        accepted_answers: ["make a difference", "make a big difference", "made a difference"],
        acceptable_answers: ["make the difference"],
        gap_sentence: "Your feedback really ___ to the team.",
        gap_answer: "made a difference",
        context_sentence: "Regular practice can ___ in how fast you improve.",
        context_answer: "make a difference",
        combo_prompt: "make a + ?",
        combo_answer: "difference",
      },
      {
        id: "difference-tell-the-difference",
        collocation: "tell the difference",
        target_word: "difference",
        meaning: "den Unterschied erkennen / merken",
        part_of_speech: "verb + noun",
        type: COLLOCATION_TYPES.VERB_NOUN,
        register: "neutral",
        frequency: FREQUENCY_LEVELS.COMMON,
        example_sentence: "Can you tell the difference between 'du' and 'Sie'?",
        translation: "Kannst du den Unterschied zwischen ‚du‘ und ‚Sie‘ erkennen?",
        difficulty: "B1",
        accepted_answers: ["tell the difference", "tell a difference"],
        acceptable_answers: ["see the difference", "notice the difference"],
        gap_sentence: "It's hard to ___ between the two brands.",
        gap_answer: "tell the difference",
        combo_prompt: "tell the + ?",
        combo_answer: "difference",
      },
      {
        id: "difference-significant-difference",
        collocation: "a significant difference",
        target_word: "difference",
        meaning: "ein bedeutender Unterschied",
        part_of_speech: "adjective + noun",
        type: COLLOCATION_TYPES.ADJECTIVE_NOUN,
        register: "formal",
        frequency: FREQUENCY_LEVELS.ADVANCED,
        example_sentence: "There was a significant difference between the two results.",
        translation: "Es gab einen bedeutenden Unterschied zwischen den beiden Ergebnissen.",
        difficulty: "B2",
        accepted_answers: ["a significant difference", "significant difference"],
        acceptable_answers: ["a notable difference", "a substantial difference"],
        gap_sentence: "The study found ___ in test scores.",
        gap_answer: "a significant difference",
        combo_prompt: "significant + ?",
        combo_answer: "difference",
      },
    ],
  },
];

export function getCollocationWordById(wordId) {
  return collocationWords.find((w) => w.id === wordId) ?? null;
}

export function getCollocationById(collocationId) {
  for (const word of collocationWords) {
    const found = word.collocations.find((c) => c.id === collocationId);
    if (found) return { word, collocation: found };
  }
  return null;
}

export function getAllCollocations() {
  return collocationWords.flatMap((word) =>
    word.collocations.map((c) => ({ ...c, wordEntry: word }))
  );
}

export function findCollocationsForWord(searchWord) {
  const normalized = searchWord.trim().toLowerCase().replace(/^(der|die|das)\s+/i, "");
  const wordEntry = collocationWords.find(
    (w) =>
      w.word.toLowerCase() === normalized ||
      w.translation.toLowerCase().includes(normalized)
  );
  return wordEntry ?? null;
}

export function getCollocationPacks() {
  return collocationWords.map((word) => ({
    id: word.id,
    title: word.word,
    translation: word.translation,
    emoji: "🔗",
    description: `${word.collocations.length} natural word combinations to master.`,
    collocationCount: word.collocations.length,
    collocations: word.collocations,
  }));
}
