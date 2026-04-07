

const openModalBtn = document.querySelector('#openModal');
const closeModalBtn = document.querySelector('#closeModal');
const modal = document.querySelector('#modal');
const overlay = document.querySelector('#overlay');
const progressFill = document.querySelector('#progressFill');

openModalBtn.addEventListener('click', () => {
    modal.classList.add('active');
    overlay.classList.add('active');
    startProgress();
});


closeModalBtn.addEventListener('click', closeModal);
overlay.addEventListener('click', closeModal);

function closeModal() {
    modal.classList.remove('active');
    overlay.classList.remove('active');

    progressFill.style.width = '0%';
}

function startProgress() {
    let progress = 0;
    const duration = 3000;
    const steps = 100;
    const interval = duration / steps;

    progressFill.style.width = '0%';

    const timer = setInterval(() => {
        progress += 1;
        progressFill.style.width = progress + '%';

        if (progress >= 100) {
            clearInterval(timer);
        }
    }, interval);
}/*
    Изменить элементу цвет и ширину можно вот так:

    const element = document.querySelector('.myElement');
    element.style.color = 'red';
    element.style.width = '300px';
*/