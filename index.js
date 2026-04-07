const openButton = document.getElementById("openModalWindow");
const overlay = document.getElementById("overlayModalWindow");
const closeButton = document.querySelector(".cross")

openButton.onclick = () => {
  overlay.style.display = "flex";
  document.body.style.overflow = "hidden";
}

closeButton.onclick = () => {
  overlay.style.display = "none";
  document.body.style.overflow = "auto";
};
