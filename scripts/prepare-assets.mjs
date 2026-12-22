#!/usr/bin/env node
// Prepare site images deterministically.
//
//   npm run assets            -> process changed slots only
//   npm run assets -- --force -> rebuild every slot
//
// For every slot in src/data/assets.js:
//   1. find a source in ./assets-ref (manifest.json mapping, or a file named after the slot)
//   2. validate it, resize/crop to the slot size, encode WebP (SVG for the logo)
//   3. if no valid source exists, render a brand-neutral placeholder instead
// Identical source files are detected by SHA-256 and processed once.
// Writes public/assets/*, public/assets/.asset-manifest.json and assets-ref/AUDIT.md.

import { createHash } from 'node:crypto';
import { existsSync } from 'node:fs';
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const REF_DIR = path.join(ROOT, 'assets-ref');
const OUT_DIR = path.join(ROOT, 'public', 'assets');
const STATE_FILE = path.join(OUT_DIR, '.asset-manifest.json');
const AUDIT_FILE = path.join(REF_DIR, 'AUDIT.md');
const FORCE = process.argv.includes('--force');

const WEBP = { quality: 80, effort: 6, smartSubsample: true };
const RASTER_EXT = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif', '.gif', '.tif', '.tiff', '.svg']);
const SCRIPT_VERSION = 1; // bump to invalidate every cached slot

const { assetSlots } = await import(pathToFileURL(path.join(ROOT, 'src', 'data', 'assets.js')).href);

const sha = (buf) => createHash('sha256').update(buf).digest('hex');
const stable = (obj) => JSON.stringify(obj, Object.keys(obj).sort());
const esc = (s) => String(s).replace(/[<>&"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' })[c]);
const kb = (n) => `${(n / 1024).toFixed(1)} KB`;

// ---------------------------------------------------------------- placeholders (pure SVG, deterministic)

function gradient(id, colors, vertical = true) {
  const stops = colors.map((c, i) => `<stop offset="${(i / (colors.length - 1)) * 100}%" stop-color="${c}"/>`).join('');
  return `<linearGradient id="${id}" x1="0" y1="0" x2="${vertical ? 0 : 1}" y2="${vertical ? 1 : 0}">${stops}</linearGradient>`;
}

const FONT = 'Arial, Helvetica, sans-serif';

const placeholders = {
  hero({ width: w, height: h, placeholder: p }) {
    const tiles = ['#ef4444', '#f59e0b', '#10b981', '#f43f5e', '#6366f1', '#f97316'];
    const tvX = w * 0.54, tvY = h * 0.16, tvW = w * 0.4, tvH = tvW * 0.5625;
    const tileW = (tvW - 70) / 6;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
      <defs>${gradient('bg', p.colors, false)}
        <radialGradient id="glow" cx="0.72" cy="0.35" r="0.5"><stop offset="0" stop-color="#5078ff" stop-opacity="0.18"/><stop offset="1" stop-color="#5078ff" stop-opacity="0"/></radialGradient>
        <linearGradient id="screen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1d2a4a"/><stop offset="1" stop-color="#0e1420"/></linearGradient>
        <linearGradient id="hero" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#38bdf8"/><stop offset="0.5" stop-color="#4338ca"/><stop offset="1" stop-color="#3b0764"/></linearGradient>
      </defs>
      <rect width="${w}" height="${h}" fill="url(#bg)"/><rect width="${w}" height="${h}" fill="url(#glow)"/>
      <rect x="${tvX - 8}" y="${tvY - 8}" width="${tvW + 16}" height="${tvH + 16}" rx="6" fill="#18181b"/>
      <rect x="${tvX}" y="${tvY}" width="${tvW}" height="${tvH}" fill="url(#screen)"/>
      <rect x="${tvX + 24}" y="${tvY + 24}" width="${tvW * 0.22}" height="${tvH * 0.5}" rx="6" fill="url(#hero)"/>
      <rect x="${tvX + tvW * 0.3}" y="${tvY + 34}" width="60" height="10" rx="3" fill="#f59e0b"/>
      <rect x="${tvX + tvW * 0.3}" y="${tvY + 56}" width="${tvW * 0.35}" height="18" rx="4" fill="#ffffff" fill-opacity="0.7"/>
      ${[0, 1, 2].map((i) => `<rect x="${tvX + tvW * 0.3}" y="${tvY + 90 + i * 16}" width="${tvW * (0.6 - i * 0.1)}" height="7" rx="3" fill="#ffffff" fill-opacity="0.15"/>`).join('')}
      ${tiles.map((c, i) => `<rect x="${tvX + 24 + i * (tileW + 4)}" y="${tvY + tvH * 0.64}" width="${tileW}" height="${tvH * 0.3}" rx="4" fill="${c}" fill-opacity="0.75"/>`).join('')}
      <rect x="${tvX + tvW / 2 - 30}" y="${tvY + tvH + 8}" width="60" height="40" fill="#18181b"/>
      <rect x="${w * 0.05}" y="${h * 0.8}" width="${w * 0.9}" height="${h * 0.3}" rx="60" fill="#000" fill-opacity="0.8"/>
      <path d="M ${w * 0.42} ${h * 0.86} a 45 55 0 0 1 90 0 v ${h} h -90 z" fill="#000" fill-opacity="0.9"/>
    </svg>`;
  },

  poster({ width: w, height: h, placeholder: p }) {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
      <defs>${gradient('bg', p.colors)}
        <radialGradient id="glow" cx="0.5" cy="0.35" r="0.35"><stop offset="0" stop-color="#fff" stop-opacity="0.35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
        <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0.55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.95"/></linearGradient>
      </defs>
      <rect width="${w}" height="${h}" fill="url(#bg)"/><rect width="${w}" height="${h}" fill="url(#glow)"/>
      <path d="M ${w * 0.31} ${h * 0.82} V ${h * 0.5} a ${w * 0.19} ${w * 0.19} 0 0 1 ${w * 0.38} 0 V ${h * 0.82} z" fill="#000" fill-opacity="0.55"/>
      <rect width="${w}" height="${h}" fill="url(#fade)"/>
      <text x="${w / 2}" y="${h * 0.88}" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="${w * 0.075}" fill="#fff" letter-spacing="1">${esc(p.label.toUpperCase())}</text>
      <text x="${w / 2}" y="${h * 0.93}" text-anchor="middle" font-family="${FONT}" font-size="${w * 0.035}" fill="#fff" fill-opacity="0.6">${esc(p.sub)}</text>
    </svg>`;
  },

  feature({ width: w, height: h, placeholder: p }) {
    const cx = w / 2, cy = h * 0.45, s = h * 0.22;
    const icons = {
      rocket: `<path d="M ${cx} ${cy - s} C ${cx + s * 0.7} ${cy - s * 0.5} ${cx + s * 0.55} ${cy + s * 0.5} ${cx + s * 0.35} ${cy + s * 0.7} H ${cx - s * 0.35} C ${cx - s * 0.55} ${cy + s * 0.5} ${cx - s * 0.7} ${cy - s * 0.5} ${cx} ${cy - s} z"/><circle cx="${cx}" cy="${cy - s * 0.2}" r="${s * 0.18}"/><path d="M ${cx - s * 0.2} ${cy + s * 0.85} L ${cx} ${cy + s * 1.2} L ${cx + s * 0.2} ${cy + s * 0.85}"/>`,
      monitor: `<rect x="${cx - s * 1.2}" y="${cy - s * 0.8}" width="${s * 2.4}" height="${s * 1.5}" rx="${s * 0.1}"/><path d="M ${cx - s * 0.5} ${cy + s * 1.1} H ${cx + s * 0.5} M ${cx} ${cy + s * 0.7} V ${cy + s * 1.1}"/>`,
      headset: `<path d="M ${cx - s} ${cy + s * 0.3} V ${cy} a ${s} ${s} 0 0 1 ${s * 2} 0 V ${cy + s * 0.3}"/><rect x="${cx - s * 1.15}" y="${cy}" width="${s * 0.45}" height="${s * 0.8}" rx="${s * 0.15}"/><rect x="${cx + s * 0.7}" y="${cy}" width="${s * 0.45}" height="${s * 0.8}" rx="${s * 0.15}"/><path d="M ${cx + s * 0.92} ${cy + s * 0.8} q 0 ${s * 0.5} ${-s * 0.6} ${s * 0.5}"/>`,
    };
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
      <defs>${gradient('bg', p.colors)}
        <radialGradient id="glow" cx="0.5" cy="0.45" r="0.45"><stop offset="0" stop-color="#ee2a3f" stop-opacity="0.35"/><stop offset="1" stop-color="#ee2a3f" stop-opacity="0"/></radialGradient>
      </defs>
      <rect width="${w}" height="${h}" fill="url(#bg)"/><rect width="${w}" height="${h}" fill="url(#glow)"/>
      <g fill="none" stroke="#ee2a3f" stroke-width="${s * 0.12}" stroke-linecap="round" stroke-linejoin="round">${icons[p.icon]}</g>
      <text x="${cx}" y="${h * 0.9}" text-anchor="middle" font-family="${FONT}" font-weight="700" font-size="${h * 0.07}" fill="#fff" fill-opacity="0.85">${esc(p.label)}</text>
    </svg>`;
  },

  devices({ width: w, height: h }) {
    const ui = (x, y, sw, sh) => `
      <rect x="${x}" y="${y}" width="${sw}" height="${sh}" fill="url(#scr)"/>
      <rect x="${x + sw * 0.06}" y="${y + sh * 0.08}" width="${sw * 0.35}" height="${sh * 0.05}" rx="2" fill="#fff" fill-opacity="0.7"/>
      <rect x="${x + sw * 0.06}" y="${y + sh * 0.16}" width="${sw * 0.22}" height="${sh * 0.03}" rx="2" fill="#38bdf8"/>
      ${[0, 1, 2, 3].map((i) => `<rect x="${x + sw * (0.06 + i * 0.225)}" y="${y + sh * 0.72}" width="${sw * 0.2}" height="${sh * 0.16}" rx="2" fill="#fff" fill-opacity="0.15"/>`).join('')}`;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
      <defs><linearGradient id="scr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a3a6a"/><stop offset="0.55" stop-color="#1b2340"/><stop offset="1" stop-color="#5a2030"/></linearGradient></defs>
      <rect width="${w}" height="${h}" fill="#111111"/>
      <rect x="${w * 0.02}" y="${h * 0.04}" width="${w * 0.72}" height="${w * 0.45}" fill="#d4d4d8"/>${ui(w * 0.025, h * 0.047, w * 0.71, w * 0.44)}
      <rect x="${w * 0.47}" y="${h * 0.2}" width="${w * 0.44}" height="${w * 0.275}" rx="4" fill="#e4e4e7"/>${ui(w * 0.477, h * 0.21, w * 0.426, w * 0.262)}
      <rect x="${w * 0.53}" y="${h * 0.52}" width="${w * 0.44}" height="${w * 0.275}" rx="4" fill="#e4e4e7"/>${ui(w * 0.537, h * 0.53, w * 0.426, w * 0.262)}
      <rect x="${w * 0.5}" y="${h * 0.52 + w * 0.275}" width="${w * 0.5}" height="${h * 0.03}" rx="6" fill="#d4d4d8"/>
      <rect x="${w * 0.14}" y="${h * 0.56}" width="${w * 0.36}" height="${w * 0.27}" rx="14" fill="#e4e4e7"/>${ui(w * 0.155, h * 0.58, w * 0.33, w * 0.245)}
    </svg>`;
  },

  channels({ width: w, height: h, placeholder: p }) {
    const n = p.tiles.length, gap = 4, tw = (w - gap * (n - 1)) / n;
    const tiles = p.tiles.map(([label, top, bottom], i) => {
      const x = i * (tw + gap);
      const words = label.toUpperCase().split(' ');
      const lines = words.length > 2 ? [words.slice(0, 2).join(' '), words.slice(2).join(' ')] : words;
      return `<linearGradient id="t${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient>
        <rect x="${x}" width="${tw}" height="${h}" fill="url(#t${i})"/>
        <path d="M ${x + tw * 0.25} ${h * 0.75} V ${h * 0.38} a ${tw * 0.25} ${tw * 0.25} 0 0 1 ${tw * 0.5} 0 V ${h * 0.75} z" fill="#000" fill-opacity="0.4"/>
        <rect x="${x}" y="${h * 0.6}" width="${tw}" height="${h * 0.4}" fill="url(#fade)"/>
        ${lines.map((l, k) => `<text x="${x + tw / 2}" y="${h * (0.84 + k * 0.08) - (lines.length - 1) * h * 0.04}" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="${tw * 0.11}" fill="#fff">${esc(l)}</text>`).join('')}`;
    });
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
      <defs><linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.9"/></linearGradient></defs>
      <rect width="${w}" height="${h}" fill="#000"/>${tiles.join('')}
    </svg>`;
  },

  tv({ width: w, height: h }) {
    const bw = w * 0.012;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
      <defs><linearGradient id="s" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1d2a4a"/><stop offset="0.6" stop-color="#3a2a3a"/><stop offset="1" stop-color="#7a5a4a"/></linearGradient></defs>
      <rect x="0" y="0" width="${w}" height="${h * 0.92}" fill="#18181b"/>
      <rect x="${bw}" y="${bw}" width="${w - 2 * bw}" height="${h * 0.92 - 2 * bw}" fill="url(#s)"/>
      ${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<rect x="${w * (0.06 + i * 0.112)}" y="${h * 0.4}" width="${w * 0.1}" height="${h * 0.09}" rx="4" fill="#fff" fill-opacity="${i % 3 ? 0.15 : 0.35}"/>`).join('')}
      ${[0, 1, 2, 3].map((i) => `<rect x="${w * (0.06 + i * 0.225)}" y="${h * 0.56}" width="${w * 0.21}" height="${h * 0.19}" rx="4" fill="#fff" fill-opacity="0.12"/>`).join('')}
      <text x="${w * 0.06}" y="${h * 0.25}" font-family="${FONT}" font-size="${h * 0.06}" fill="#fff">Featured</text>
      <path d="M ${w * 0.1} ${h} L ${w * 0.14} ${h * 0.92} M ${w * 0.9} ${h} L ${w * 0.86} ${h * 0.92}" stroke="#3f3f46" stroke-width="${w * 0.006}"/>
    </svg>`;
  },

  payments({ width: w, height: h, placeholder: p }) {
    const n = p.labels.length, gap = w * 0.01, cw = (w - gap * (n - 1)) / n;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
      ${p.labels.map((l, i) => `<rect x="${i * (cw + gap)}" y="0" width="${cw}" height="${h}" rx="${h * 0.15}" fill="#fff" stroke="#d4d4d8"/>
        <text x="${i * (cw + gap) + cw / 2}" y="${h * 0.62}" text-anchor="middle" font-family="${FONT}" font-weight="700" font-size="${h * 0.32}" fill="#18181b">${esc(l)}</text>`).join('')}
    </svg>`;
  },

  logo({ width: w, height: h }) {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="Omni IPTV">
  <text x="${w / 2}" y="${h * 0.62}" text-anchor="middle" font-family="${FONT}" font-weight="600" font-size="${h * 0.62}" letter-spacing="-1"><tspan fill="#ee2a3f">Omni</tspan><tspan fill="#ffffff"> IPTV</tspan></text>
  <line x1="${w * 0.04}" y1="${h * 0.86}" x2="${w * 0.44}" y2="${h * 0.86}" stroke="#ee2a3f" stroke-width="1.5"/>
  <text x="${w / 2}" y="${h * 0.91}" text-anchor="middle" font-family="${FONT}" font-size="${h * 0.16}" fill="#ee2a3f">TV</text>
  <line x1="${w * 0.56}" y1="${h * 0.86}" x2="${w * 0.96}" y2="${h * 0.86}" stroke="#ee2a3f" stroke-width="1.5"/>
</svg>
`;
  },
};

// ---------------------------------------------------------------- source discovery

async function loadRefs() {
  if (!existsSync(REF_DIR)) await mkdir(REF_DIR, { recursive: true });
  let manifest = {};
  const manifestPath = path.join(REF_DIR, 'manifest.json');
  if (existsSync(manifestPath)) {
    manifest = JSON.parse(await readFile(manifestPath, 'utf8')).slots ?? {};
  }
  const names = (await readdir(REF_DIR, { withFileTypes: true }))
    .filter((d) => d.isFile() && RASTER_EXT.has(path.extname(d.name).toLowerCase()))
    .map((d) => d.name)
    .sort();
  const files = [];
  for (const name of names) {
    const buf = await readFile(path.join(REF_DIR, name));
    let meta = null;
    let error = null;
    try {
      meta = await sharp(buf).metadata();
      if (!meta.width || !meta.height) throw new Error('no dimensions');
    } catch (e) {
      error = e.message;
    }
    files.push({ name, buf, hash: sha(buf), meta, error });
  }
  return { manifest, files };
}

function matchSource(slot, { manifest, files }) {
  const entry = manifest[slot];
  if (entry?.src) return { file: files.find((f) => f.name === entry.src), entry, missing: !files.some((f) => f.name === entry.src) };
  const norm = (s) => s.toLowerCase().replace(/\.[^.]+$/, '');
  const file = files.find((f) => norm(f.name) === slot) ?? files.find((f) => new RegExp(`^${slot}[-_. ]`).test(norm(f.name)));
  return { file, entry: entry ?? {} };
}

// ---------------------------------------------------------------- build

async function build() {
  await mkdir(OUT_DIR, { recursive: true });
  const refs = await loadRefs();
  const state = existsSync(STATE_FILE) ? JSON.parse(await readFile(STATE_FILE, 'utf8')) : {};
  const nextState = {};
  const rows = [];
  const usedHashes = new Map(); // source hash -> first slot using it
  const usedFiles = new Set();

  for (const slot of Object.keys(assetSlots).sort()) {
    const cfg = assetSlots[slot];
    const outPath = path.join(ROOT, 'public', cfg.file);
    const isSvg = cfg.file.endsWith('.svg');
    const { file, entry, missing } = matchSource(slot, refs);
    const notes = [];

    let source = null;
    if (missing) notes.push(`manifest points to missing file "${entry.src}"`);
    if (file?.error) notes.push(`invalid image "${file.name}" (${file.error})`);
    if (file && !file.error) {
      if (isSvg && file.meta.format !== 'svg') notes.push(`"${file.name}" is not an SVG; logo needs SVG`);
      else source = file;
    }
    if (source) {
      usedFiles.add(source.name);
      if (usedHashes.has(source.hash)) notes.push(`same image as slot "${usedHashes.get(source.hash)}"`);
      else usedHashes.set(source.hash, slot);
    }

    const configHash = sha(stable({ v: SCRIPT_VERSION, cfg: JSON.stringify(cfg), webp: WEBP }));
    const sourceHash = source ? source.hash : 'placeholder';
    const prev = state[slot];
    const unchanged = !FORCE && prev && prev.sourceHash === sourceHash && prev.configHash === configHash && existsSync(outPath);

    let out;
    if (unchanged) {
      out = await readFile(outPath);
    } else if (isSvg) {
      out = Buffer.from(source ? source.buf.toString('utf8').trim() + '\n' : placeholders.logo(cfg), 'utf8');
    } else {
      const input = source ? source.buf : Buffer.from(placeholders[cfg.placeholder.kind](cfg));
      if (source && (source.meta.width < cfg.width || source.meta.height < cfg.height)) {
        notes.push(`upscaled from ${source.meta.width}x${source.meta.height}`);
      }
      out = await sharp(input, { density: 72 })
        .rotate() // honour EXIF orientation, then metadata is stripped
        .resize(cfg.width, cfg.height, { fit: cfg.fit ?? 'cover', position: 'attention', background: '#111111' })
        .flatten(cfg.alpha ? false : { background: '#111111' })
        .webp(WEBP)
        .toBuffer();
    }
    if (!unchanged) await writeFile(outPath, out);

    const outMeta = isSvg ? { width: cfg.width, height: cfg.height } : await sharp(out).metadata();
    nextState[slot] = { sourceHash, configHash, outputHash: sha(out), source: source?.name ?? null };

    const rights = !source
      ? 'Generated placeholder (original artwork, no third-party content)'
      : entry.license
        ? `${entry.license}${entry.credit ? ` (${entry.credit})` : ''}${entry.thirdParty ? ' · Replace before launch' : ''}`
        : 'Unverified source · Replace before launch';

    rows.push({
      Source: source ? `assets-ref/${source.name}` : '(placeholder)',
      Target: `public${cfg.file}`,
      Dimensions: `${outMeta.width}x${outMeta.height}`,
      Size: kb(out.length),
      Status: unchanged ? 'unchanged' : 'written',
      Rights: rights,
      Notes: notes.join('; '),
    });
  }

  // Duplicate and unused reference files.
  const byHash = new Map();
  for (const f of refs.files) byHash.set(f.hash, [...(byHash.get(f.hash) ?? []), f.name]);
  const duplicates = [...byHash.values()].filter((g) => g.length > 1);
  const unused = refs.files.filter((f) => !usedFiles.has(f.name)).map((f) => f.name);

  await writeFile(STATE_FILE, JSON.stringify(nextState, null, 2) + '\n');
  await writeAudit(rows, duplicates, unused);

  console.table(rows.map(({ Notes, ...r }) => r));
  rows.filter((r) => r.Notes).forEach((r) => console.warn(`! ${r.Target}: ${r.Notes}`));
  if (duplicates.length) console.warn('! Duplicate files in assets-ref:', duplicates.map((g) => g.join(' = ')).join(', '));
  if (unused.length) console.warn('! Unused files in assets-ref:', unused.join(', '));
  const flagged = rows.filter((r) => r.Rights.includes('Replace before launch')).length;
  console.log(`\n${rows.length} slots · ${flagged} flagged "Replace before launch" · audit: ${path.relative(ROOT, AUDIT_FILE)}`);
}

async function writeAudit(rows, duplicates, unused) {
  const line = (cells) => `| ${cells.join(' | ')} |`;
  const md = [
    '# Asset audit',
    '',
    'Generated by `npm run assets`. Do not edit by hand.',
    '',
    line(['Source file', 'Target path', 'Dimensions', 'Size', 'License / rights', 'Notes']),
    line(['---', '---', '---', '---', '---', '---']),
    ...rows.map((r) => line([r.Source, `\`${r.Target}\``, r.Dimensions, r.Size, r.Rights, r.Notes || ''])),
    '',
    `Duplicate reference files: ${duplicates.length ? duplicates.map((g) => g.join(' = ')).join(', ') : 'none'}`,
    '',
    `Unused reference files: ${unused.length ? unused.join(', ') : 'none'}`,
    '',
  ].join('\n');
  await writeFile(AUDIT_FILE, md);
}

await build();
