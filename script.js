document.addEventListener('DOMContentLoaded', () => {
    // Calculate Age
    const birthDate = new Date('2004-02-02');
    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();

    // Check if birthday has occurred this year
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }

    const ageElement = document.getElementById('age-display');
    ageElement.textContent = `${age} Years Old ✨`;

    const btn = document.getElementById('celebrate-btn');

    // Initial burst on load
    // Celebration logic moved to celebrate.html page
    // Gift logic moved to gift.html page

    // Initial confetti on load only
    setTimeout(fireConfetti, 1000);

    // Continuous Background Balloons
    setInterval(createFloatingBalloon, 2000);

    function createFloatingBalloon() {
        const balloonEmojis = ['🎈', '🎈', '🎈', '✨', '🎉'];
        const balloon = document.createElement('div');
        balloon.classList.add('balloon');
        balloon.textContent = balloonEmojis[Math.floor(Math.random() * balloonEmojis.length)];
        balloon.style.left = Math.random() * 100 + 'vw';
        balloon.style.animationDuration = (Math.random() * 5 + 5) + 's'; // Slower float (5-10s)
        balloon.style.fontSize = (Math.random() * 1.5 + 1.5) + 'rem';
        balloon.style.opacity = '0.6'; // Slightly transparent for background
        document.body.appendChild(balloon);

        setTimeout(() => {
            balloon.remove();
        }, 10000);
    }

    function fireConfetti() {
        const duration = 3000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        function randomInRange(min, max) {
            return Math.random() * (max - min) + min;
        }

        const interval = setInterval(function () {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 50 * (timeLeft / duration);

            // multiple origins to fill screen
            confetti({
                ...defaults,
                particleCount,
                origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
            });
            confetti({
                ...defaults,
                particleCount,
                origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
            });
        }, 250);

        // Also fire a big center burst
        confetti({
            origin: { y: 0.7 },
            zIndex: 100
        });
    }
});
