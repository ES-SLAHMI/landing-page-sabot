const ATTEMPT_KEY = 'mq_attempt';
const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

function makeReference() {
  const bytes = crypto.getRandomValues(new Uint8Array(6));
  let reference = 'MQ-';
  for (const byte of bytes) reference += ALPHABET[byte % ALPHABET.length];
  return reference;
}

export function getAttempt() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(ATTEMPT_KEY) || 'null');
    if (saved?.reference && /^MQ-[ABCDEFGHJKLMNPQRSTUVWXYZ23456789]{6}$/.test(saved.reference)) {
      return saved;
    }
  } catch {
    /* create a new attempt */
  }
  const attempt = { reference: makeReference() };
  sessionStorage.setItem(ATTEMPT_KEY, JSON.stringify(attempt));
  return attempt;
}

export function clearAttempt() {
  sessionStorage.removeItem(ATTEMPT_KEY);
}

export async function submitOrder(payload) {
  const url = import.meta.env.VITE_ORDERS_WEBHOOK_URL;
  if (!url) {
    const error = new Error('WEBHOOK_MISSING');
    error.code = 'WEBHOOK_MISSING';
    throw error;
  }

  let response;
  try {
    response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload),
    });
  } catch {
    const error = new Error('NETWORK');
    error.code = 'NETWORK';
    throw error;
  }

  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok || !data || data.ok !== true || !data.reference) {
    const error = new Error('SAVE_FAILED');
    error.code = 'SAVE_FAILED';
    throw error;
  }

  return data;
}

export function saveErrorMessage(code) {
  if (code === 'WEBHOOK_MISSING') {
    return "L'enregistrement des commandes n'est pas encore activé. Votre commande n'a pas été enregistrée.";
  }
  if (code === 'NETWORK') {
    return "La connexion a échoué. Votre commande n'a pas été enregistrée. Vous pouvez réessayer.";
  }
  return "Nous n'avons pas pu confirmer l'enregistrement. Votre commande n'est pas confirmée. Réessayez.";
}
