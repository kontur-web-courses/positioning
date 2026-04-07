/*
    Изменить элементу цвет и ширину можно вот так:

    const element = document.querySelector('.myElement');
    element.style.color = 'red';
    element.style.width = '300px';
*/


const openButton = document.querySelector('.modalButton');
openButton.addEventListener('click', function() {
    const overlay = document.querySelector('.overlay');
    overlay.style.display = "block";
    const modal = document.querySelector('.modal');
    modal.style.display = "block";
});

const closeButton = document.querySelector('.close-button');
closeButton.addEventListener('click', function() {
    const overlay = document.querySelector('.overlay');
    overlay.style.display = "none";
    const modal = document.querySelector('.modal');
    modal.style.display = "none";
});
