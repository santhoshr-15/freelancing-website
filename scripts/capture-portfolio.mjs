/**
 * Reusable Portfolio Screenshot Capture Script
 * Uses local Chrome/Edge via CDP (zero extra npm dependencies).
 * Saves raw PNGs into .tmp-captures/ and converts them to optimized WebP
 * using Python Pillow (PIL).
 *
 * Usage:
 *   node scripts/capture-portfolio.mjs
 *   node scripts/capture-portfolio.mjs --only=the-brand-threads
 */
import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';

const ROOT = process.cwd();
const TMP_DIR = path.join(ROOT, '.tmp-captures');
const PUBLIC_DIR = path.join(ROOT, 'public');

const SITES = [
  // Client Projects
  {
    slug: 'the-brand-threads',
    url: 'https://www.thebrandthreads.in/',
    outDir: 'portfolio/client-projects/the-brand-threads',
    category: 'client',
  },
  {
    slug: 'eden-and-thread',
    url: 'https://edenandthread.com/',
    outDir: 'portfolio/client-projects/eden-and-thread',
    category: 'client',
  },
  // Website Concepts — Dental & Healthcare
  {
    slug: 'dental-ocean-blue',
    url: 'https://hospital-pi-sand.vercel.app/',
    outDir: 'portfolio/concepts/dental/dental-ocean-blue',
    category: 'concepts',
  },
  {
    slug: 'dental-warm-coral',
    url: 'https://hospital2-one.vercel.app/',
    outDir: 'portfolio/concepts/dental/dental-warm-coral',
    category: 'concepts',
  },
  {
    slug: 'clinic-website',
    url: 'https://clinicsample-two.vercel.app/',
    outDir: 'portfolio/concepts/dental/clinic-website',
    category: 'concepts',
  },
  // Website Concepts — Wedding Halls
  {
    slug: 'wedding-hall-ivory',
    url: 'https://mini1-ivory.vercel.app/',
    outDir: 'portfolio/concepts/wedding-hall/wedding-hall-ivory',
    category: 'concepts',
  },
  {
    slug: 'wedding-hall-coral',
    url: 'https://mini2-eight-coral.vercel.app/',
    outDir: 'portfolio/concepts/wedding-hall/wedding-hall-coral',
    category: 'concepts',
  },
  {
    slug: 'mini-hall',
    url: 'https://minihall.vercel.app/',
    outDir: 'portfolio/concepts/wedding-hall/mini-hall',
    category: 'concepts',
  },
  // Website Concepts — Café & Coffee
  {
    slug: 'kaapi-culture',
    url: 'https://kaapi-culture.vercel.app/',
    outDir: 'portfolio/concepts/coffee/kaapi-culture',
    category: 'concepts',
  },
  {
    slug: 'coffee-beans-factory',
    url: 'https://coffee-beans-factory.vercel.app/',
    outDir: 'portfolio/concepts/coffee/coffee-beans-factory',
    category: 'concepts',
  },
  // Website Concepts — Fashion & Clothing
  {
    slug: 'offset-style-shop',
    url: 'https://offset-style-shop.lovable.app/',
    outDir: 'portfolio/concepts/fashion/offset-style-shop',
    category: 'concepts',
  },
  {
    slug: 'clothing-brand',
    url: 'https://clothesbrand-iota.vercel.app/',
    outDir: 'portfolio/concepts/fashion/clothing-brand',
    category: 'concepts',
  },
  // Website Concepts — Construction
  {
    slug: 'construction-website',
    url: 'https://constructionsample-lilac.vercel.app/',
    outDir: 'portfolio/concepts/construction/construction-website',
    category: 'concepts',
  },
];

function findBrowser() {
  const candidates = [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  ];
  for (const p of candidates) {
    if (fs.existsSync(p)) return p;
  }
  throw new Error('Could not find Chrome or Edge executable.');
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

class CDPClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.id = 0;
    this.pending = new Map();
    this.listeners = new Map();
  }
  async connect() {
    await new Promise((resolve, reject) => {
      this.ws.addEventListener('open', resolve, { once: true });
      this.ws.addEventListener('error', reject, { once: true });
    });
    this.ws.addEventListener('message', (evt) => {
      const msg = JSON.parse(evt.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message || JSON.stringify(msg.error)));
        else resolve(msg.result);
      } else if (msg.method && this.listeners.has(msg.method)) {
        for (const fn of this.listeners.get(msg.method)) fn(msg.params);
      }
    });
  }
  send(method, params = {}, timeoutMs = 45000) {
    const id = ++this.id;
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        this.pending.delete(id);
        reject(new Error(`CDP timeout on ${method}`));
      }, timeoutMs);
      this.pending.set(id, {
        resolve: (v) => { clearTimeout(timer); resolve(v); },
        reject: (e) => { clearTimeout(timer); reject(e); },
      });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  once(method, timeoutMs = 25000) {
    return new Promise((resolve) => {
      const timer = setTimeout(() => resolve(null), timeoutMs);
      const arr = this.listeners.get(method) || [];
      const handler = (params) => {
        clearTimeout(timer);
        this.listeners.set(method, (this.listeners.get(method) || []).filter((f) => f !== handler));
        resolve(params);
      };
      arr.push(handler);
      this.listeners.set(method, arr);
    });
  }
  close() {
    try { this.ws.close(); } catch {}
  }
}

async function waitForPageReady(cdp) {
  await cdp.send('Runtime.evaluate', {
    expression: `(async () => {
      try { if (document.fonts && document.fonts.ready) await Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 4000))]); } catch {}
      const imgs = Array.from(document.querySelectorAll('img')).slice(0, 40);
      await Promise.race([
        Promise.all(imgs.map(img => img.complete ? Promise.resolve() : new Promise(res => { img.addEventListener('load', res, { once: true }); img.addEventListener('error', res, { once: true }); }))),
        new Promise(r => setTimeout(r, 5000))
      ]);
      // Trigger lazy images by checking top first
      return true;
    })()`,
    awaitPromise: true,
    returnByValue: true,
  });
  await sleep(2200);
  // If a splash/preloader screen is still visible (e.g. Royal Weddings), wait up to 8s more
  await cdp.send('Runtime.evaluate', {
    expression: `(async () => {
      for (let i = 0; i < 16; i++) {
        const h = Math.max(document.body?.scrollHeight || 0, document.documentElement?.scrollHeight || 0);
        const txt = (document.body?.innerText || '').toLowerCase();
        if (h > 1100 && !txt.includes('preparing grandeur')) break;
        await new Promise(r => setTimeout(r, 500));
      }
      await new Promise(r => setTimeout(r, 1200));
      return true;
    })()`,
    awaitPromise: true,
    returnByValue: true,
  });
}

async function captureSite(port, site) {
  const targetRes = await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: 'PUT' });
  const target = await targetRes.json();
  const cdp = new CDPClient(target.webSocketDebuggerUrl);
  await cdp.connect();

  const rawDir = path.join(TMP_DIR, site.slug);
  fs.mkdirSync(rawDir, { recursive: true });

  const info = {
    slug: site.slug,
    url: site.url,
    ok: false,
    title: '',
    description: '',
    finalUrl: site.url,
    fullHeight: 0,
    error: null,
  };

  try {
    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');

    // 1. DESKTOP (1440 x 900)
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
    });
    const loadPromise = cdp.once('Page.loadEventFired', 28000);
    await cdp.send('Page.navigate', { url: site.url });
    await loadPromise;
    await waitForPageReady(cdp);

    // Dismiss common cookie/popup overlays? Only inspect text & dimensions safely
    const meta = await cdp.send('Runtime.evaluate', {
      expression: `(() => {
        const desc = document.querySelector('meta[name="description"]')?.getAttribute('content') || '';
        const h1 = document.querySelector('h1')?.innerText?.replace(/\\s+/g,' ').trim() || '';
        const bodyTextLen = (document.body?.innerText || '').trim().length;
        const height = Math.max(document.body?.scrollHeight || 0, document.documentElement?.scrollHeight || 0, 900);
        return { title: document.title || '', description: desc, h1, bodyTextLen, finalUrl: location.href, height };
      })()`,
      returnByValue: true,
    });
    const val = meta.result?.value || {};
    info.title = val.title || '';
    info.description = val.description || '';
    info.finalUrl = val.finalUrl || site.url;
    info.fullHeight = Math.min(Math.max(val.height || 900, 900), 6000);

    // Desktop fold screenshot
    const deskShot = await cdp.send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(rawDir, 'desktop.png'), Buffer.from(deskShot.data, 'base64'));

    // Gently step-scroll to trigger scroll-reveal animations & lazy images before full-page capture
    await cdp.send('Runtime.evaluate', {
      expression: `(async () => {
        const maxH = Math.min(document.documentElement.scrollHeight || 900, 5600);
        for (let y = 0; y < maxH; y += 700) {
          window.scrollTo(0, y);
          await new Promise(r => setTimeout(r, 220));
        }
        window.scrollTo(0, 0);
        await new Promise(r => setTimeout(r, 700));
        return true;
      })()`,
      awaitPromise: true,
      returnByValue: true,
    });

    // Full-page desktop screenshot (clamped at 5600px for crisp fast-loading WebP)
    const fpHeight = Math.min(Math.max(info.fullHeight, 900), 5600);
    const fullShot = await cdp.send('Page.captureScreenshot', {
      format: 'png',
      captureBeyondViewport: true,
      clip: { x: 0, y: 0, width: 1440, height: fpHeight, scale: 1 },
    }, 60000);
    fs.writeFileSync(path.join(rawDir, 'fullpage.png'), Buffer.from(fullShot.data, 'base64'));

    // 2. MOBILE (390 x 844 @ DPR 2)
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: 390,
      height: 844,
      deviceScaleFactor: 2,
      mobile: true,
    });
    const mobLoad = cdp.once('Page.loadEventFired', 25000);
    await cdp.send('Page.navigate', { url: site.url });
    await mobLoad;
    await cdp.send('Runtime.evaluate', {
      expression: `(async () => {
        for (let i = 0; i < 14; i++) {
          const h = Math.max(document.body?.scrollHeight || 0, document.documentElement?.scrollHeight || 0);
          const txt = (document.body?.innerText || '').toLowerCase();
          if (h > 1000 && !txt.includes('preparing grandeur')) break;
          await new Promise(r => setTimeout(r, 500));
        }
        await new Promise(r => setTimeout(r, 1000));
        return true;
      })()`,
      awaitPromise: true,
      returnByValue: true,
    });
    const mobShot = await cdp.send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(rawDir, 'mobile.png'), Buffer.from(mobShot.data, 'base64'));

    info.ok = true;
  } catch (err) {
    info.error = err.message || String(err);
  } finally {
    cdp.close();
    try { await fetch(`http://127.0.0.1:${port}/json/close/${target.id}`); } catch {}
  }
  return info;
}

function convertToWebp(results) {
  const py = `
import os, json
from PIL import Image

items = json.loads(${JSON.stringify(JSON.stringify(results))})
for item in items:
    if not item.get('ok'):
        continue
    raw = os.path.join(${JSON.stringify(TMP_DIR)}, item['slug'])
    out = os.path.join(${JSON.stringify(PUBLIC_DIR)}, item['outDir'])
    os.makedirs(out, exist_ok=True)
    for name, max_w, q in [('desktop', 1440, 82), ('fullpage', 1280, 76), ('mobile', 780, 80)]:
        src = os.path.join(raw, name + '.png')
        if not os.path.exists(src):
            continue
        im = Image.open(src).convert('RGB')
        if im.width > max_w:
            nh = int(im.height * (max_w / im.width))
            im = im.resize((max_w, nh), Image.LANCZOS)
        dst = os.path.join(out, name + '.webp')
        im.save(dst, 'WEBP', quality=q, method=6)
        size_kb = os.path.getsize(dst) // 1024
        print(f"Saved {item['slug']}/{name}.webp ({im.width}x{im.height}, {size_kb} KB)")
`;
  const res = spawnSync('python', ['-c', py], { encoding: 'utf-8' });
  if (res.stdout) process.stdout.write(res.stdout);
  if (res.stderr) process.stderr.write(res.stderr);
}

async function main() {
  const onlyArg = process.argv.find((a) => a.startsWith('--only='))?.split('=')[1];
  const targets = onlyArg ? SITES.filter((s) => s.slug === onlyArg) : SITES;
  fs.mkdirSync(TMP_DIR, { recursive: true });

  const browserPath = findBrowser();
  const port = 9333;
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mithos-cap-'));

  console.log(`Launching headless browser: ${browserPath}`);
  const proc = spawn(browserPath, [
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    '--disable-dev-shm-usage',
    '--hide-scrollbars',
    '--mute-audio',
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${userDataDir}`,
    'about:blank',
  ], { stdio: 'ignore' });

  // Wait for debugging endpoint
  let ready = false;
  for (let i = 0; i < 40; i++) {
    try {
      const r = await fetch(`http://127.0.0.1:${port}/json/version`);
      if (r.ok) { ready = true; break; }
    } catch {}
    await sleep(300);
  }
  if (!ready) {
    proc.kill();
    throw new Error('Headless browser failed to start debugging port.');
  }

  const results = [];
  try {
    for (const site of targets) {
      console.log(`Capturing ${site.slug} (${site.url})...`);
      let r = await captureSite(port, site);
      if (!r.ok) {
        console.log(`  Retrying ${site.slug}... (${r.error})`);
        r = await captureSite(port, site);
      }
      r.outDir = site.outDir;
      results.push(r);
      console.log(`  ${r.ok ? 'OK' : 'FAIL'} | title="${r.title}" | h=${r.fullHeight}${r.error ? ' | ' + r.error : ''}`);
    }
  } finally {
    proc.kill();
    try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
  }

  console.log('\nConverting PNGs to optimized WebP...');
  convertToWebp(results);

  fs.writeFileSync(path.join(ROOT, 'scripts', 'capture-manifest.json'), JSON.stringify(results, null, 2));
  console.log('\nManifest written to scripts/capture-manifest.json');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
