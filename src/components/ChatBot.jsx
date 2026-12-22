import { useEffect, useRef, useState } from 'react';
import { ArrowRight, MessageCircle, X } from 'lucide-react';
import SmartLink from './SmartLink.jsx';
import { faqAccordion, whatsappOrderUrl, whatsappUrl } from '../data/content.js';
import { standardPlans, ultraPlans } from '../data/plans.js';

// Rule-based support bot: no backend, no AI. It answers from the site's own data
// (plans, FAQ, guides) and hands everything else to WhatsApp.

const MENU = [
  { label: '🎁 24u Gratis Proefperiode aanvragen', intent: 'trial' },
  { label: '💰 Prijzen & Pakketten', intent: 'prices' },
  { label: '📺 Hoe installeren op Smart TV?', intent: 'install' },
  { label: '💬 Direct contact via WhatsApp', intent: 'contact' },
];

const planLabel = (p) => `${p.tier} · ${p.duration}${p.bonus ? ` (${p.bonus})` : ''} · €${p.price}`;

const REPLIES = {
  trial: () => ({
    text: 'Leuk dat je Omni IPTV wilt testen! Je proefperiode van 24 uur vraag je aan via WhatsApp. Laat ons weten op welk apparaat je kijkt, dan sturen we je de testgegevens.',
    actions: [{ label: 'Proefperiode aanvragen via WhatsApp', href: whatsappUrl('Hallo Omni IPTV, ik wil graag een gratis proefperiode van 24 uur aanvragen. Mijn apparaat is: ') }],
  }),
  prices: () => ({
    text: 'Dit zijn onze pakketten. Kies er een om direct via WhatsApp te bestellen:',
    actions: [
      ...[...standardPlans, ...ultraPlans].map((p) => ({ label: planLabel(p), href: whatsappOrderUrl({ plan: p, price: p.price }) })),
      { label: 'Alle pakketten bekijken', href: '/#pricing' },
    ],
  }),
  install: () => ({
    text: 'Op de meeste Smart TV’s werkt het zo:\n1. Installeer een IPTV-app (bijv. IBO Player of Smarters) uit de app store van je tv.\n2. Open de app en noteer het MAC-adres of de code.\n3. Stuur ons die code, of vul je inloggegevens in de app in.\n4. Herstart de app en je zenders staan klaar.\nKies je merk voor een volledige handleiding:',
    actions: [
      { label: 'Sony Smart TV', href: '/blog/iptv-sony-smart-tv' },
      { label: 'Philips Smart TV', href: '/blog/iptv-philips-smart-tv' },
      { label: 'Fire TV Stick', href: '/blog/iptv-fire-tv-stick' },
      { label: 'Hulp nodig? WhatsApp ons', href: whatsappUrl('Hallo Omni IPTV, ik heb hulp nodig bij het installeren op mijn Smart TV. Mijn merk is: ') },
    ],
  }),
  contact: () => ({
    text: 'Je kunt ons 24/7 bereiken via WhatsApp. Meestal reageren we binnen een paar minuten.',
    actions: [{ label: 'Open WhatsApp', href: whatsappUrl('Hallo Omni IPTV, ik heb een vraag: ') }],
  }),
  fallback: () => ({
    text: 'Daar heb ik niet direct een antwoord op. Een medewerker helpt je graag verder via WhatsApp, of kies een van de opties hieronder.',
    actions: [{ label: 'Stel je vraag via WhatsApp', href: whatsappUrl('Hallo Omni IPTV, ik heb een vraag: ') }],
    menu: true,
  }),
};

const INTENT_WORDS = {
  trial: ['proef', 'test', 'gratis', 'trial', 'uitproberen'],
  prices: ['prijs', 'prijzen', 'kost', 'kosten', 'pakket', 'pakketten', 'abonnement', 'euro', '€', 'goedkoop', 'bestellen', 'kopen'],
  install: ['install', 'smart tv', 'samsung', 'lg', 'sony', 'philips', 'fire', 'firestick', 'app', 'instellen'],
  contact: ['whatsapp', 'contact', 'medewerker', 'mens', 'bellen'],
};

const normalize = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const words = (s) => normalize(s).split(/[^a-z0-9€]+/).filter((w) => w.length > 2);

function answer(input) {
  const text = normalize(input);
  // 1. A question that closely matches a FAQ entry gets that answer.
  const asked = new Set(words(input));
  let best = null;
  let bestScore = 0;
  for (const f of faqAccordion) {
    const score = words(f.q).filter((w) => asked.has(w)).length;
    if (score > bestScore) { best = f; bestScore = score; }
  }
  if (best && bestScore >= 2) return { text: best.a, actions: [{ label: 'Meer vragen via WhatsApp', href: whatsappUrl(`Hallo Omni IPTV, ${input}`) }] };
  // 2. Otherwise, keyword intents.
  for (const [intent, list] of Object.entries(INTENT_WORDS)) {
    if (list.some((w) => text.includes(w))) return REPLIES[intent]();
  }
  // 3. A single FAQ keyword hit is better than nothing.
  if (best && bestScore === 1) return { text: best.a };
  return REPLIES.fallback();
}

const GREETING = { from: 'bot', text: 'Hoi! 👋 Hoe kunnen we je helpen? Kies een optie of stel je vraag:', menu: true };

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([GREETING]);
  const [draft, setDraft] = useState('');
  const listRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, open]);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const push = (userText, reply) => setMessages((m) => [...m, { from: 'user', text: userText }, { from: 'bot', ...reply }]);
  const pick = (item) => push(item.label, REPLIES[item.intent]());
  const send = (e) => {
    e.preventDefault();
    const q = draft.trim();
    if (!q) return;
    push(q, answer(q));
    setDraft('');
  };

  return (
    <div className="fixed bottom-5 left-5 z-40">
      {open && (
        <div
          role="dialog"
          aria-label="Omni IPTV support chat"
          className="animate-modal-in absolute bottom-20 left-0 flex h-[min(620px,calc(100vh-8rem))] w-[min(380px,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-3xl border border-white/10 bg-ink-900 shadow-2xl"
        >
          <div className="flex items-center gap-3 border-b border-white/10 px-5 py-4">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-brand-500">
              <MessageCircle className="h-5 w-5" />
            </span>
            <div>
              <p className="font-bold">Omni IPTV Support</p>
              <p className="flex items-center gap-1.5 text-xs text-zinc-400">
                <span className="h-2 w-2 rounded-full bg-emerald-400" /> Online
              </p>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Chat sluiten" className="ml-auto grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-white/10 text-zinc-400 hover:text-white">
              <X className="h-4 w-4" />
            </button>
          </div>

          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-5 py-4" aria-live="polite">
            {messages.map((m, i) => (
              <div key={i} className={m.from === 'user' ? 'flex justify-end' : ''}>
                <p className={`max-w-[85%] whitespace-pre-line rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${m.from === 'user' ? 'bg-brand-500 text-white' : 'border border-white/10 bg-ink-800 text-zinc-100'}`}>
                  {m.text}
                </p>
                {m.actions?.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-2">
                    {m.actions.map((a) => (
                      <SmartLink
                        key={a.label}
                        href={a.href}
                        {...(a.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : { onClick: () => setOpen(false) })}
                        className="rounded-full border border-brand-500/50 bg-brand-500/10 px-3 py-1.5 text-xs font-medium hover:bg-brand-500/25"
                      >
                        {a.label}
                      </SmartLink>
                    ))}
                  </div>
                )}
                {m.menu && i === messages.length - 1 && (
                  <div className="mt-3 flex flex-col items-start gap-2">
                    {MENU.map((item) => (
                      <button key={item.intent} onClick={() => pick(item)} className="cursor-pointer rounded-full border border-brand-500/50 bg-brand-500/10 px-4 py-2 text-left text-sm hover:bg-brand-500/25">
                        {item.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          <form onSubmit={send} className="flex items-center gap-2 border-t border-white/10 p-4">
            <input
              ref={inputRef}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Typ je vraag..."
              aria-label="Typ je vraag"
              className="min-w-0 flex-1 rounded-full border border-white/10 bg-ink-950 px-4 py-3 text-sm focus:border-brand-500 focus:outline-none"
            />
            <button type="submit" aria-label="Versturen" className="grid h-12 w-12 shrink-0 cursor-pointer place-items-center rounded-full bg-brand-500 hover:bg-brand-600">
              <ArrowRight className="h-5 w-5" />
            </button>
          </form>
        </div>
      )}

      <button
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? 'Chat sluiten' : 'Chat openen'}
        aria-expanded={open}
        className="relative grid h-16 w-16 cursor-pointer place-items-center rounded-full bg-brand-500 shadow-[0_0_30px_rgba(238,42,63,0.45)] transition hover:scale-105"
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-7 w-7" />}
        {!open && <span className="absolute right-0.5 top-0.5 h-4 w-4 rounded-full border-2 border-ink-950 bg-emerald-400" />}
      </button>
    </div>
  );
}
