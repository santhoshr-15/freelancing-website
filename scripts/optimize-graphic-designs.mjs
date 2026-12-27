#!/usr/bin/env node
/**
 * Reusable graphic design asset optimization & deduplication script.
 *
 * Scans a source directory (recursively) for supported image formats
 * (.png, .jpg, .jpeg, .webp, .avif), detects exact duplicates by SHA-256 hash,
 * preserves every original source file untouched, and generates optimized WebP
 * derivatives under public/portfolio/:
 *   - public/portfolio/posters/<slug>.webp       (full display, max 1600px)
 *   - public/portfolio/banners/<slug>.webp       (full display, max 1600px)
 *   - public/portfolio/previews/<slug>.webp      (lightbox preview, max 1200px)
 *   - public/portfolio/thumbnails/<slug>-480.webp
 *   - public/portfolio/thumbnails/<slug>-800.webp
 *
 * Usage:
 *   node scripts/optimize-graphic-designs.mjs --source "C:/path/to/posters"
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import sharp from 'sharp';

const SUPPORTED_EXTS = new Set(['.png', '.jpg', '.jpeg', '.webp', '.avif']);

const DEFAULT_SOURCE = 'C:\\Users\\Dell 5410\\Desktop\\posters';

// Curated slug & folder mapping for the initial uploaded artwork batch
const KNOWN_ASSETS = {
  'ChatGPT Image Dec 27, 2026, 07_08_33 PM.png': {
    slug: 'brand-thread-black-friday-sale',
    folder: 'posters',
  },
  'ChatGPT Image Dec 27, 2026, 07_08_41 PM.png': {
    slug: 'brand-threads-christmas-offer',
    folder: 'posters',
  },
  'ChatGPT Image Dec 27, 2026, 07_12_26 PM.png': {
    slug: 'brand-threads-diwali-tshirts',
    folder: 'posters',
  },
  'ChatGPT Image Dec 27, 2026, 07_12_35 PM.png': {
    slug: 'brand-threads-diwali-perfume-purple',
    folder: 'posters',
  },
  'ChatGPT Image Dec 27, 2026, 07_13_06 PM.png': {
    slug: 'brand-threads-diwali-shirts',
    folder: 'posters',
  },
  'ChatGPT Image Dec 27, 2026, 07_13_12 PM.png': {
    slug: 'brand-threads-diwali-perfume-gold',
    folder: 'posters',
  },
  'ChatGPT Image Dec 27, 2026, 07_13_22 PM.png': {
    slug: 'brand-threads-diwali-dhamaka',
    folder: 'posters',
  },
  'ChatGPT Image Dec 27, 2026, 07_13_37 PM.png': {
    slug: 'brand-threads-editorial-showcase',
    folder: 'posters',
  },
  'ChatGPT Image Dec 27, 2026, 07_14_28 PM.png': {
    slug: 'auralux-x9-headphones-banner',
    folder: 'banners',
  },
};

function getArg(flag) {
  const idx = process.argv.indexOf(flag);
  return idx >= 0 ? process.argv[idx + 1] : undefined;
}

function toSlug(filename) {
  const base = path.basename(filename, path.extname(filename));
  return base
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walk(full)));
    } else if (entry.isFile()) {
      files.push(full);
    }
  }
  return files.sort();
}

async function main() {
  const sourceDir = getArg('--source') || DEFAULT_SOURCE;
  const outRoot = path.resolve(process.cwd(), 'public', 'portfolio');

  const dirs = ['posters', 'banners', 'logos', 'thumbnails', 'previews'];
  for (const d of dirs) {
    await fs.mkdir(path.join(outRoot, d), { recursive: true });
  }

  const allFiles = await walk(sourceDir);
  const seenHashes = new Map();
  const duplicates = [];
  const excluded = [];
  const processed = [];

  for (const filePath of allFiles) {
    const ext = path.extname(filePath).toLowerCase();
    const name = path.basename(filePath);
    if (!SUPPORTED_EXTS.has(ext)) {
      excluded.push({ name, reason: `Unsupported extension (${ext || 'none'})` });
      continue;
    }

    const buf = await fs.readFile(filePath);
    const hash = crypto.createHash('sha256').update(buf).digest('hex');
    if (seenHashes.has(hash)) {
      duplicates.push({ name, duplicateOf: seenHashes.get(hash), hash });
      continue;
    }
    seenHashes.set(hash, name);

    const img = sharp(buf, { failOn: 'none' }).rotate();
    const meta = await img.metadata();
    const width = meta.width || 0;
    const height = meta.height || 0;
    if (!width || !height) {
      excluded.push({ name, reason: 'Could not determine image dimensions' });
      continue;
    }

    const aspect = width / height;
    const known = KNOWN_ASSETS[name];
    const slug = known?.slug || toSlug(name);
    const folder = known?.folder || (aspect > 1.15 ? 'banners' : 'posters');

    // Full display WebP (high quality for text-heavy artwork, max 1600px)
    const fullOut = path.join(outRoot, folder, `${slug}.webp`);
    await sharp(buf)
      .rotate()
      .resize({ width: 1600, height: 1600, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 86, effort: 5, smartSubsample: true })
      .toFile(fullOut);

    // Intermediate lightbox preview WebP (max 1200px)
    const prevOut = path.join(outRoot, 'previews', `${slug}.webp`);
    await sharp(buf)
      .rotate()
      .resize({ width: 1200, height: 1200, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 84, effort: 5, smartSubsample: true })
      .toFile(prevOut);

    // Responsive thumbnails (480w and 800w)
    const thumb480Out = path.join(outRoot, 'thumbnails', `${slug}-480.webp`);
    await sharp(buf)
      .rotate()
      .resize({ width: 480, height: 720, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 80, effort: 5, smartSubsample: true })
      .toFile(thumb480Out);

    const thumb800Out = path.join(outRoot, 'thumbnails', `${slug}-800.webp`);
    await sharp(buf)
      .rotate()
      .resize({ width: 800, height: 1200, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 82, effort: 5, smartSubsample: true })
      .toFile(thumb800Out);

    const [fullStat, prevStat, t480Stat, t800Stat] = await Promise.all([
      fs.stat(fullOut),
      fs.stat(prevOut),
      fs.stat(thumb480Out),
      fs.stat(thumb800Out),
    ]);

    processed.push({
      source: name,
      slug,
      folder,
      width,
      height,
      orientation: aspect > 1.12 ? 'landscape' : aspect < 0.88 ? 'portrait' : 'square',
      originalBytes: buf.length,
      fullBytes: fullStat.size,
      previewBytes: prevStat.size,
      thumb480Bytes: t480Stat.size,
      thumb800Bytes: t800Stat.size,
      fullPath: `/portfolio/${folder}/${slug}.webp`,
      previewPath: `/portfolio/previews/${slug}.webp`,
      thumb480Path: `/portfolio/thumbnails/${slug}-480.webp`,
      thumb800Path: `/portfolio/thumbnails/${slug}-800.webp`,
    });
  }

  console.log(JSON.stringify({ totalDiscovered: allFiles.length, processed, duplicates, excluded }, null, 2));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
