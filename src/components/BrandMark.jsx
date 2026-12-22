import { asset } from '../data/assets.js';

// Logo from public/assets/brand-logo.webp (source: assets-ref/brand-logo.png, transparent version of brand-logo-original.webp) (regenerate or replace via `npm run assets`).
export default function BrandMark({ size = 'md' }) {
  const logo = asset('brand-logo');
  const big = size === 'lg';
  return (
    <img
      src={logo.file}
      alt={logo.alt}
      width={logo.width}
      height={logo.height}
      loading={big ? 'lazy' : 'eager'}
      decoding="async"
      className={big ? 'h-20 w-auto sm:h-28' : 'h-14 w-auto'}
    />
  );
}
