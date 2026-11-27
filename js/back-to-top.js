/**
 * Back to Top Progress Ring - 返回顶部进度环
 * Draws a circular progress ring around the back-to-top button
 * that fills up as the user scrolls down the page.
 */
(function () {
  'use strict';

  function init() {
    const goUp = document.getElementById('go-up');
    if (!goUp) return;

    // Avoid double init (e.g. after pjax navigation)
    if (goUp.dataset.ringInit) return;
    goUp.dataset.ringInit = 'true';

    goUp.classList.add('go-up-ring');

    function updateRing() {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const percent = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;

      goUp.style.setProperty('--scroll-progress', percent.toFixed(1));
    }

    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          updateRing();
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });

    window.addEventListener('resize', updateRing, { passive: true });

    updateRing();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }

  // Re-init after pjax page transitions, if the theme uses pjax
  document.addEventListener('pjax:complete', init);

})();
