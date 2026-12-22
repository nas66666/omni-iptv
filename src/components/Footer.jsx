import { Link } from 'react-router-dom';
import BrandMark from './BrandMark.jsx';
import { brand, footerLinks, footerContact, whatsappUrl } from '../data/content.js';

const heading = 'font-display text-[11px] font-bold uppercase tracking-[0.2em] text-white';
const link = 'text-sm text-zinc-500 transition hover:text-brand-400';

function FooterLink({ label, href }) {
  // Internal routes go through the router; hash links stay plain anchors so the browser scrolls.
  return href.startsWith('/') && !href.includes('#')
    ? <Link to={href} className={link}>{label}</Link>
    : <a href={href} className={link}>{label}</a>;
}

export default function Footer() {
  return (
    <footer id="footer" className="border-t border-white/10 bg-ink-950">
      <div className="container-x">
        <div className="flex flex-col gap-6 border-b border-white/10 py-10 sm:flex-row sm:items-center sm:justify-between">
          <Link to="/" aria-label={`${brand.name} home`} className="inline-block">
            <BrandMark size="lg" />
          </Link>
          <p className="max-w-md text-sm text-zinc-500 sm:text-right">
            IPTV aanbieder in Nederland. Premium en 4K abonnementen vanaf €25. Geen contract.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-10 sm:grid-cols-3 lg:grid-cols-5">
          {footerLinks.map((col) => (
            <div key={col.heading}>
              <h3 className={heading}>{col.heading}</h3>
              <ul className="mt-6 space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}><FooterLink {...l} /></li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className={heading}>Contact</h3>
            <ul className="mt-6 space-y-4 text-sm text-zinc-500">
              <li className="flex items-center gap-2">
                <a href={whatsappUrl(`Hallo ${brand.name}, ik heb een vraag.`)} target="_blank" rel="noopener noreferrer" className={link}>
                  WhatsApp
                </a>
                <span className="rounded border border-brand-500/40 bg-brand-500/5 px-1.5 py-0.5 text-[10px] font-bold text-brand-500">24/7</span>
              </li>
              <li><a href={`mailto:${footerContact.email}`} className="text-zinc-300 transition hover:text-brand-400">{footerContact.email}</a></li>
              <li>{footerContact.address}</li>
              <li>{footerContact.responseTime}</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-5 text-xs text-zinc-500 sm:flex-row">
          <p>© {new Date().getFullYear()} {brand.name}. Alle rechten voorbehouden.</p>
          <p>iDEAL · Bancontact · Klarna · Visa · Mastercard · Apple Pay</p>
        </div>
      </div>
    </footer>
  );
}
