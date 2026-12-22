import { useEffect, useState } from 'react';
import { ArrowRight, Menu, ShoppingCart, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import BrandMark from './BrandMark.jsx';
import SmartLink from './SmartLink.jsx';
import { navLinks } from '../data/content.js';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-40 transition ${scrolled ? 'bg-ink-950/95 shadow-lg shadow-black/40 backdrop-blur' : 'bg-ink-950/60 backdrop-blur-sm'}`}>
      <nav className="container-x flex h-20 items-center justify-between">
        <Link to="/" aria-label="Omni IPTV home"><BrandMark /></Link>
        <ul className="hidden items-center gap-8 lg:flex">
          {navLinks.map((l) => (
            <li key={l.label}>
              <SmartLink href={l.href} className="text-[15px] text-white/90 transition hover:text-brand-400">{l.label}</SmartLink>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-5">
          <button aria-label="Winkelwagen" className="hidden cursor-pointer text-white/90 hover:text-white sm:block">
            <ShoppingCart className="h-6 w-6" />
          </button>
          <a href="/#pricing" className="btn-red hidden px-6 py-3 text-base sm:inline-flex">
            <ArrowRight className="h-4 w-4" /> Koop Nu
          </a>
          <button className="rounded-md p-2 text-zinc-300 hover:bg-white/5 lg:hidden" onClick={() => setOpen((o) => !o)} aria-label="Menu openen" aria-expanded={open}>
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>
      {open && (
        <div className="border-t border-white/10 bg-ink-900 lg:hidden">
          <ul className="container-x flex flex-col py-3">
            {navLinks.map((l) => (
              <li key={l.label}>
                <SmartLink href={l.href} onClick={() => setOpen(false)} className="block py-2.5 text-zinc-200 hover:text-white">{l.label}</SmartLink>
              </li>
            ))}
            <li className="pt-2">
              <a href="/#pricing" onClick={() => setOpen(false)} className="btn-red w-full">Koop Nu</a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
