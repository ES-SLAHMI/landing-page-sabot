const KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid'];
const STORAGE_KEY = 'mq_utm';

export function readUtm() {
  let stored = {};
  try {
    stored = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || '{}') || {};
  } catch {
    stored = {};
  }

  const params = new URLSearchParams(window.location.search);
  const next = { ...stored };
  let changed = false;

  for (const key of KEYS) {
    const value = params.get(key);
    if (value) {
      next[key] = value.slice(0, 180);
      changed = true;
    }
  }

  if (changed) sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  return next;
}
