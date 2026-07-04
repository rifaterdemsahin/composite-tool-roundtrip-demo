export const narrationScripts = [
  {
    id: 'scene-title',
    text: 'Composite Tool Pattern — Reduce API round-trips with bundled lookups.',
    selector: '#scene-1',
    duration: 4,
  },
  {
    id: 'scene-naive',
    text: 'Naive approach: four sequential round-trips per resolution. Each call separated.',
    selector: '#scene-2',
    duration: 6,
  },
  {
    id: 'scene-resilient',
    text: 'Resilient architecture: single composite tool bundles customer and order data.',
    selector: '#scene-3',
    duration: 6,
  },
  {
    id: 'scene-metrics',
    text: 'Results: round-trips drop, coordinator overhead eliminated, input tokens slashed.',
    selector: '#scene-4',
    duration: 5,
  },
  {
    id: 'intro-how',
    text: 'What: composite tools bundle common dependency pairs into one call.',
    selector: '#step-how',
    duration: 4,
  },
  {
    id: 'intro-why',
    text: 'Why: model reasoning chains prefer single resolution paths over sequential branching.',
    selector: '#step-why',
    duration: 4,
  },
  {
    id: 'intro-benefits',
    text: 'Result: lower cost, lower latency, fewer coordinator interventions.',
    selector: '#step-benefits',
    duration: 4,
  },
];

export function speakScript(script) {
  return new Promise((resolve) => {
    if (!window.speechSynthesis) {
      console.warn('Web Speech API not available');
      resolve();
      return;
    }
    const utterance = new SpeechSynthesisUtterance(script.text);
    utterance.rate = 0.92;
    utterance.pitch = 1.0;
    utterance.volume = 1.0;
    utterance.onend = resolve;
    utterance.onerror = resolve;
    window.speechSynthesis.speak(utterance);
  });
}

export function getScriptById(id) {
  return narrationScripts.find(s => s.id === id) || null;
}
