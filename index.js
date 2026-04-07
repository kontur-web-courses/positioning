/*
    Изменить элементу цвет и ширину можно вот так:

    const element = document.querySelector('.myElement');
    element.style.color = 'red';
    element.style.width = '300px';
*/

'use strict';

let activate = false;
let progress = 0;
function activateProgressBar() {
    if (activate) {
        alert("Прогресс-бар уже активирован!");
    } else {
        activateProgressBarIteration();
        activate = true;
    }
}

function activateProgressBarIteration() {
    if (progress < 100) {
        const bar = document.getElementById('bar');
        progress += 3.5;
        bar.style.width = progress + '%';
        const loading = document.getElementById('loading');
        const progressBar = document.querySelector('.progress-bar');
        updateLetterColors(loading, progressBar)

        setTimeout(activateProgressBarIteration, 75);
    }
}

function updateLetterColors(loadingElement, progressBarElement) {
    const spans = loadingElement.querySelectorAll('span');
    const progressBarWidth = progressBarElement.offsetWidth;
    const currentProgress = progressBarWidth * (progress / 100);

    spans.forEach((span, index) => {
        const spanPosition = (progressBarWidth / spans.length) * index + (progressBarWidth / spans.length) / 2;

        if (spanPosition < currentProgress) {
            span.style.color = 'white';
        }
    });
}

function openLightbox(){
    const lightBoxElement = document.getElementById("lightbox");
    lightBoxElement.style.display = 'block';

    const overlayElement = document.getElementById("lightboxOverlay");
    overlayElement.style.display = 'block';
}

function closeLightbox(){
    const overlayElement = document.getElementById("lightboxOverlay");
    overlayElement.style.display = 'none';

    const lightBoxElement = document.getElementById("lightbox");
    lightBoxElement.style.display = 'none';
}