/**
 * Ripple Click Effect - 涟漪点击效果
 * Creates an expanding ripple animation on click
 */
(function() {
  'use strict';

  // Check for reduced motion preference
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  // Elements that should have ripple effect
  const rippleSelectors = `
    .recent-post-item,
    .card-widget,
    .card-category-list-link,
    .card-tag-cloud a,
    button,
    .btn,
    a.headerlink,
    #rightside button,
    #rightside a,
    .toc-link
  `;

  // Create ripple effect
  function createRipple(event) {
    const element = event.currentTarget;

    // Check if element already has position set
    const position = window.getComputedStyle(element).position;
    if (position === 'static') {
      element.style.position = 'relative';
    }

    // Ensure overflow is hidden for ripple to stay within bounds
    const overflow = window.getComputedStyle(element).overflow;
    if (overflow === 'visible') {
      element.style.overflow = 'hidden';
    }

    // Create ripple element
    const ripple = document.createElement('span');
    ripple.className = 'ripple-effect';

    // Get click position relative to element
    const rect = element.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    // Calculate ripple size (diagonal of element for full coverage)
    const size = Math.max(rect.width, rect.height) * 2;

    // Set ripple position and size
    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${x - size / 2}px`;
    ripple.style.top = `${y - size / 2}px`;

    // Add ripple to element
    element.appendChild(ripple);

    // Remove ripple after animation completes
    setTimeout(() => {
      if (ripple.parentElement) {
        ripple.parentElement.removeChild(ripple);
      }
    }, 600);
  }

  // Add click listeners to all ripple elements
  function initRipples() {
    const elements = document.querySelectorAll(rippleSelectors);

    elements.forEach(element => {
      // Skip if already has ripple listener
      if (element.dataset.rippleInit) {
        return;
      }

      element.dataset.rippleInit = 'true';
      element.addEventListener('click', createRipple);
    });
  }

  // Initialize on page load
  initRipples();

  // Re-initialize after dynamic content loads (for Hexo's pagination, etc.)
  if (window.MutationObserver) {
    const observer = new MutationObserver(() => {
      initRipples();
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
  }

})();
