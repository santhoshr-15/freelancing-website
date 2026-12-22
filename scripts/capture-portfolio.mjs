/**
 * Global Portfolio Screenshot Capture System (v3)
 * - Disables smooth scrolling globally during capture so scroll positions are exact.
 * - Verifies window.scrollY === 0 before desktop hero and slice 0.
 * - Detects fixed, sticky, and static headers on every website.
 * - Stitches viewport-by-viewport at the ACTUAL window.scrollY of each slice.
 * - Hides fixed/sticky chrome on slices >= 1 so headers NEVER repeat or appear mid-page.
 * - Generates sharp WebP assets:
 *     desktop.webp  (1440x900 @ 2x DPR -> sharp 1440x900 q86)
 *     fullpage.webp (1440 x true height, max 15000px for WebP spec, q82)
 *     mobile.webp   (390x844 @ 2x DPR -> 780x1688 q86)
 *
 * Usage:
 *   node scripts/capture-portfolio.mjs --verify
 *   node scripts/capture-portfolio.mjs --only=the-brand-threads --verify
 */
import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';

const ROOT = process.cwd();
const TMP_DIR = path.join(ROOT, '.tmp-captures');
const VERIFY_DIR = path.join(ROOT, '.tmp-verify');
const PUBLIC_DIR = path.join(ROOT, 'public');

const SITES = [
  { slug: 'the-brand-threads', url: 'https://www.thebrandthreads.in/', outDir: 'portfolio/client-projects/the-brand-threads' },
  { slug: 'eden-and-thread', url: 'https://edenandthread.com/', outDir: 'portfolio/client-projects/eden-and-thread' },
  { slug: 'dental-ocean-blue', url: 'https://hospital-pi-sand.vercel.app/', outDir: 'portfolio/concepts/dental/dental-ocean-blue' },
  { slug: 'dental-warm-coral', url: 'https://hospital2-one.vercel.app/', outDir: 'portfolio/concepts/dental/dental-warm-coral' },
  { slug: 'clinic-website', url: 'https://clinicsample-two.vercel.app/', outDir: 'portfolio/concepts/dental/clinic-website' },
  { slug: 'wedding-hall-ivory', url: 'https://mini1-ivory.vercel.app/', outDir: 'portfolio/concepts/wedding-hall/wedding-hall-ivory' },
  { slug: 'wedding-hall-coral', url: 'https://mini2-eight-coral.vercel.app/', outDir: 'portfolio/concepts/wedding-hall/wedding-hall-coral' },
  { slug: 'mini-hall', url: 'https://minihall.vercel.app/', outDir: 'portfolio/concepts/wedding-hall/mini-hall' },
  { slug: 'kaapi-culture', url: 'https://kaapi-culture.vercel.app/', outDir: 'portfolio/concepts/coffee/kaapi-culture' },
  { slug: 'coffee-beans-factory', url: 'https://coffee-beans-factory.vercel.app/', outDir: 'portfolio/concepts/coffee/coffee-beans-factory' },
  { slug: 'offset-style-shop', url: 'https://offset-style-shop.lovable.app/', outDir: 'portfolio/concepts/fashion/offset-style-shop' },
  { slug: 'clothing-brand', url: 'https://clothesbrand-iota.vercel.app/', outDir: 'portfolio/concepts/fashion/clothing-brand' },
  { slug: 'construction-website', url: 'https://constructionsample-lilac.vercel.app/', outDir: 'portfolio/concepts/construction/construction-website' },
];

const VIEWPORT_W = 1440;
const VIEWPORT_H = 900;
const MAX_FULLPAGE_H = 15000;

function findBrowser() {
  const candidates = [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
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
  once(method, timeoutMs = 28000) {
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

async function disableSmoothScroll(cdp) {
  await cdp.send('Runtime.evaluate', {
    expression: `(() => {
      let s = document.getElementById('__mithos-capture-style');
      if (!s) {
        s = document.createElement('style');
        s.id = '__mithos-capture-style';
        s.textContent = 'html, body, *, *::before, *::after { scroll-behavior: auto !important; }';
        document.head.appendChild(s);
      }
      document.documentElement.style.scrollBehavior = 'auto';
      if (document.body) document.body.style.scrollBehavior = 'auto';
    })()`,
  });
}

async function scrollExact(cdp, targetY) {
  const res = await cdp.send('Runtime.evaluate', {
    expression: `(async () => {
      const y = ${targetY};
      for (let attempt = 0; attempt < 6; attempt++) {
        window.scrollTo(0, y);
        document.documentElement.scrollTop = y;
        if (document.body) document.body.scrollTop = y;
        await new Promise(r => setTimeout(r, 80));
        if (Math.abs(window.scrollY - y) <= 2) break;
      }
      return Math.round(window.scrollY);
    })()`,
    awaitPromise: true,
    returnByValue: true,
  });
  return res.result?.value ?? targetY;
}

async function waitForPageReady(cdp) {
  await cdp.send('Runtime.evaluate', {
    expression: `(async () => {
      try {
        if (document.fonts && document.fonts.ready) {
          await Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 5000))]);
        }
      } catch {}
      // Wait out splash/preloader screens
      for (let i = 0; i < 18; i++) {
        const h = Math.max(document.body?.scrollHeight || 0, document.documentElement?.scrollHeight || 0);
        const txt = (document.body?.innerText || '').toLowerCase();
        if (h > 1100 && !txt.includes('preparing grandeur')) break;
        await new Promise(r => setTimeout(r, 500));
      }
      // Eager-load & decode images
      const imgs = Array.from(document.querySelectorAll('img'));
      imgs.forEach(img => { if (img.loading === 'lazy') img.loading = 'eager'; });
      await Promise.race([
        Promise.all(imgs.slice(0, 60).map(async (img) => {
          if (!img.complete) {
            await new Promise(res => {
              img.addEventListener('load', res, { once: true });
              img.addEventListener('error', res, { once: true });
            });
          }
          try { if (img.decode) await img.decode(); } catch {}
        })),
        new Promise(r => setTimeout(r, 6000))
      ]);
      await new Promise(r => setTimeout(r, 1200));
      return true;
    })()`,
    awaitPromise: true,
    returnByValue: true,
  });
}

async function detectHeader(cdp) {
  const res = await cdp.send('Runtime.evaluate', {
    expression: `(() => {
      const vw = window.innerWidth;
      const candidates = Array.from(document.querySelectorAll('header, nav, [role="banner"]'));
      for (const el of candidates) {
        const r = el.getBoundingClientRect();
        const cs = getComputedStyle(el);
        if (r.width >= vw * 0.5 && r.height > 24 && r.height <= 200 && r.top <= 60) {
          return {
            tag: el.tagName.toLowerCase(),
            position: cs.position,
            height: Math.round(r.height),
            top: Math.round(r.top),
          };
        }
      }
      // Fallback: check any fixed/sticky top bar
      for (const el of Array.from(document.querySelectorAll('body *'))) {
        const cs = getComputedStyle(el);
        if (cs.position !== 'fixed' && cs.position !== 'sticky') continue;
        const r = el.getBoundingClientRect();
        if (r.width >= vw * 0.6 && r.height > 24 && r.height <= 200 && r.top <= 60) {
          return {
            tag: el.tagName.toLowerCase(),
            position: cs.position,
            height: Math.round(r.height),
            top: Math.round(r.top),
          };
        }
      }
      return { tag: 'none', position: 'static', height: 0, top: 0 };
    })()`,
    returnByValue: true,
  });
  return res.result?.value || { tag: 'none', position: 'static', height: 0, top: 0 };
}

async function captureSite(port, site) {
  const targetRes = await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: 'PUT' });
  const target = await targetRes.json();
  const cdp = new CDPClient(target.webSocketDebuggerUrl);
  await cdp.connect();

  const rawDir = path.join(TMP_DIR, site.slug);
  fs.rmSync(rawDir, { recursive: true, force: true });
  fs.mkdirSync(rawDir, { recursive: true });

  const info = {
    slug: site.slug,
    url: site.url,
    outDir: site.outDir,
    ok: false,
    title: '',
    header: { tag: 'none', position: 'static', height: 0, top: 0 },
    trueHeight: 0,
    capturedHeight: 0,
    sliceCount: 0,
    error: null,
  };

  try {
    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');

    // 1. DESKTOP (1440 x 900 @ 2x DPR)
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: VIEWPORT_W,
      height: VIEWPORT_H,
      deviceScaleFactor: 2,
      mobile: false,
    });
    const loadPromise = cdp.once('Page.loadEventFired', 30000);
    await cdp.send('Page.navigate', { url: site.url });
    await loadPromise;
    await disableSmoothScroll(cdp);
    await waitForPageReady(cdp);
    await scrollExact(cdp, 0);
    await sleep(300);

    info.header = await detectHeader(cdp);

    // Capture crisp hero thumbnail strictly at scrollY === 0
    const deskShot = await cdp.send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(rawDir, 'desktop.png'), Buffer.from(deskShot.data, 'base64'));

    // Warm-up scroll down to trigger lazy content & scroll reveals, then STRICT return to 0
    const heightRes = await cdp.send('Runtime.evaluate', {
      expression: `(async () => {
        const maxH = Math.min(Math.max(document.body?.scrollHeight || 0, document.documentElement?.scrollHeight || 0), 20000);
        for (let y = 0; y <= maxH; y += 650) {
          window.scrollTo(0, y);
          await new Promise(r => setTimeout(r, 180));
        }
        window.scrollTo(0, maxH);
        await new Promise(r => setTimeout(r, 600));
        const imgs = Array.from(document.querySelectorAll('img'));
        await Promise.race([
          Promise.all(imgs.map(async (img) => {
            if (!img.complete) {
              await new Promise(res => {
                img.addEventListener('load', res, { once: true });
                img.addEventListener('error', res, { once: true });
              });
            }
            try { if (img.decode) await img.decode(); } catch {}
          })),
          new Promise(r => setTimeout(r, 4500))
        ]);
        return {
          title: document.title || '',
          height: Math.max(document.body?.scrollHeight || 0, document.documentElement?.scrollHeight || 0, 900)
        };
      })()`,
      awaitPromise: true,
      returnByValue: true,
    });

    const pageInfo = heightRes.result?.value || {};
    info.title = pageInfo.title || '';
    info.trueHeight = Math.round(pageInfo.height || 900);
    const targetH = Math.min(info.trueHeight, MAX_FULLPAGE_H);
    info.capturedHeight = targetH;

    // 2. SWITCH TO 1x DPR FOR STITCHED NATIVE 1440px FULL-PAGE CAPTURE
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: VIEWPORT_W,
      height: VIEWPORT_H,
      deviceScaleFactor: 1,
      mobile: false,
    });
    await disableSmoothScroll(cdp);
    const y0Actual = await scrollExact(cdp, 0);
    await sleep(600);

    const yPositions = [];
    for (let y = 0; y < targetH - VIEWPORT_H; y += VIEWPORT_H) yPositions.push(y);
    const lastY = Math.max(0, targetH - VIEWPORT_H);
    if (yPositions.length === 0 || yPositions[yPositions.length - 1] !== lastY) yPositions.push(lastY);

    const slices = [];
    for (let i = 0; i < yPositions.length; i++) {
      // On slices >= 1, hide ALL fixed/sticky chrome (< 320px tall) so headers/widgets NEVER repeat or float mid-page
      if (i === 1) {
        await cdp.send('Runtime.evaluate', {
          expression: `(() => {
            const fixedEls = Array.from(document.querySelectorAll('*')).filter(el => {
              const cs = getComputedStyle(el);
              if (cs.position !== 'fixed' && cs.position !== 'sticky') return false;
              const r = el.getBoundingClientRect();
              return r.height > 0 && r.height < 320;
            });
            window.__mithosHiddenFixed = fixedEls.map(el => ({ el, vis: el.style.visibility, op: el.style.opacity }));
            fixedEls.forEach(el => { el.style.visibility = 'hidden'; el.style.opacity = '0'; });
          })()`,
        });
      }

      const actualY = i === 0 ? y0Actual : await scrollExact(cdp, yPositions[i]);
      await sleep(320);
      const shot = await cdp.send('Page.captureScreenshot', { format: 'png' });
      const slicePath = path.join(rawDir, `slice_${String(i).padStart(2, '0')}.png`);
      fs.writeFileSync(slicePath, Buffer.from(shot.data, 'base64'));
      slices.push({ y: actualY, file: path.basename(slicePath) });
    }

    // Restore hidden fixed elements
    await cdp.send('Runtime.evaluate', {
      expression: `(window.__mithosHiddenFixed || []).forEach(({ el, vis, op }) => { el.style.visibility = vis; el.style.opacity = op; });`,
    });

    info.sliceCount = slices.length;
    info.slices = slices;

    // 3. MOBILE (390 x 844 @ 2x DPR, strictly scrollY === 0)
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: 390,
      height: 844,
      deviceScaleFactor: 2,
      mobile: true,
    });
    const mobLoad = cdp.once('Page.loadEventFired', 28000);
    await cdp.send('Page.navigate', { url: site.url });
    await mobLoad;
    await disableSmoothScroll(cdp);
    await waitForPageReady(cdp);
    await scrollExact(cdp, 0);
    await sleep(300);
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

function stitchAndConvert(results, makeVerify) {
  const py = `
import os, json
from PIL import Image

items = json.loads(${JSON.stringify(JSON.stringify(results))})
tmp_root = ${JSON.stringify(TMP_DIR)}
pub_root = ${JSON.stringify(PUBLIC_DIR)}
verify_root = ${JSON.stringify(VERIFY_DIR)}
make_verify = ${makeVerify ? 'True' : 'False'}

if make_verify:
    os.makedirs(verify_root, exist_ok=True)

for item in items:
    if not item.get('ok'):
        continue
    raw = os.path.join(tmp_root, item['slug'])
    out = os.path.join(pub_root, item['outDir'])
    os.makedirs(out, exist_ok=True)

    d_src = os.path.join(raw, 'desktop.png')
    if os.path.exists(d_src):
        im = Image.open(d_src).convert('RGB')
        if im.width != 1440:
            im = im.resize((1440, 900), Image.LANCZOS)
        dst = os.path.join(out, 'desktop.webp')
        im.save(dst, 'WEBP', quality=86, method=6)

    cap_h = item['capturedHeight']
    slices = item.get('slices', [])
    max_bottom = max([s['y'] + 900 for s in slices] + [cap_h])
    canvas = Image.new('RGB', (1440, min(max_bottom, 15500)), (10, 10, 14))
    for s in slices:
        sp = os.path.join(raw, s['file'])
        if not os.path.exists(sp):
            continue
        sim = Image.open(sp).convert('RGB')
        canvas.paste(sim, (0, int(s['y'])))

    fp_dst = os.path.join(out, 'fullpage.webp')
    canvas.save(fp_dst, 'WEBP', quality=82, method=5)
    print(f"  {item['slug']} | header={item['header']['position']}({item['header']['height']}px) | {canvas.width}x{canvas.height} ({os.path.getsize(fp_dst)//1024} KB)")

    if make_verify:
        w, h = canvas.size
        band_h = min(900, h)
        pcts = [0.0, 0.25, 0.50, 0.75, 1.0]
        sheet_w = 5 * 480
        sheet_h = int(480 * (band_h / w))
        sheet = Image.new('RGB', (sheet_w, sheet_h), (15, 15, 22))
        for idx, p in enumerate(pcts):
            y0 = int((h - band_h) * p)
            crop = canvas.crop((0, y0, w, y0 + band_h)).resize((480, sheet_h), Image.LANCZOS)
            sheet.paste(crop, (idx * 480, 0))
        sheet.save(os.path.join(verify_root, f"{item['slug']}-v3.jpg"), 'JPEG', quality=84)

    m_src = os.path.join(raw, 'mobile.png')
    if os.path.exists(m_src):
        mim = Image.open(m_src).convert('RGB')
        mim.save(os.path.join(out, 'mobile.webp'), 'WEBP', quality=86, method=6)
`;
  const res = spawnSync('python', ['-c', py], { encoding: 'utf-8' });
  if (res.stdout) process.stdout.write(res.stdout);
  if (res.stderr) process.stderr.write(res.stderr);
}

async function main() {
  const onlyArg = process.argv.find((a) => a.startsWith('--only='))?.split('=')[1];
  const makeVerify = process.argv.includes('--verify');
  const targets = onlyArg ? SITES.filter((s) => s.slug === onlyArg) : SITES;

  fs.mkdirSync(TMP_DIR, { recursive: true });
  const browserPath = findBrowser();
  const port = 9335;
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mithos-v3-'));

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
    throw new Error('Headless browser failed to start.');
  }

  const results = [];
  try {
    for (const site of targets) {
      console.log(`Capturing ${site.slug}...`);
      let r = await captureSite(port, site);
      if (!r.ok) {
        console.log(`  Retry ${site.slug}: ${r.error}`);
        r = await captureSite(port, site);
      }
      results.push(r);
      console.log(`  ${r.ok ? 'OK' : 'FAIL'} | header=${r.header.position}(${r.header.height}px) | trueH=${r.trueHeight} | slices=${r.sliceCount}`);
    }
  } finally {
    proc.kill();
    try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
  }

  stitchAndConvert(results, makeVerify);
  fs.writeFileSync(path.join(ROOT, 'scripts', 'capture-manifest.json'), JSON.stringify(results, null, 2));
  fs.rmSync(TMP_DIR, { recursive: true, force: true });
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
