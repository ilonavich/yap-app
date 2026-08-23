const NATURAL_VOICE_HINTS = [
  /^google deutsch$/i,
  /google.*deutsch/i,
  /microsoft.*katja.*online/i,
  /microsoft.*katja/i,
  /serena/i,
  /helena.*enhanced/i,
  /helena/i,
  /anna.*premium/i,
  /anna/i,
  /amélie/i,
  /amelie/i,
  /neural/i,
  /natural/i,
  /wavenet/i,
  /premium/i,
];

const YOUNG_VOICE_HINTS = [
  /serena/i,
  /helena/i,
  /anna/i,
  /amélie/i,
  /amelie/i,
  /katja/i,
  /petra/i,
  /leni/i,
  /marlene/i,
];

const ROBOTIC_VOICE_HINTS = [
  /espeak/i,
  /festival/i,
  /mbrola/i,
  /pico/i,
  /compact/i,
  /super-compact/i,
];

const OLD_VOICE_HINTS = [/markus/i, /stefan/i, /conrad/i, /hans/i, /standard/i, /klatt/i];

let preferredGermanVoice = null;

function scoreVoice(voice) {
  const name = voice.name;
  const lang = voice.lang.toLowerCase();

  if (!lang.startsWith("de")) return -1;

  let score = 0;

  if (lang.startsWith("de-de")) score += 15;
  else if (lang.startsWith("de-at") || lang.startsWith("de-ch")) score += 8;
  else score += 4;

  // Cloud voices (e.g. Google Deutsch in Chrome) sound much more human.
  if (!voice.localService) score += 35;

  for (const pattern of NATURAL_VOICE_HINTS) {
    if (pattern.test(name)) score += 28;
  }

  for (const pattern of YOUNG_VOICE_HINTS) {
    if (pattern.test(name)) score += 14;
  }

  for (const pattern of ROBOTIC_VOICE_HINTS) {
    if (pattern.test(name)) score -= 60;
  }

  for (const pattern of OLD_VOICE_HINTS) {
    if (pattern.test(name)) score -= 18;
  }

  if (voice.default && score < 45) score -= 12;

  return score;
}

export function pickFriendlyGermanVoice(voices = []) {
  const ranked = voices
    .map((voice) => ({ voice, score: scoreVoice(voice) }))
    .filter((entry) => entry.score >= 0)
    .sort((a, b) => b.score - a.score);

  return ranked[0]?.voice ?? null;
}

function refreshPreferredVoice() {
  if (!isSpeechSupported()) return null;

  const voices = window.speechSynthesis.getVoices();
  if (voices.length === 0) return preferredGermanVoice;

  preferredGermanVoice = pickFriendlyGermanVoice(voices);
  return preferredGermanVoice;
}

export function isSpeechSupported() {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

export function initSpeechVoices() {
  if (!isSpeechSupported()) return;

  refreshPreferredVoice();
  window.speechSynthesis.getVoices();

  window.speechSynthesis.onvoiceschanged = () => {
    refreshPreferredVoice();
  };
}

export function getPreferredGermanVoice() {
  refreshPreferredVoice();
  return preferredGermanVoice;
}

export function speakGerman(
  text,
  { rate = 0.96, pitch = 1.12, onStart, onEnd, onError } = {}
) {
  if (!isSpeechSupported() || !text?.trim()) return false;

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text.trim());
  utterance.lang = "de-DE";
  utterance.rate = rate;
  utterance.pitch = pitch;
  utterance.volume = 1;

  const voice = getPreferredGermanVoice();

  if (voice) {
    utterance.voice = voice;
    utterance.lang = voice.lang || "de-DE";
  }

  if (onStart) utterance.onstart = onStart;
  if (onEnd) utterance.onend = onEnd;
  if (onError) utterance.onerror = onError;

  window.speechSynthesis.speak(utterance);
  return true;
}

export function stopSpeaking() {
  if (isSpeechSupported()) window.speechSynthesis.cancel();
}
