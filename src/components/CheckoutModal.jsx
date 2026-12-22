import { useEffect, useRef, useState } from 'react';
import { X, CheckCircle2, MessageCircle } from 'lucide-react';
import { whatsappOrderUrl, openWhatsApp, newOrderId } from '../data/content.js';

const deviceOptions = ['Smart TV', 'Amazon Fire TV Stick', 'Android box', 'Apple TV', 'Telefoon of tablet', 'MAG box', 'Computer'];

export default function CheckoutModal({ selection, onClose }) {
  const { plan, price } = selection;
  const [form, setForm] = useState({ name: '', email: '', device: deviceOptions[0], note: '' });
  const [done, setDone] = useState(false);
  const [orderId] = useState(newOrderId);
  const orderUrl = () => whatsappOrderUrl({ orderId, plan, price, ...form });
  const firstField = useRef(null);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    firstField.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const input = 'mt-1 w-full rounded-md border border-white/10 bg-ink-950 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none';

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4 backdrop-blur-sm" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-modal="true" aria-labelledby="checkout-title" className="animate-modal-in w-full max-w-md rounded-2xl border border-white/10 bg-ink-900 shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <h2 id="checkout-title" className="text-lg font-bold">{done ? 'WhatsApp is geopend' : 'Rond uw bestelling af'}</h2>
          <button onClick={onClose} aria-label="Sluiten" className="cursor-pointer rounded p-1 text-zinc-400 hover:bg-white/5 hover:text-white">
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="px-6 py-5">
          <div className="flex items-center justify-between rounded-lg bg-brand-500/10 p-4 ring-1 ring-brand-500/40">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-brand-400">{plan.tier}</p>
              <p className="font-bold">{plan.duration}{plan.bonus ? ` · ${plan.bonus}` : ''}</p>
            </div>
            <p className="text-2xl font-extrabold">€{price}</p>
          </div>

          {done ? (
            <div className="py-8 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-400" />
              <p className="mt-4 font-semibold">Bestelnummer {orderId}</p>
              <p className="mt-1 font-semibold">Bedankt, {form.name.split(' ')[0] || 'klant'}!</p>
              <p className="mt-1 text-sm text-zinc-400">
                Verstuur het klaargezette bericht in WhatsApp. Wij sturen u daar de betaalgegevens en daarna uw inloggegevens.
              </p>
              <a href={orderUrl()} target="_blank" rel="noopener noreferrer" className="mt-6 block w-full rounded-md border border-white/20 py-3 text-center text-sm font-semibold hover:bg-white/5">
                WhatsApp niet geopend? Klik hier
              </a>
              <button onClick={onClose} className="btn-red mt-3 w-full">Sluiten</button>
            </div>
          ) : (
            <form onSubmit={(e) => {
              e.preventDefault();
              openWhatsApp(orderUrl());
              setDone(true);
            }} className="mt-5 space-y-4">
              <label className="block">
                <span className="text-sm text-zinc-300">Volledige naam</span>
                <input ref={firstField} required value={form.name} onChange={update('name')} className={input} />
              </label>
              <label className="block">
                <span className="text-sm text-zinc-300">E-mailadres</span>
                <input required type="email" value={form.email} onChange={update('email')} className={input} />
              </label>
              <label className="block">
                <span className="text-sm text-zinc-300">Apparaat</span>
                <select value={form.device} onChange={update('device')} className={input}>
                  {deviceOptions.map((d) => <option key={d}>{d}</option>)}
                </select>
              </label>
              <label className="block">
                <span className="text-sm text-zinc-300">Opmerking (optioneel)</span>
                <textarea rows={2} value={form.note} onChange={update('note')} className={input} />
              </label>
              <button type="submit" className="btn-red flex w-full items-center justify-center gap-2 py-3">
                <MessageCircle className="h-5 w-5" /> Bestellen via WhatsApp
              </button>
              <p className="text-center text-xs text-zinc-500">
                U wordt doorgestuurd naar WhatsApp met uw bestelling al ingevuld.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
