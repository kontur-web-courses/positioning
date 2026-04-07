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