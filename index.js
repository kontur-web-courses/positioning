// Task 2
(() => {
  const lightboxWrap = document.getElementById("lightbox-wrap");
  document.getElementById("open-lightbox").addEventListener("click", () => {
    lightboxWrap.classList.add("active");
  });

  document.getElementById("close-lightbox").addEventListener("click", () => {
    lightboxWrap.classList.remove("active");
  });
})();

// Task 4
(() => {
  const progressBar = document.getElementById("progressbar");
  const duration = 3000;
  const start = performance.now();

  function update(current) {
    const elapsed = (current - start) % duration;
    const percent = Math.min(100, (elapsed / duration) * 100);
    progressBar.style.setProperty("--progress", `${percent}%`);
    requestAnimationFrame(update);
  }

  requestAnimationFrame(update);
})();