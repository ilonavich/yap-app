export function isSpeechSupported() {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

export function speakGerman(text, { rate = 0.85, onStart, onEnd, onError } = {}) {
  if (!isSpeechSupported() || !text?.trim()) return false;

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text.trim());
  utterance.lang = "de-DE";
  utterance.rate = rate;

  const voices = window.speechSynthesis.getVoices();
  const germanVoice =
    voices.find((v) => v.lang.startsWith("de-DE")) ||
    voices.find((v) => v.lang.startsWith("de"));

  if (germanVoice) utterance.voice = germanVoice;

  if (onStart) utterance.onstart = onStart;
  if (onEnd) utterance.onend = onEnd;
  if (onError) utterance.onerror = onError;

  window.speechSynthesis.speak(utterance);
  return true;
}

export function stopSpeaking() {
  if (isSpeechSupported()) window.speechSynthesis.cancel();
}
