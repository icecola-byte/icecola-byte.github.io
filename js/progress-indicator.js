/**
 * Reading Progress Indicator - 阅读进度指示器
 * Shows a progress bar at the top indicating reading progress through the article
 */
(function() {
  'use strict';

  // Only run on article pages
  const articleContainer = document.getElementById('article-container');
  if (!articleContainer) {
    return;
  }

  // Create progress bar element
  const progressBar = document.createElement('div');
  progressBar.className = 'reading-progress-bar';

  const progressFill = document.createElement('div');
  progressFill.className = 'reading-progress-fill';

  progressBar.appendChild(progressFill);
  document.body.appendChild(progressBar);

  // Calculate and update progress
  function updateProgress() {
    // Get article position and dimensions
    const articleRect = articleContainer.getBoundingClientRect();
    const articleTop = articleRect.top + window.pageYOffset;
    const articleHeight = articleRect.height;

    // Current scroll position
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    // Viewport height
    const viewportHeight = window.innerHeight;

    // Calculate progress
    // Start counting from when article top enters viewport
    const scrollStart = articleTop - viewportHeight * 0.2;
    const scrollEnd = articleTop + articleHeight - viewportHeight * 0.8;
    const scrollDistance = scrollEnd - scrollStart;

    let progress = 0;
    if (scrollTop < scrollStart) {
      progress = 0;
    } else if (scrollTop > scrollEnd) {
      progress = 100;
    } else {
      progress = ((scrollTop - scrollStart) / scrollDistance) * 100;
    }

    // Update progress bar width
    progressFill.style.width = `${Math.min(Math.max(progress, 0), 100)}%`;

    // Add completed class when finished reading
    if (progress >= 100) {
      progressBar.classList.add('reading-complete');
    } else {
      progressBar.classList.remove('reading-complete');
    }

    // Show/hide progress bar based on scroll position
    if (scrollTop > scrollStart - 100) {
      progressBar.classList.add('reading-progress-visible');
    } else {
      progressBar.classList.remove('reading-progress-visible');
    }
  }

  // Update on scroll with throttling for performance
  let ticking = false;
  function onScroll() {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        updateProgress();
        ticking = false;
      });
      ticking = true;
    }
  }

  // Listen for scroll events
  window.addEventListener('scroll', onScroll, { passive: true });

  // Initial update
  updateProgress();

  // Update on window resize
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(updateProgress, 150);
  }, { passive: true });

})();
