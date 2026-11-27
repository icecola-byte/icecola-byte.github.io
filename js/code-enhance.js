/**
 * Code block copy feedback.
 *
 * Butterfly builds the copy button at runtime (main.js -> highlightToolsFn) and
 * shows its own `.copy-notice` tooltip after a successful copy. This script only
 * adds a visual state (`copy-done`) to the button the user clicked, for a short
 * time. It does not replace the theme's copy logic.
 */
(function () {
  'use strict';

  const BUTTON_STATE_MS = 1600;
  let lastClickedCopyButton = null;

  // Remember which copy button was clicked (event delegation, works after re-render).
  document.addEventListener('click', (e) => {
    const btn = e.target.closest && e.target.closest('.highlight-tools .copy-button');
    if (btn) lastClickedCopyButton = btn;
  }, true);

  // The theme appends `.copy-notice` to <body> only after a successful copy.
  const noticeObserver = new MutationObserver((mutations) => {
    for (const m of mutations) {
      for (const node of m.addedNodes) {
        if (node.nodeType !== 1 || !node.classList) continue;
        if (!node.classList.contains('copy-notice')) continue;
        const btn = lastClickedCopyButton;
        if (!btn || !btn.isConnected) continue;
        btn.classList.add('copy-done');
        setTimeout(() => btn.classList.remove('copy-done'), BUTTON_STATE_MS);
      }
    }
  });

  noticeObserver.observe(document.body, { childList: true });
})();
