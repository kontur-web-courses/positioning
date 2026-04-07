const modalWindowButton = document.querySelector('.modal-window-button');
const modal = document.getElementById('Modal');
const closeModalBtn = document.querySelector('.close-modal-btn');
const closeIcon = document.querySelector('.modal-close');

modalWindowButton.addEventListener('click', ()   => {
    modal.style.display = 'flex';
    startProgressBar()
});

closeModalBtn.addEventListener('click', () => {
    modal.style.display = 'none';
    dropProgressBar()
});

closeIcon.addEventListener('click', () => {
    modal.style.display = 'none';
    dropProgressBar()
});

let interval =0
function startProgressBar() {

    const fill = document.querySelector(".progress-fill");
    const text1 = document.querySelector(".progress-text-back");
    const text2 = document.querySelector(".progress-text-front");

    let width = 1;

    interval = setInterval(() => {
        if (width >= 100) {
            clearInterval(interval);
            fill.style.backgroundColor = 'green';
            text1.textContent = `Loaded`;
            text2.textContent = `Loaded`;
        } else {
            width++;
            fill.style.width = `${width}%`;
        }
    }, 30);

}

function dropProgressBar(){
    clearInterval(interval);
    const fill = document.querySelector(".progress-fill");
    const text1 = document.querySelector(".progress-text-back");
    const text2 = document.querySelector(".progress-text-front");
    fill.style.width = `0%`
    fill.style.backgroundColor = `#d62828`;
    text1.textContent = `Loading...`;
    text2.textContent = `Loading...`;
}
