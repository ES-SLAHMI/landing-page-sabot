/**
 * Local stand-in for the Apps Script web app. Not used in production.
 * node scripts/dev-webhook.mjs
 */
import { createServer } from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const file = path.join(path.dirname(fileURLToPath(import.meta.url)), '.orders-dev.json');
const COLORS = ['Noir', 'Marron foncé', 'Camel', 'Beige'];
const PORT = 8787;

async function load() {
  try {
    return JSON.parse(await readFile(file, 'utf8'));
  } catch {
    return [];
  }
}

function isPhone(value) {
  const compact = String(value || '').replace(/[\s.-]/g, '');
  return /^0[5-7]\d{8}$/.test(compact) || /^(?:\+212|00212)[5-7]\d{8}$/.test(compact) || /^212[5-7]\d{8}$/.test(compact);
}

const server = createServer(async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }
  if (req.method !== 'POST') {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ ok: false }));
    return;
  }

  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  let data;
  try {
    data = JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    res.writeHead(400, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ ok: false, error: 'JSON' }));
    return;
  }

  const reference = String(data.reference || '');
  const quantity = Number(data.quantity);
  const size = Number(data.size);
  const valid =
    /^MQ-[ABCDEFGHJKLMNPQRSTUVWXYZ23456789]{6}$/.test(reference) &&
    String(data.name || '').trim().length >= 3 &&
    isPhone(data.phone) &&
    String(data.city || '').trim().length >= 2 &&
    String(data.address || '').trim().length >= 5 &&
    COLORS.includes(data.color) &&
    [36, 37, 38, 39, 40, 41].includes(size) &&
    Number.isInteger(quantity) &&
    quantity >= 1 &&
    quantity <= 10;

  if (!valid) {
    res.writeHead(422, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ ok: false, error: 'INVALID' }));
    return;
  }

  await new Promise((resolve) => setTimeout(resolve, 700));
  const orders = await load();
  const existing = orders.find((order) => order.reference === reference);
  const total = 250 * quantity;
  if (!existing) {
    orders.push({ ...data, reference, total, quantity, size, savedAt: new Date().toISOString() });
    await writeFile(file, JSON.stringify(orders, null, 2));
  }

  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ ok: true, reference, total, quantity, color: data.color, size, duplicate: Boolean(existing) }));
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`dev webhook http://127.0.0.1:${PORT}`);
});
