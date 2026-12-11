import { useRef, useState } from 'react';
import { COLORS, colorById, formatDh, MAX_QTY, PRICE, SIZES } from '../content/product.js';
import Photo from './Photo.jsx';
import { isMoroccanPhone } from '../lib/phone.js';
import { clearAttempt, getAttempt, saveErrorMessage, submitOrder } from '../lib/orders.js';
import { trackPurchase } from '../lib/pixel.js';
import { scrollToId } from '../lib/scroll.js';
import WhatsAppLink from './WhatsAppLink.jsx';
import { readUtm } from '../lib/utm.js';

const EMPTY = { name: '', phone: '', city: '', address: '' };

export default function OrderForm({ colorId, size, qty, onColor, onSize, onQty, onResetSelection, onConfirmed }) {
  const [fields, setFields] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [saveError, setSaveError] = useState('');
  const [receipt, setReceipt] = useState(null);
  const lock = useRef(false);

  const color = colorById(colorId);
  const total = PRICE * qty;

  function update(event) {
    const { name, value } = event.target;
    setFields((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: '' }));
  }

  async function onSubmit(event) {
    event.preventDefault();
    if (lock.current || status === 'saving') return;

    const next = {};
    if (!color) next.color = 'Choisissez un coloris.';
    if (!size) next.size = 'Choisissez une pointure.';
    if (fields.name.trim().length < 3) next.name = 'Indiquez votre nom complet.';
    if (!isMoroccanPhone(fields.phone)) next.phone = 'Indiquez un numéro valide, par exemple 06 12 34 56 78.';
    if (fields.city.trim().length < 2) next.city = 'Indiquez votre ville.';
    if (fields.address.trim().length < 5) next.address = 'Indiquez l’adresse de livraison.';
    setErrors(next);

    if (Object.keys(next).length) {
      if (next.color) scrollToId('coloris');
      else if (next.size) scrollToId('pointure');
      else document.getElementById(Object.keys(next)[0])?.focus();
      return;
    }

    lock.current = true;
    setStatus('saving');
    setSaveError('');
    const attempt = getAttempt();
    const utm = readUtm();

    try {
      const result = await submitOrder({
        reference: attempt.reference,
        name: fields.name.trim(),
        phone: fields.phone.trim(),
        city: fields.city.trim(),
        address: fields.address.trim(),
        color: color.label,
        size,
        quantity: qty,
        unitPrice: PRICE,
        total,
        utm_source: utm.utm_source || '',
        utm_medium: utm.utm_medium || '',
        utm_campaign: utm.utm_campaign || '',
        utm_content: utm.utm_content || '',
        utm_term: utm.utm_term || '',
        fbclid: utm.fbclid || '',
      });
      clearAttempt();
      setReceipt(result);
      setStatus('done');
      onConfirmed?.();
      trackPurchase({
        reference: result.reference,
        value: result.total,
        quantity: result.quantity,
      });
      scrollToId('commander');
    } catch (error) {
      setStatus('error');
      setSaveError(saveErrorMessage(error.code));
    } finally {
      lock.current = false;
    }
  }

  function another() {
    setReceipt(null);
    setStatus('idle');
    setFields(EMPTY);
    setErrors({});
    onResetSelection();
    onQty(1);
  }

  if (status === 'done' && receipt) {
    return (
      <section className="order" id="commander" aria-labelledby="order-title">
        <div className="confirmation">
          <p className="index">Commande enregistrée</p>
          <h2 id="order-title">Merci. Votre commande est confirmée.</h2>
          <p className="reference">
            Référence <strong>{receipt.reference}</strong>
          </p>
          <dl className="summary">
            <div>
              <dt>Coloris</dt>
              <dd>{receipt.color}</dd>
            </div>
            <div>
              <dt>Pointure</dt>
              <dd>{receipt.size}</dd>
            </div>
            <div>
              <dt>Quantité</dt>
              <dd>{receipt.quantity}</dd>
            </div>
            <div>
              <dt>Livraison</dt>
              <dd>Incluse</dd>
            </div>
            <div>
              <dt>Total</dt>
              <dd>{formatDh(receipt.total)}</dd>
            </div>
          </dl>
          <p>Vous payez à la livraison. Aucun paiement n’est demandé maintenant. Conservez la référence.</p>
          <button type="button" className="btn btn-light" onClick={another}>
            Passer une autre commande
          </button>
          <WhatsAppLink>Écrire sur WhatsApp</WhatsAppLink>
        </div>
      </section>
    );
  }

  return (
    <section className="order" id="commander" aria-labelledby="order-title">
      <div className="order-layout">
        <div className="order-intro">
          <p className="index">04 — Commande</p>
          <h2 id="order-title">Votre paire.</h2>
          <p>Choisissez le coloris et la pointure, puis remplissez le formulaire. Vous payez en espèces à la réception.</p>
          <div className="order-choice" id="coloris">
            <p className="order-choice-label">Coloris</p>
            <div className="order-colors" role="group" aria-label="Coloris">
              {COLORS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="order-color"
                  aria-pressed={item.id === colorId}
                  onClick={() => {
                    onColor(item.id);
                    setErrors((current) => ({ ...current, color: '' }));
                  }}
                >
                  <Photo webp={item.webp} src={item.image} alt="" />
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
            {errors.color ? <p className="field-error">{errors.color}</p> : null}
          </div>
          <div className="order-choice sizes" id="pointure">
            <p className="order-choice-label">Pointure</p>
            <div className="size-list" role="group" aria-label="Pointure">
              {SIZES.map((value) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={size === value}
                  onClick={() => {
                    onSize(value);
                    setErrors((current) => ({ ...current, size: '' }));
                  }}
                >
                  {value}
                </button>
              ))}
            </div>
            {errors.size ? <p className="field-error">{errors.size}</p> : null}
          </div>
          <dl className="summary">
            <div>
              <dt>Modèle</dt>
              <dd>Sabot à boucle</dd>
            </div>
            <div>
              <dt>Coloris</dt>
              <dd>{color ? color.label : 'À choisir'}</dd>
            </div>
            <div>
              <dt>Pointure</dt>
              <dd>{size || 'À choisir'}</dd>
            </div>
            <div>
              <dt>Prix</dt>
              <dd>{formatDh(PRICE)} / paire</dd>
            </div>
            <div>
              <dt>Livraison</dt>
              <dd>Incluse</dd>
            </div>
            <div>
              <dt>Quantité</dt>
              <dd>
                <span className="qty">
                  <button type="button" onClick={() => onQty(Math.max(1, qty - 1))} disabled={qty <= 1} aria-label="Diminuer la quantité">
                    −
                  </button>
                  <span>{qty}</span>
                  <button
                    type="button"
                    onClick={() => onQty(Math.min(MAX_QTY, qty + 1))}
                    disabled={qty >= MAX_QTY}
                    aria-label="Augmenter la quantité"
                  >
                    +
                  </button>
                </span>
              </dd>
            </div>
            <div className="summary-total">
              <dt>Total</dt>
              <dd>{formatDh(total)}</dd>
            </div>
          </dl>
        </div>

        <form className="order-form" noValidate onSubmit={onSubmit}>
          {saveError ? (
            <div className="form-alert" role="alert">
              <p>{saveError}</p>
            </div>
          ) : null}

          <label htmlFor="name">
            Nom complet
            <input id="name" name="name" autoComplete="name" value={fields.name} onChange={update} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'name-error' : undefined} />
          </label>
          {errors.name ? <p id="name-error" className="field-error">{errors.name}</p> : null}

          <label htmlFor="phone">
            Téléphone
            <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="06 12 34 56 78" value={fields.phone} onChange={update} aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? 'phone-error' : undefined} />
          </label>
          {errors.phone ? <p id="phone-error" className="field-error">{errors.phone}</p> : null}

          <label htmlFor="city">
            Ville
            <input id="city" name="city" autoComplete="address-level2" value={fields.city} onChange={update} aria-invalid={Boolean(errors.city)} aria-describedby={errors.city ? 'city-error' : undefined} />
          </label>
          {errors.city ? <p id="city-error" className="field-error">{errors.city}</p> : null}

          <label htmlFor="address">
            Adresse de livraison
            <textarea id="address" name="address" rows="3" autoComplete="street-address" value={fields.address} onChange={update} aria-invalid={Boolean(errors.address)} aria-describedby={errors.address ? 'address-error' : undefined} />
          </label>
          {errors.address ? <p id="address-error" className="field-error">{errors.address}</p> : null}

          <button className="btn btn-light" type="submit" disabled={status === 'saving'} aria-busy={status === 'saving'}>
            {status === 'saving' ? 'Enregistrement…' : 'Confirmer ma commande'}
          </button>
          <WhatsAppLink>Écrire sur WhatsApp</WhatsAppLink>
        </form>
      </div>
    </section>
  );
}
