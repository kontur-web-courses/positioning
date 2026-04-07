/*
    Изменить элементу цвет и ширину можно вот так:

    const element = document.querySelector('.myElement');
    element.style.color = 'red';
    element.style.width = '300px';
*/
const modalWindowButton = document.querySelector('.modal-window-button');
const modal = document.getElementById('Modal');
const closeModalBtn = document.querySelector('.close-modal-btn');
const closeIcon = document.querySelector('.modal-close');

modalWindowButton.addEventListener('click', () => {
    modal.style.display = 'flex';
});

closeModalBtn.addEventListener('click', () => {
    modal.style.display = 'none';
});

closeIcon.addEventListener('click', () => {
    modal.style.display = 'none';
});

window.addEventListener('click', (event) => {
    if (event.target === modal) {
        modal.style.display = 'none';
    }
});

