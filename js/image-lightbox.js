/**
 * Image lightbox for article images.
 *
 * Butterfly's lazyload swaps `src` for a placeholder and keeps the real URL in
 * `data-lazy-src`, so the lightbox reads the real URL from there (falling back
 * to `src`). Clicking an article image opens it full screen. Click the backdrop,
 * the close button, or press Esc to close.
 */
(function () {
  'use strict';

  const PLACEHOLDER_HINT = 'friend_404';

  function realSrc(img) {
    const lazy = img.getAttribute('data-lazy-src');
    if (lazy) return lazy;
    const src = img.currentSrc || img.src;
    return src && src.indexOf(PLACEHOLDER_HINT) === -1 ? src : '';
  }

  // Build the overlay once
  const overlay = document.createElement('div');
  overlay.className = 'lb-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.innerHTML =
    '<button type="button" class="lb-close" aria-label="关闭">&times;</button>' +
    '<img class="lb-img" alt="">';
  document.body.appendChild(overlay);

  const lbImg = overlay.querySelector('.lb-img');
  const lbClose = overlay.querySelector('.lb-close');

  function open(src, alt) {
    lbImg.alt = alt || '';
    lbImg.src = src;
    overlay.classList.add('lb-open');
    document.documentElement.classList.add('lb-lock');
  }

  function close() {
    overlay.classList.remove('lb-open');
    document.documentElement.classList.remove('lb-lock');
  }

  overlay.addEventListener('click', (e) => {
    // Close on backdrop or close button, but not when clicking the image itself.
    if (e.target !== lbImg) close();
  });
  lbClose.addEventListener('click', close);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('lb-open')) close();
  });

  // Delegated click handler on article images (works for lazy-loaded and re-rendered content)
  document.addEventListener('click', (e) => {
    const img = e.target;
    if (!(img instanceof HTMLImageElement)) return;
    if (!img.closest('#article-container')) return;
    if (img.closest('a')) return; // keep linked images behaving as links
    const src = realSrc(img);
    if (!src) return;
    e.preventDefault();
    open(src, img.alt);
  });
})();
