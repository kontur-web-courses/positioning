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
    const progressBar = document.querySelector('#progressBar');

    let progress = 0;
    const duration = 3000;
    const interval = 20;
    const step = 100 / (duration / interval);

    const timer = setInterval(() => {
        progress += step;
        if (progress >= 100) {
            progress = 100;
            clearInterval(timer);
        }
        progressBar.style.width = progress + "%";
    }, interval);
});