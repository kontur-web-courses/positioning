/*
    Изменить элементу цвет и ширину можно вот так:

    const element = document.querySelector('.myElement');
    element.style.color = 'red';
    element.style.width = '300px';
*/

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