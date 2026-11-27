/**
 * Card 3D Tilt Effect - 卡片3D倾斜交互
 * Cards tilt based on mouse position for a 3D perspective effect
 */
(function() {
  'use strict';

  // Check for reduced motion preference
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  // Only run on desktop devices
  if (window.innerWidth <= 768) {
    return;
  }

  // Configuration
  const maxTilt = 8; // Maximum tilt angle in degrees
  const perspective = 1000; // 3D perspective value
  const scale = 1.02; // Slight scale on hover
  const speed = 400; // Transition speed in ms

  // Select all tiltable cards
  const cards = document.querySelectorAll('.recent-post-item, .card-widget');

  cards.forEach(card => {
    // Add perspective to parent if needed
    card.style.transformStyle = 'preserve-3d';
    card.style.transition = `transform ${speed}ms cubic-bezier(0.23, 1, 0.32, 1)`;

    // Create dynamic light element
    const lightElement = document.createElement('div');
    lightElement.className = 'card-dynamic-light';
    card.appendChild(lightElement);

    // Check for dark theme
    const isDarkTheme = () => document.documentElement.getAttribute('data-theme') === 'dark';

    card.addEventListener('mouseenter', function() {
      // Add scale on enter
      this.style.willChange = 'transform';
    });

    card.addEventListener('mousemove', function(e) {
      // Get card dimensions and position
      const rect = this.getBoundingClientRect();
      const cardWidth = rect.width;
      const cardHeight = rect.height;

      // Calculate mouse position relative to card center
      const centerX = rect.left + cardWidth / 2;
      const centerY = rect.top + cardHeight / 2;
      const mouseX = e.clientX - centerX;
      const mouseY = e.clientY - centerY;

      // Calculate rotation angles (inverted for natural feel)
      const rotateX = (mouseY / cardHeight) * maxTilt;
      const rotateY = -(mouseX / cardWidth) * maxTilt;

      // Calculate light position for subtle glow effect
      const lightX = ((mouseX / cardWidth) + 0.5) * 100;
      const lightY = ((mouseY / cardHeight) + 0.5) * 100;

      // Apply 3D transform
      this.style.transform = `
        perspective(${perspective}px)
        rotateX(${-rotateX}deg)
        rotateY(${rotateY}deg)
        scale(${scale})
      `;

      // Update dynamic light position
      const gradientColor = isDarkTheme()
        ? 'rgba(121, 184, 189, 0.2)'
        : 'rgba(57, 135, 127, 0.15)';

      lightElement.style.background = `
        radial-gradient(
          600px circle at ${lightX}% ${lightY}%,
          ${gradientColor},
          transparent 40%
        )
      `;
    });

    card.addEventListener('mouseleave', function() {
      // Reset transform
      this.style.transform = `
        perspective(${perspective}px)
        rotateX(0deg)
        rotateY(0deg)
        scale(1)
      `;
      this.style.willChange = 'auto';
    });
  });

  // Handle window resize
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      // Reload on resize if switching to/from mobile
      if (window.innerWidth <= 768) {
        location.reload();
      }
    }, 250);
  });

})();
