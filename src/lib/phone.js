export function isMoroccanPhone(value) {
  const compact = String(value ?? '').replace(/[\s.-]/g, '');
  if (/^0[5-7]\d{8}$/.test(compact)) return true;
  if (/^(?:\+212|00212)[5-7]\d{8}$/.test(compact)) return true;
  if (/^212[5-7]\d{8}$/.test(compact)) return true;
  return false;
}
