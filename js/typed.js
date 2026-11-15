/* Small local Typed.js-compatible runner for the homepage subtitle. */
(function (window) {
  function Typed(selector, options) {
    this.element = document.querySelector(selector)
    this.options = options || {}
    this.strings = Array.isArray(this.options.strings) ? this.options.strings : []
    this.index = 0
    this.timer = null
    this.destroyed = false
    this.type()
  }

  Typed.prototype.type = function () {
    var self = this
    if (self.destroyed || !self.element || !self.strings.length) return
    var text = String(self.strings[self.index] || '')
    var position = 0
    var typeSpeed = Number(self.options.typeSpeed) || 80
    var backSpeed = Number(self.options.backSpeed) || 45
    var pause = Number(self.options.backDelay) || 1200

    function write() {
      if (self.destroyed) return
      self.element.textContent = text.slice(0, position)
      if (position < text.length) {
        position += 1
        self.timer = window.setTimeout(write, typeSpeed)
      } else {
        self.timer = window.setTimeout(erase, pause)
      }
    }

    function erase() {
      if (self.destroyed) return
      if (position > 0) {
        position -= 1
        self.element.textContent = text.slice(0, position)
        self.timer = window.setTimeout(erase, backSpeed)
      } else {
        self.index = (self.index + 1) % self.strings.length
        self.timer = window.setTimeout(function () { self.type() }, 220)
      }
    }

    self.timer = window.setTimeout(write, Number(self.options.startDelay) || 0)
  }

  Typed.prototype.destroy = function () {
    this.destroyed = true
    if (this.timer) window.clearTimeout(this.timer)
  }

  window.Typed = Typed
})(window)
