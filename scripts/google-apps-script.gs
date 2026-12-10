/**
 * Maroc Qualité — enregistrement des commandes COD.
 *
 * 1. Créez une feuille Google nommée « Commandes » (ou laissez le script la créer).
 * 2. Extensions > Apps Script, collez ce fichier, enregistrez.
 * 3. Déployer > Nouveau déploiement > Application Web.
 *    Exécuter en tant que : Moi.
 *    Qui a accès : Tout le monde.
 * 4. Copiez l'URL dans VITE_ORDERS_WEBHOOK_URL.
 *
 * Le site n'affiche une confirmation que si cette URL répond { ok: true, reference }.
 */

var HEADERS = [
  'Référence',
  'Date',
  'Nom',
  'Téléphone',
  'Ville',
  'Adresse',
  'Coloris',
  'Pointure',
  'Quantité',
  'Prix unitaire (DH)',
  'Total (DH)',
  'Livraison',
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
  'fbclid',
];

var COLORS = ['Noir', 'Marron foncé', 'Camel', 'Beige'];
var UNIT_PRICE = 250;

function doGet() {
  return json_({ ok: true, service: 'maroc-qualite-commandes' });
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);
  } catch (err) {
    return json_({ ok: false, error: 'BUSY' });
  }
  try {
    return handlePost_(e);
  } catch (err) {
    return json_({ ok: false, error: 'SERVER' });
  } finally {
    lock.releaseLock();
  }
}

function handlePost_(e) {
  var raw = e && e.postData && e.postData.contents ? e.postData.contents : '';
  var data;
  try {
    data = JSON.parse(raw);
  } catch (err) {
    return json_({ ok: false, error: 'JSON' });
  }

  var reference = String(data.reference || '');
  if (!/^MQ-[ABCDEFGHJKLMNPQRSTUVWXYZ23456789]{6}$/.test(reference)) {
    return json_({ ok: false, error: 'REFERENCE' });
  }

  var name = clip_(data.name, 80);
  var phone = clip_(data.phone, 20);
  var city = clip_(data.city, 60);
  var address = clip_(data.address, 200);
  var color = String(data.color || '');
  var size = Number(data.size);
  var quantity = Number(data.quantity);

  if (name.length < 3 || !isPhone_(phone) || city.length < 2 || address.length < 5) {
    return json_({ ok: false, error: 'FIELDS' });
  }
  if (COLORS.indexOf(color) === -1) return json_({ ok: false, error: 'COLOR' });
  if ([36, 37, 38, 39, 40, 41].indexOf(size) === -1) return json_({ ok: false, error: 'SIZE' });
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 10) {
    return json_({ ok: false, error: 'QTY' });
  }

  var sheet = getSheet_();
  var existing = findRow_(sheet, reference);
  var total = UNIT_PRICE * quantity;
  if (existing) {
    return json_({
      ok: true,
      reference: reference,
      duplicate: true,
      total: total,
      quantity: quantity,
      color: color,
      size: size,
    });
  }

  var stamp = Utilities.formatDate(new Date(), 'Africa/Casablanca', 'yyyy-MM-dd HH:mm:ss');
  sheet.appendRow([
    reference,
    stamp,
    safe_(name),
    safe_(phone),
    safe_(city),
    safe_(address),
    color,
    size,
    quantity,
    UNIT_PRICE,
    total,
    'Incluse',
    clip_(data.utm_source, 180),
    clip_(data.utm_medium, 180),
    clip_(data.utm_campaign, 180),
    clip_(data.utm_content, 180),
    clip_(data.utm_term, 180),
    clip_(data.fbclid, 180),
  ]);

  return json_({
    ok: true,
    reference: reference,
    total: total,
    quantity: quantity,
    color: color,
    size: size,
  });
}

function getSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('Commandes');
  if (!sheet) sheet = ss.insertSheet('Commandes');
  if (sheet.getLastRow() === 0 || !sheet.getRange(1, 1).getValue()) {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function findRow_(sheet, reference) {
  var last = sheet.getLastRow();
  if (last < 2) return 0;
  var values = sheet.getRange(2, 1, last - 1, 1).getValues();
  for (var i = 0; i < values.length; i++) {
    if (String(values[i][0]) === reference) return i + 2;
  }
  return 0;
}

function isPhone_(value) {
  var compact = String(value || '').replace(/[\s.-]/g, '');
  return /^0[5-7]\d{8}$/.test(compact) || /^(?:\+212|00212)[5-7]\d{8}$/.test(compact) || /^212[5-7]\d{8}$/.test(compact);
}

function clip_(value, max) {
  return String(value == null ? '' : value).trim().slice(0, max);
}

function safe_(value) {
  var text = String(value || '');
  if (/^[=+\-@]/.test(text)) return "'" + text;
  return text;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
