const openModalBtn = document.querySelector("#openModalBtn");
const closeModalBtn = document.querySelector("#closeModalBtn");
const modalOverlay = document.querySelector("#modalOverlay");

function animateProgressBar() {
    const fill = document.querySelector("#progressFill");
    const duration = 3000;
    const fps = 120;
    const interval = duration / fps;
    const step = 100 / fps;

    let progress = 0;
    fill.style.width = "0%";

    const timer = setInterval(function () {
        progress += step;

        if (progress >= 100) {
            progress = 100;
            clearInterval(timer);
        }

        fill.style.width = progress + "%";
    }, interval);
}

openModalBtn.addEventListener("click", function () {
    modalOverlay.classList.add("active");
    animateProgressBar();
});

openModalBtn.addEventListener("click", function () {
    modalOverlay.classList.add("active");
});

closeModalBtn.addEventListener("click", function () {
    modalOverlay.classList.remove("active");
});

modalOverlay.addEventListener("click", function (event) {
    if (event.target === modalOverlay) {
        modalOverlay.classList.remove("active");
    }
});
