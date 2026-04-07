const openButton = document.getElementById("openModalWindow");
const overlay = document.getElementById("overlayModalWindow");
const closeButton = document.querySelector(".cross")
const progressFill  = document.querySelector(".progress-fill");

openButton.onclick = () => {
  overlay.style.display = "flex";
  document.body.style.overflow = "hidden";
  progressFill.style.transition = "none";
  progressFill.style.width = "0%";
  setTimeout(() => {
    progressFill.style.transition = "width 3s linear";
    progressFill.style.width = "100%";
  }, 10);
};

closeButton.onclick = () => {
  overlay.style.display = "none";
  document.body.style.overflow = "auto";
};


