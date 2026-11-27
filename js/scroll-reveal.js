/**
 * Scroll reveal for article text blocks and lazy-loaded images.
 *
 * Text blocks fade and slide in when they enter the viewport, in document order.
 * Article images reveal from the top after the real image has loaded.
 */
(function () {
  'use strict';

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const TEXT_SELECTOR = [
    '#article-container > p',
    '#article-container > h1',
    '#article-container > h2',
    '#article-container > h3',
    '#article-container > h4',
    '#article-container > ul',
    '#article-container > ol',
    '#article-container > blockquote',
    '#article-container > figure.highlight',
    '#article-container > .note',
    '#article-container > .table-wrap'
  ].join(',');

  const blocks = Array.from(document.querySelectorAll(TEXT_SELECTOR));

  // ---- Text blocks: fade in as they enter the viewport, top to bottom ----
  if (blocks.length) {
    blocks.forEach((el) => el.classList.add('scroll-reveal'));

    const io = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

      visible.forEach((entry, i) => {
        io.unobserve(entry.target);
        setTimeout(() => entry.target.classList.add('scroll-reveal-visible'), i * 80);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    blocks.forEach((el) => io.observe(el));
  }

  // ---- Article images: reveal after lazy load and when entering the viewport ----
  const PLACEHOLDER = 'data:image/gif;base64';
  const images = Array.from(document.querySelectorAll('#article-container img'));
  const loaded = new WeakSet();
  const inView = new WeakSet();

  const isRealLoaded = (img) => img.complete && img.naturalWidth > 0 && !img.src.startsWith(PLACEHOLDER);

  const tryReveal = (img) => {
    if (loaded.has(img) && inView.has(img) && !img.classList.contains('img-reveal-play')) {
      img.classList.add('img-reveal-play');
    }
  };

  const viewObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      inView.add(entry.target);
      viewObserver.unobserve(entry.target);
      tryReveal(entry.target);
    });
  }, { threshold: 0.2, rootMargin: '0px 0px -40px 0px' });

  images.forEach((img) => {
    const markLoaded = () => {
      if (img.src.startsWith(PLACEHOLDER)) return;
      loaded.add(img);
      tryReveal(img);
    };

    if (isRealLoaded(img)) markLoaded();
    else img.addEventListener('load', markLoaded);

    viewObserver.observe(img);
  });
})();
