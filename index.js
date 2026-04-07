function animateProgressBar() {
    const progressBar = document.querySelector('.progress');
    const progressValue = document.querySelector('.progress__value');
    
    if (!progressBar || !progressValue) {
        console.error('Элементы прогресс-бара не найдены');
        return;
    }
    
    progressValue.style.width = '0%';
    progressBar.style.setProperty('--progress-width', '0%');
    
    const duration = 3000;
    const startTime = performance.now();
    
    function updateProgress(currentTime) {
        const elapsed = currentTime - startTime;
        const progressRatio = Math.min(elapsed / duration, 1);
        
        const percent = progressRatio * 100;
        
        progressValue.style.width = percent + '%';
        progressBar.style.setProperty('--progress-width', percent + '%');
        
        if (progressRatio < 1) {
            requestAnimationFrame(updateProgress);
        }
    }
    
    requestAnimationFrame(updateProgress);
}

document.addEventListener('DOMContentLoaded', () => {
    const openModalBtn = document.getElementById('openModalBtn');
    const modalOverlay = document.getElementById('modalOverlay');
    
    if (openModalBtn && modalOverlay) {
        openModalBtn.addEventListener('click', () => {
            modalOverlay.classList.add('active');
            requestAnimationFrame(animateProgressBar);
        });
    }
    
    const closeModalBtn = document.getElementById('closeModalBtn');
    if (closeModalBtn && modalOverlay) {
        closeModalBtn.addEventListener('click', () => {
            modalOverlay.classList.remove('active');
        });
    }
    
    if (modalOverlay) {
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) {
                modalOverlay.classList.remove('active');
            }
        });
    }
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modalOverlay && modalOverlay.classList.contains('active')) {
            modalOverlay.classList.remove('active');
        }
    });
});
