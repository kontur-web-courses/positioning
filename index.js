/*
    Изменить элементу цвет и ширину можно вот так:

    const element = document.querySelector('.myElement');
    element.style.color = 'red';
    element.style.width = '300px';
*/

document.addEventListener('DOMContentLoaded', function() {
    const overlay = document.querySelector('#modalOverlay');
    const openBtn = document.querySelector('#openModalBtn');
    const closeBtn = document.querySelector('#closeModalBtn');

    const progressFill = document.querySelector('#progressFill');
    const whiteText = document.querySelector('#whiteText');

    let animationId = null;

    function resetProgress() {
        if (progressFill) progressFill.style.width = '0%';
        if (whiteText) whiteText.style.clipPath = 'inset(0 100% 0 0)';
    }

    function startProgress() {
        if (animationId) {
            cancelAnimationFrame(animationId);
        }
        resetProgress();

        const duration = 3000; // 3 секунды
        const startTime = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            let percent = Math.min(1, elapsed / duration);
            const widthPercent = percent * 100;

            progressFill.style.width = widthPercent + '%';
            const clipRight = 100 - widthPercent;
            whiteText.style.clipPath = `inset(0 ${clipRight}% 0 0)`;

            if (percent < 1) {
                animationId = requestAnimationFrame(update);
            } else {
                animationId = null;
            }
        }

        animationId = requestAnimationFrame(update);
    }

    function openModal() {
        overlay.classList.add('active');
        startProgress();
    }

    function closeModal() {
        overlay.classList.remove('active');
        if (animationId) {
            cancelAnimationFrame(animationId);
            animationId = null;
        }
    }

    openBtn.addEventListener('click', openModal);
    closeBtn.addEventListener('click', closeModal);

    overlay.addEventListener('click', function(e) {
        if (e.target === overlay) closeModal();
    });
});