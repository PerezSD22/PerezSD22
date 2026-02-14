function createHeart() {
    const container = document.getElementById('hearts-container');
    if (!container) return;

    const heart = document.createElement('div');
    heart.classList.add('heart-bg');
    
    const icons = ['❤️', '💖', '💕', '🌹', '✨'];
    heart.innerText = icons[Math.floor(Math.random() * icons.length)];
    
    heart.style.left = Math.random() * 100 + 'vw';
    const size = Math.random() * 1.5 + 1; 
    heart.style.fontSize = size + 'rem';
    
    const duration = Math.random() * 4 + 4;
    heart.style.animationDuration = duration + 's';
    
    container.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, duration * 1000);
}

document.addEventListener('DOMContentLoaded', () => {
    setInterval(createHeart, 450);
});

function acceptLove() {
    document.getElementById('question-block').style.display = 'none';
    document.getElementById('success-message').style.display = 'flex';
    launchConfetti();
}

function goBack() {
    document.getElementById('success-message').style.display = 'none';
    document.getElementById('question-block').style.display = 'block';
}

function launchConfetti() {
    const end = Date.now() + (2 * 1000);
    const colors = ['#ff4757', '#ffffff', '#ffafbd'];

    (function frame() {
        confetti({
            particleCount: 3,
            angle: 60,
            spread: 55,
            origin: { x: 0 },
            colors: colors
        });
        confetti({
            particleCount: 3,
            angle: 120,
            spread: 55,
            origin: { x: 1 },
            colors: colors
        });

        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    }());
}