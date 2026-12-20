// Reserve the full grid at first paint. Fetch the artwork and code only when
// approaching the process map, including direct links and keyboard navigation.
function prepare(el) {
  if (el.dataset.loader) return;
  el.dataset.loader = '1';
  let dispose, observer, loading = false;
  const ctrl = new AbortController();
  const opts = { signal: ctrl.signal };

  const start = async () => {
    if (loading || ctrl.signal.aborted) return;
    loading = true;
    observer?.disconnect();
    el.dataset.near = '';
    try {
      const { mountJourney } = await import('./journey.js');
      if (ctrl.signal.aborted || !el.isConnected) return;
      el.dataset.mounted = '1';
      dispose = mountJourney(el);
    } catch (error) {
      loading = false;
      delete el.dataset.mounted;
      el.dataset.fallback = '';
      console.warn('Process map fallback', error);
    }
  };

  if (!('IntersectionObserver' in window) || location.hash === '#process') {
    start();
  } else {
    observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) start();
      },
      { rootMargin: '950px 0px' }
    );
    observer.observe(el);
    for (const a of document.querySelectorAll('a[href="#process"],a[href="/#process"]')) {
      a.addEventListener('pointerenter', start, opts);
      a.addEventListener('focus', start, opts);
      a.addEventListener('click', start, opts);
    }
    el.addEventListener('focusin', start, opts);
    el.addEventListener('pointerdown', start, opts);
  }

  document.addEventListener(
    'astro:before-swap',
    () => {
      ctrl.abort();
      observer?.disconnect();
      dispose?.();
      delete el.dataset.loader;
      delete el.dataset.mounted;
    },
    { once: true }
  );
}

const setup = () => document.querySelectorAll('.jny').forEach(prepare);
setup();
document.addEventListener('astro:page-load', setup);
