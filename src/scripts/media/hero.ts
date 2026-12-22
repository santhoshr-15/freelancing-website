// Keep the posters visible until the first paint and stop decoding offscreen.
export function setupHeroVideos() {
  const videos = document.querySelectorAll<HTMLVideoElement>('.mn-card-video');
  if (!videos.length || videos[0].dataset.ready) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  const visible = new Set<HTMLVideoElement>();
  const sync = () => {
    for (const video of videos) {
      if (document.hidden || reduced.matches || connection?.saveData || !visible.has(video)) {
        video.pause();
      } else if (video.paused) {
        video.muted = true;
        video.play().catch(() => { /* Autoplay blocked. Keep the poster. */ });
      }
    }
  };
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const video = entry.target as HTMLVideoElement;
      if (entry.intersectionRatio >= 0.1) visible.add(video);
      else visible.delete(video);
    }
    sync();
  }, { threshold: 0.1 });
  const abort = new AbortController();
  const options = { signal: abort.signal };
  videos.forEach(video => {
    video.dataset.ready = '1';
    video.addEventListener('error', () => { video.style.opacity = '0'; }, options);
  });
  const start = () => videos.forEach(video => observer.observe(video));
  if (document.readyState === 'complete') start();
  else window.addEventListener('load', start, { ...options, once: true });
  reduced.addEventListener('change', sync, options);
  document.addEventListener('visibilitychange', sync, options);
  document.addEventListener('astro:before-swap', () => {
    observer.disconnect();
    abort.abort();
    videos.forEach(video => { video.pause(); delete video.dataset.ready; });
  }, { once: true });
}
