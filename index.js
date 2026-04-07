const progress = document.querySelector('.progress');
const progressFill = document.querySelector('.progress__fill');
const progressTextWhite = document.querySelector('.progress__text--white');

const lightbox = document.querySelector('.lightbox');
const openModalButton = document.querySelector('.open-modal-button');
const closeModalButton = document.querySelector('.lightbox__close');
const lightboxOverlay = document.querySelector('.lightbox__overlay');

const duration = 3000;
const fps = 60;
const totalFrames = duration / 1000 * fps;

let frame = 0;
let animationId = null;

function resetProgress() {
    frame = 0;
    progressFill.style.width = '0px';
    progressTextWhite.style.width = '0px';
}

function animateProgress() {
    frame++;

    const percent = frame / totalFrames;
    const fillWidth = progress.clientWidth * percent;

    progressFill.style.width = fillWidth + 'px';

    const labelWidth = progressTextWhite.scrollWidth;
    const labelLeft = (progress.clientWidth - labelWidth) / 2;

    let whitePartWidth = fillWidth - labelLeft;

    if (whitePartWidth < 0) {
        whitePartWidth = 0;
    }

    if (whitePartWidth > labelWidth) {
        whitePartWidth = labelWidth;
    }

    progressTextWhite.style.width = whitePartWidth + 'px';

    if (frame < totalFrames) {
        animationId = requestAnimationFrame(animateProgress);
    }
}

function openModal() {
    lightbox.classList.add('lightbox--open');

    if (animationId) {
        cancelAnimationFrame(animationId);
    }

    resetProgress();
    animationId = requestAnimationFrame(animateProgress);
}

function closeModal() {
    lightbox.classList.remove('lightbox--open');

    if (animationId) {
        cancelAnimationFrame(animationId);
        animationId = null;
    }
}

openModalButton.addEventListener('click', openModal);
closeModalButton.addEventListener('click', closeModal);
lightboxOverlay.addEventListener('click', closeModal);