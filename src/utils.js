export function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export function formatDuration(ms) {
  if (ms < 1000) return `${ms.toFixed(0)}ms`;
  return `${(ms / 1000).toFixed(2)}s`;
}

export function average(arr) {
  if (arr.length === 0) return 0;
  return arr.reduce((a, b) => a + b, 0) / arr.length;
}

export function percent(part, total) {
  if (total === 0) return 0;
  return Math.round((part / total) * 100);
}

export function clsBold(text) {
  return `\x1b[1m${text}\x1b[0m`;
}

export function clsCyan(text) {
  return `\x1b[36m${text}\x1b[0m`;
}

export function clsRed(text) {
  return `\x1b[31m${text}\x1b[0m`;
}

export function clsGreen(text) {
  return `\x1b[32m${text}\x1b[0m`;
}

export function clsYellow(text) {
  return `\x1b[33m${text}\x1b[0m`;
}

export function clsDim(text) {
  return `\x1b[2m${text}\x1b[0m`;
}
