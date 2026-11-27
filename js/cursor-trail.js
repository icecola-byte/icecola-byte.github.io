/**
 * Cursor Trail Effect - 光标光晕跟随效果
 * Creates a glowing aura that follows the mouse cursor
 */
(function() {
  'use strict';

  // Check for reduced motion preference
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  // Only run on desktop devices (screen width > 768px)
  if (window.innerWidth <= 768) {
    return;
  }

  // Create cursor glow elements
  const cursorGlow = document.createElement('div');
  cursorGlow.className = 'cursor-glow';

  const cursorGlowInner = document.createElement('div');
  cursorGlowInner.className = 'cursor-glow-inner';

  document.body.appendChild(cursorGlow);
  document.body.appendChild(cursorGlowInner);

  // Mouse position tracking
  let mouseX = 0;
  let mouseY = 0;
  let currentX = 0;
  let currentY = 0;
  let currentInnerX = 0;
  let currentInnerY = 0;

  // Smooth interpolation settings
  const ease = 0.15;
  const easeInner = 0.25;

  // Update mouse position on mousemove
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  // Animation loop for smooth following
  function animate() {
    // Interpolate outer glow (slower)
    currentX += (mouseX - currentX) * ease;
    currentY += (mouseY - currentY) * ease;

    // Interpolate inner glow (faster)
    currentInnerX += (mouseX - currentInnerX) * easeInner;
    currentInnerY += (mouseY - currentInnerY) * easeInner;

    // Apply transforms
    cursorGlow.style.transform = `translate(${currentX}px, ${currentY}px)`;
    cursorGlowInner.style.transform = `translate(${currentInnerX}px, ${currentInnerY}px)`;

    requestAnimationFrame(animate);
  }

  // Start animation
  animate();

  // Enhance glow on interactive elements
  const interactiveElements = 'a, button, [role="button"], input, textarea, select, .recent-post-item, .card-widget';

  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(interactiveElements)) {
      cursorGlow.classList.add('cursor-glow-active');
      cursorGlowInner.classList.add('cursor-glow-active');
    }
  });

  document.addEventListener('mouseout', (e) => {
    if (e.target.closest(interactiveElements)) {
      cursorGlow.classList.remove('cursor-glow-active');
      cursorGlowInner.classList.remove('cursor-glow-active');
    }
  });

  // Hide glow when mouse leaves window
  document.addEventListener('mouseleave', () => {
    cursorGlow.style.opacity = '0';
    cursorGlowInner.style.opacity = '0';
  });

  document.addEventListener('mouseenter', () => {
    cursorGlow.style.opacity = '1';
    cursorGlowInner.style.opacity = '1';
  });

})();
