/*
    Изменить элементу цвет и ширину можно вот так:

    const element = document.querySelector('.myElement');
    element.style.color = 'red';
    element.style.width = '300px';
*/


const lightbox = document.getElementById('lightbox');
const openBtn = document.getElementById('openBtn');
const closeBtn = document.getElementById('closeBtn');

openBtn.addEventListener('click', () => {
    lightbox.classList.add('active');
});

closeBtn.addEventListener('click', () => {
    lightbox.classList.remove('active');
});

lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        lightbox.classList.remove('active');
    }
});

openBtn.addEventListener('click', () => {
    const element = document.getElementById('progressBar');
    const parentElement = document.getElementById('progressContainer');

    let width = 0;
    const maxWidth = parentElement.offsetWidth;

    setInterval(() => {
        width += maxWidth / 3;
        element.style.width = width + "px";
    }, 1000);
});