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
        setTimeout(activateProgressBarIteration, 75);
    }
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