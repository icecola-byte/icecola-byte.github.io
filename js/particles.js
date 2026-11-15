(function () {
  'use strict'

  if (window.matchMedia && window.matchMedia('print').matches) return

  function init() {
    if (document.getElementById('tech-particles')) return

    const canvas = document.createElement('canvas')
    canvas.id = 'tech-particles'
    canvas.setAttribute('aria-hidden', 'true')
    document.body.insertBefore(canvas, document.body.firstChild)

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const pointer = { x: -1000, y: -1000, active: false }
    let nodes = []
    let width = 0
    let height = 0
    let frame = 0
    let lastTime = 0

    function randomNode() {
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.16,
        vy: (Math.random() - 0.5) * 0.16,
        radius: 0.8 + Math.random() * 1.25
      }
    }

    function resize() {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * ratio)
      canvas.height = Math.floor(height * ratio)
      canvas.style.width = width + 'px'
      canvas.style.height = height + 'px'
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)

      const compact = width <= 768
      const targetCount = compact
        ? Math.max(18, Math.min(32, Math.round(width * height / 22000)))
        : Math.max(32, Math.min(92, Math.round(width * height / 15500)))

      if (nodes.length < targetCount) {
        while (nodes.length < targetCount) nodes.push(randomNode())
      } else if (nodes.length > targetCount) {
        nodes.length = targetCount
      }
    }

    function palette() {
      const dark = document.documentElement.dataset.theme === 'dark'
      return dark
        ? { point: 'rgba(124, 220, 228, .58)', line: 'rgba(124, 220, 228, .16)', glow: 'rgba(124, 220, 228, .16)' }
        : { point: 'rgba(56, 112, 129, .42)', line: 'rgba(56, 112, 129, .14)', glow: 'rgba(56, 112, 129, .12)' }
    }

    function draw() {
      const colors = palette()
      const compact = width <= 768
      const linkDistance = compact ? 112 : 148
      const maxLinks = compact ? 2 : 3

      ctx.clearRect(0, 0, width, height)
      ctx.lineWidth = 0.7

      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i]
        let links = 0

        for (let j = i + 1; j < nodes.length; j++) {
          if (links >= maxLinks) break
          const other = nodes[j]
          const dx = node.x - other.x
          const dy = node.y - other.y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < linkDistance) {
            const opacity = (1 - distance / linkDistance) * (compact ? 0.8 : 1)
            ctx.strokeStyle = colors.line.replace(/\.\d+\)/, (0.04 + opacity * 0.13).toFixed(3) + ')')
            ctx.beginPath()
            ctx.moveTo(node.x, node.y)
            ctx.lineTo(other.x, other.y)
            ctx.stroke()
            links++
          }
        }
      }

      for (const node of nodes) {
        ctx.beginPath()
        ctx.fillStyle = colors.point
        ctx.shadowBlur = 7
        ctx.shadowColor = colors.glow
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.shadowBlur = 0
    }

    function tick(time) {
      const delta = Math.min((time - lastTime) || 16, 40)
      lastTime = time
      const speed = delta / 16
      const attractionRadius = 170

      for (const node of nodes) {
        if (pointer.active && !compactViewport()) {
          const dx = pointer.x - node.x
          const dy = pointer.y - node.y
          const distance = Math.sqrt(dx * dx + dy * dy)
          if (distance < attractionRadius && distance > 1) {
            const force = (1 - distance / attractionRadius) * 0.018
            node.vx += dx * force * speed
            node.vy += dy * force * speed
          }
        }

        node.x += node.vx * speed
        node.y += node.vy * speed
        node.vx *= 0.997
        node.vy *= 0.997

        if (node.x < -20) node.x = width + 20
        if (node.x > width + 20) node.x = -20
        if (node.y < -20) node.y = height + 20
        if (node.y > height + 20) node.y = -20
      }

      draw()
      if (!reduceMotion.matches) frame = window.requestAnimationFrame(tick)
    }

    function compactViewport() {
      return width <= 768
    }

    window.addEventListener('resize', resize, { passive: true })
    window.addEventListener('pointermove', function (event) {
      pointer.x = event.clientX
      pointer.y = event.clientY
      pointer.active = true
    }, { passive: true })
    window.addEventListener('pointerleave', function () {
      pointer.active = false
    }, { passive: true })
    reduceMotion.addEventListener?.('change', function () {
      if (reduceMotion.matches) {
        window.cancelAnimationFrame(frame)
        draw()
      } else {
        lastTime = performance.now()
        frame = window.requestAnimationFrame(tick)
      }
    })

    resize()
    draw()
    if (!reduceMotion.matches) frame = window.requestAnimationFrame(tick)
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true })
  } else {
    init()
  }
})()
