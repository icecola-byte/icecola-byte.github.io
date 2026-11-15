document.addEventListener("DOMContentLoaded", () => {
  // 飘雪仅保留在桌面首页，文章和移动端不加载装饰动画。
  if (!document.querySelector('#page-header.full_page') ||
      window.matchMedia('(prefers-reduced-motion: reduce), (max-width: 768px)').matches) return;
  const count = 8;
  const snowChars = ["❄", "❅", "❆"];

  for (let i = 0; i < count; i++) {
    const snow = document.createElement("div");
    snow.className = "snowflake";
    snow.innerHTML = snowChars[Math.floor(Math.random() * snowChars.length)];

    snow.style.left = Math.random() * 100 + "vw";
    snow.style.fontSize = (10 + Math.random() * 10) + "px";
    snow.style.animationDuration = (8 + Math.random() * 8) + "s";
    snow.style.animationDelay = Math.random() * 10 + "s";
    snow.style.opacity = (0.5 + Math.random() * 0.5).toFixed(2);

    document.body.appendChild(snow);
  }
});
