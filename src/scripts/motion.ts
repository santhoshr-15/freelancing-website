// Performance-first interaction & animation engine.
// Zero idle polling, batched rAF pointer geometry, offscreen animation pausing,
// native Web Animations API reveals, and full cleanup on Astro view transitions.
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;

const all = <T extends Element>(sel: string, root: ParentNode = document): T[] =>
  Array.from(root.querySelectorAll<T>(sel));
const one = <T extends Element>(sel: string, root: ParentNode = document): T | null =>
  root.querySelector<T>(sel);

let activeCleanup: (() => void) | null = null;

export function initMotionEngine(): void {
  if (typeof window === 'undefined') return;
  activeCleanup?.();

  const controller = new AbortController();
  const { signal } = controller;
  const cleanup: Array<() => void> = [];

  const watch = (
    targets: Element[],
    callback: (entry: IntersectionObserverEntry, observer: IntersectionObserver) => void,
    options?: IntersectionObserverInit
  ) => {
    if (!targets.length || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => callback(entry, observer)),
      options
    );
    targets.forEach((el) => observer.observe(el));
    cleanup.push(() => observer.disconnect());
  };

  // 1. Native Web Animations reveals (replaces heavy GSAP/ScrollTrigger download on homepage)
  const money = new Intl.NumberFormat('en-IN');
  function animateCounter(el: HTMLElement) {
    const full = Number(el.dataset.countTo || 0);
    const start = performance.now();
    let last = -Infinity;
    let frame = 0;

    const tick = (now: number) => {
      const t = reduced() ? 1 : Math.min(1, Math.max(0, (now - start) / 1200));
      if (now - last >= 45 || t === 1) {
        const next = money.format(Math.round(full * (1 - (1 - t) ** 3)));
        if (next !== el.textContent) el.textContent = next;
        last = now;
      }
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    cleanup.push(() => cancelAnimationFrame(frame));
  }

  watch(
    all('[data-reveal], [data-stagger-group], [data-count-to]'),
    (entry, observer) => {
      if (!entry.isIntersecting) return;
      const el = entry.target as HTMLElement;
      observer.unobserve(el);

      if (el.hasAttribute('data-count-to')) {
        animateCounter(el);
        return;
      }

      if (reduced() || !el.animate || entry.boundingClientRect.top < window.innerHeight * 0.34) {
        return;
      }

      const isGroup = el.hasAttribute('data-stagger-group');
      const items = isGroup ? all<HTMLElement>('[data-stagger-item]', el) : [el];
      const startMap: Record<string, string> = {
        left: 'translateX(-32px)',
        right: 'translateX(32px)',
        scale: 'translateY(24px) scale(0.95)',
      };
      const startTransform = startMap[el.dataset.reveal || ''] || 'translateY(24px)';

      items.forEach((target, idx) => {
        if (target.contains(document.activeElement)) return;
        target.animate(
          [
            { opacity: 0, transform: startTransform },
            { opacity: 1, transform: 'none' },
          ],
          {
            duration: isGroup ? 680 : 780,
            delay: idx * 72,
            easing: 'cubic-bezier(0.17, 0.85, 0.25, 1)',
            fill: 'backwards',
          }
        );
      });
    },
    { rootMargin: '0px 0px 4% 0px' }
  );

  // 2. Pause decorative animations offscreen & in background tabs
  watch(
    all('.marquee-section, .contact-sec, .site-footer, .pricing-sec, .solutions-sec, #why-us, #faq, .legal-sec'),
    (entry) => {
      entry.target.toggleAttribute('data-resting', !entry.isIntersecting);
    },
    { rootMargin: '80px 0px' }
  );

  document.addEventListener(
    'visibilitychange',
    () => document.documentElement.toggleAttribute('data-background', document.hidden),
    { signal }
  );

  // 3. Single batched rAF pointer handler (no synchronous layout thrashing, no touch tracking)
  const pending = new Map<HTMLElement, { x: number; y: number }>();
  let pointerFrame = 0;

  const paintPointers = () => {
    pointerFrame = 0;
    const reads: Array<[HTMLElement, number, number, number, number]> = [];
    pending.forEach(({ x, y }, el) => {
      const r = el.getBoundingClientRect();
      if (r.width && r.height) reads.push([el, x - r.left, y - r.top, r.width, r.height]);
    });
    pending.clear();

    for (const [el, x, y, w, h] of reads) {
      if (el.hasAttribute('data-magnetic')) {
        el.style.translate = `${((x - w / 2) * 0.24).toFixed(1)}px ${((y - h / 2) * 0.24).toFixed(1)}px`;
      }
      if (el.hasAttribute('data-tilt')) {
        const level = Number(el.dataset.tilt) || 5;
        const rx = ((0.5 - y / h) * level).toFixed(2);
        const ry = ((x / w - 0.5) * level).toFixed(2);
        el.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
      }
      if (el.classList.contains('spotlight-surface')) {
        el.style.setProperty('--mx', `${Math.round(x)}px`);
        el.style.setProperty('--my', `${Math.round(y)}px`);
      }
    }
  };

  if (finePointer() && !reduced()) {
    all<HTMLElement>('[data-magnetic], [data-tilt], .spotlight-surface').forEach((el) => {
      el.addEventListener(
        'pointermove',
        (e: PointerEvent) => {
          if (e.pointerType !== 'mouse' || reduced()) return;
          pending.set(el, { x: e.clientX, y: e.clientY });
          if (!pointerFrame) pointerFrame = requestAnimationFrame(paintPointers);
        },
        { signal, passive: true }
      );
      el.addEventListener(
        'pointerleave',
        () => {
          pending.delete(el);
          el.style.removeProperty('translate');
          el.style.removeProperty('transform');
          el.style.removeProperty('--mx');
          el.style.removeProperty('--my');
        },
        { signal, passive: true }
      );
    });

    // Lightweight custom cursor & smooth trail (mouse-only)
    const dot = one<HTMLElement>('[data-cursor-dot]');
    const trail = one<HTMLElement>('[data-cursor-trail]');
    if (dot && trail) {
      let mx = -100, my = -100, tx = -100, ty = -100, raf = 0, running = false;
      const tickCursor = () => {
        tx += (mx - tx) * 0.16;
        ty += (my - ty) * 0.16;
        dot.style.translate = `${mx}px ${my}px`;
        trail.style.translate = `${tx}px ${ty}px`;
        if (Math.abs(mx - tx) > 0.25 || Math.abs(my - ty) > 0.25) {
          raf = requestAnimationFrame(tickCursor);
        } else {
          running = false;
        }
      };

      window.addEventListener(
        'pointermove',
        (e: PointerEvent) => {
          if (e.pointerType !== 'mouse') return;
          mx = e.clientX;
          my = e.clientY;
          if (!dot.classList.contains('is-active')) {
            tx = mx;
            ty = my;
            dot.classList.add('is-active');
            trail.classList.add('is-active');
          }
          const labeled = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-cursor]');
          if (labeled?.dataset.cursor) {
            trail.classList.add('has-label');
            if (trail.textContent !== labeled.dataset.cursor) trail.textContent = labeled.dataset.cursor;
          } else {
            trail.classList.remove('has-label');
            if (trail.textContent) trail.textContent = '';
          }
          if (!running) {
            running = true;
            raf = requestAnimationFrame(tickCursor);
          }
        },
        { signal, passive: true }
      );

      document.addEventListener(
        'pointerleave',
        () => {
          dot.classList.remove('is-active');
          trail.classList.remove('is-active');
          cancelAnimationFrame(raf);
          running = false;
        },
        { signal, passive: true }
      );
      cleanup.push(() => cancelAnimationFrame(raf));
    }
  }
  cleanup.push(() => cancelAnimationFrame(pointerFrame));

  // 4. Secondary page floating nav, services dropdown & drawer
  const nav = one<HTMLElement>('[data-site-nav]');
  const navDropdown = one<HTMLDetailsElement>('[data-nav-dropdown]');
  if (navDropdown) {
    document.addEventListener(
      'click',
      (e) => {
        if (navDropdown.open && !navDropdown.contains(e.target as Node)) {
          navDropdown.open = false;
        }
      },
      { signal }
    );
    document.addEventListener(
      'keydown',
      (e) => {
        if (e.key === 'Escape' && navDropdown.open) {
          navDropdown.open = false;
          navDropdown.querySelector('summary')?.focus();
        }
      },
      { signal }
    );
  }
  const drawer = one<HTMLElement>('[data-mobile-drawer]');
  const toggle = one<HTMLButtonElement>('[data-menu-toggle]');
  if (nav) {
    const updateNav = () => nav.classList.toggle('is-scrolled', window.scrollY > 30);
    window.addEventListener('scroll', updateNav, { signal, passive: true });
    updateNav();
  }
  if (drawer && toggle) {
    const setDrawer = (open: boolean) => {
      toggle.classList.toggle('is-open', open);
      drawer.classList.toggle('is-open', open);
      drawer.inert = !open;
      drawer.setAttribute('aria-hidden', String(!open));
      toggle.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
      (open ? one<HTMLElement>('[data-drawer-close]', drawer) : toggle)?.focus({ preventScroll: true });
    };
    drawer.inert = true;
    toggle.addEventListener('click', () => setDrawer(drawer.inert), { signal });
    drawer.addEventListener(
      'click',
      (e) => {
        if ((e.target as Element).closest('[data-drawer-close], [data-drawer-link]')) setDrawer(false);
      },
      { signal }
    );
    document.addEventListener(
      'keydown',
      (e) => {
        if (e.key === 'Escape' && !drawer.inert) setDrawer(false);
      },
      { signal }
    );
  }

  // 5. Delegated click handler: back-to-top, service pre-selection, button ripples
  const serviceSelect = one<HTMLSelectElement>('#enquiry-service');
  document.addEventListener(
    'click',
    (ev) => {
      const target = (ev.target as Element | null)?.closest<HTMLElement>('a, button');
      if (!target) return;

      if (target.matches('[data-back-to-top]')) {
        window.scrollTo({ top: 0, behavior: reduced() ? 'instant' : 'smooth' });
        one<HTMLElement>('.mn-brand, .nav-brand')?.focus({ preventScroll: true });
        return;
      }

      if (target.dataset.selectService && serviceSelect) {
        const desired = target.dataset.selectService.toLowerCase();
        const opt = Array.from(serviceSelect.options).find((o) => o.value.toLowerCase() === desired);
        if (opt && serviceSelect.value !== opt.value) {
          serviceSelect.value = opt.value;
          serviceSelect.dispatchEvent(new Event('change', { bubbles: true }));
        }
      }

      if (target.classList.contains('btn-fx') && !reduced() && ev.detail) {
        const b = target.getBoundingClientRect();
        const size = Math.max(b.width, b.height);
        const ring = document.createElement('span');
        ring.className = 'ripple-ring';
        ring.style.cssText = `width:${size}px;height:${size}px;left:${ev.clientX - b.left - size / 2}px;top:${ev.clientY - b.top - size / 2}px`;
        target.appendChild(ring);
        setTimeout(() => ring.remove(), 660);
      }
    },
    { signal }
  );

  // 6. Marquee pause/resume control
  const ticker = one<HTMLButtonElement>('[data-marquee-toggle]');
  const wrap = one<HTMLElement>('[data-marquee-wrap]');
  const label = one<HTMLElement>('[data-marquee-label]');
  if (ticker && wrap && label) {
    ticker.addEventListener(
      'click',
      () => {
        const paused = wrap.classList.toggle('is-paused');
        ticker.setAttribute('aria-pressed', String(paused));
        label.textContent = paused ? 'Resume Motion' : 'Pause Motion';
      },
      { signal }
    );
  }

  activeCleanup = () => {
    controller.abort();
    cleanup.forEach((fn) => fn());
  };

  document.addEventListener(
    'astro:before-swap',
    () => {
      activeCleanup?.();
      activeCleanup = null;
    },
    { once: true }
  );
}
