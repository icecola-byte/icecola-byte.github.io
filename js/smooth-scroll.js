/**
 * Smooth Scroll - 平滑滚动
 * Smooth scrolling for anchor links, TOC, and back-to-top
 */
(function() {
  'use strict';

  // Check for reduced motion preference
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  // Offset for fixed header
  const headerOffset = 80;

  // Smooth scroll function
  function smoothScrollTo(targetY, duration = 800) {
    const startY = window.pageYOffset || document.documentElement.scrollTop;
    const distance = targetY - startY;
    const startTime = performance.now();

    // Easing function (ease-in-out cubic)
    function easeInOutCubic(t) {
      return t < 0.5
        ? 4 * t * t * t
        : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    function animate(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const ease = easeInOutCubic(progress);

      window.scrollTo(0, startY + distance * ease);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    }

    requestAnimationFrame(animate);
  }

  // Handle anchor link clicks
  function handleAnchorClick(e) {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;

    const href = link.getAttribute('href');
    if (!href || href === '#' || href === '#top') {
      // Handle back to top
      if (href === '#' || href === '#top') {
        e.preventDefault();
        smoothScrollTo(0);
      }
      return;
    }

    // Find target element
    const targetId = href.slice(1);
    const targetElement = document.getElementById(targetId);

    if (targetElement) {
      e.preventDefault();

      // Calculate target position with offset
      const targetY = targetElement.getBoundingClientRect().top +
                      window.pageYOffset -
                      headerOffset;

      smoothScrollTo(Math.max(0, targetY));

      // Update URL without jumping
      if (history.pushState) {
        history.pushState(null, null, href);
      }
    }
  }

  // Add click listeners to all anchor links
  document.addEventListener('click', handleAnchorClick);

  // Handle back-to-top button specifically
  const backToTopButton = document.getElementById('go-up');
  if (backToTopButton) {
    backToTopButton.addEventListener('click', (e) => {
      e.preventDefault();
      smoothScrollTo(0);
    });
  }

  // Smooth scroll on page load if there's a hash
  window.addEventListener('load', () => {
    if (window.location.hash) {
      const targetId = window.location.hash.slice(1);
      const targetElement = document.getElementById(targetId);

      if (targetElement) {
        // Small delay to ensure page is fully loaded
        setTimeout(() => {
          const targetY = targetElement.getBoundingClientRect().top +
                          window.pageYOffset -
                          headerOffset;
          smoothScrollTo(Math.max(0, targetY), 600);
        }, 100);
      }
    }
  });

})();
