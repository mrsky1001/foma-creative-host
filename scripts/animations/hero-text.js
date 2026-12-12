/**
 * Hero Text Gradient Animation
 * Periodically sweeps the hero wordmark gradient across letters while respecting reduced motion.
 */

document.addEventListener('DOMContentLoaded', () => {
    const letters = document.querySelectorAll('.hero__title-letter');
    if (!letters.length) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ANIMATION_DURATION = 3400;
    const PERIOD = 5500;
    const HALF_CYCLE = ANIMATION_DURATION / 2;
    const STAGGER_MS = 100;

    function runAnimation() {
        const angle = Math.floor(Math.random() * 360);

        letters.forEach((letter, index) => {
            letter.style.setProperty('--grad-angle', `${angle}deg`);
            const hoverGrad = letter.querySelector('.hero-wordmark__hover-grad');
            if (hoverGrad) {
                hoverGrad.setAttribute('gradientTransform', `rotate(${angle} 55 56)`);
            }

            setTimeout(() => {
                letter.classList.add('gradient-active');
                setTimeout(() => {
                    letter.classList.remove('gradient-active');
                }, HALF_CYCLE);
            }, index * STAGGER_MS);
        });
    }

    setInterval(runAnimation, PERIOD);
    setTimeout(runAnimation, 2000);
});
