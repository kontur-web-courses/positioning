const element = document.querySelector('.progress-fill');
const progressBar = document.querySelector('.progress-bar');
const whiteText = document.querySelector('.progress-text-white');

function startProgressBar() {
    element.style.transition = 'none';
    element.style.width = '0%';
    whiteText.style.clipPath = 'inset(0 100% 0 0)';
    
    setTimeout(() => {
        element.style.transition = 'width 3s';
        element.style.width = '100%';
        updateWhiteText();
    }, 10);
}

function updateWhiteText() {
    const progressWidth = element.offsetWidth / progressBar.offsetWidth * 100;
    whiteText.style.clipPath = `inset(0 ${100 - progressWidth}% 0 0)`;
    
    if (progressWidth < 100) {
        requestAnimationFrame(updateWhiteText);
    }
}

const closeButton = document.querySelector('.modal-close');
closeButton.addEventListener('click', () => {
    const modal = document.querySelector('.modal');
    const overlay = document.querySelector('.modal-overlay');

    modal.classList.add('hidden');
    overlay.classList.add('hidden');
});

const openModalBtn = document.getElementById('openModalBtn');
openModalBtn.addEventListener('click', () => {
    const modal = document.querySelector('.modal');
    const overlay = document.querySelector('.modal-overlay');

    modal.classList.remove('hidden');
    overlay.classList.remove('hidden');
    
    startProgressBar();
});


const logos = document.querySelectorAll('.logo-wrapper');
logos.forEach(logo => {
    logo.addEventListener('click', () => {
        const modal = document.querySelector('.modal');
        const overlay = document.querySelector('.modal-overlay');

        modal.classList.remove('hidden');
        overlay.classList.remove('hidden');
        
        startProgressBar();
    });
});