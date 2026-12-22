import { asset } from '../data/assets.js';

// Renders an image slot from src/data/assets.js with intrinsic width/height (no layout shift),
// alt text, lazy loading by default and async decoding. Pass `eager` for above-the-fold images.
// Wrap it in an aspect-ratio container; the image fills it with object-cover/contain.
export default function AssetImage({ name, alt, eager = false, fit = 'cover', className = '', ...props }) {
  const a = asset(name);
  if (!a) throw new Error(`Unknown asset slot "${name}"`);
  return (
    <img
      src={a.file}
      alt={alt ?? a.alt}
      width={a.width}
      height={a.height}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={eager ? 'high' : undefined}
      className={`h-full w-full ${fit === 'contain' ? 'object-contain' : 'object-cover'} ${className}`}
      {...props}
    />
  );
}
