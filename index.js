function setTheme(theme) {
    document.body.setAttribute('data-theme', theme);
    localStorage.setItem('hatice-theme', theme);
    
    // Snow management
    const snowContainer = document.getElementById('snow-container');
    if (theme === 'newyear') {
        startSnow();
    } else {
        stopSnow();
    }
}

function startSnow() {
    const snowContainer = document.getElementById('snow-container');
    snowContainer.innerHTML = '';
    for (let i = 0; i < 50; i++) {
        createSnowflake();
    }
}

function stopSnow() {
    const snowContainer = document.getElementById('snow-container');
    snowContainer.innerHTML = '';
}

function createSnowflake() {
    const snowflake = document.createElement('div');
    snowflake.className = 'snowflake';
    snowflake.innerHTML = '❄';
    snowflake.style.left = Math.random() * 100 + 'vw';
    snowflake.style.animationDuration = Math.random() * 3 + 2 + 's';
    snowflake.style.opacity = Math.random();
    snowflake.style.fontSize = Math.random() * 10 + 10 + 'px';
    
    document.getElementById('snow-container').appendChild(snowflake);
    
    snowflake.addEventListener('animationiteration', () => {
        snowflake.style.left = Math.random() * 100 + 'vw';
    });
}

// Initialize
window.addEventListener('load', () => {
    const savedTheme = localStorage.getItem('hatice-theme') || 'default';
    setTheme(savedTheme);
    
    // Add a simple parallax effect to background blocks
    document.addEventListener('mousemove', (e) => {
        const moveX = (e.clientX - window.innerWidth / 2) * 0.01;
        const moveY = (e.clientY - window.innerHeight / 2) * 0.01;
        document.getElementById('bg-canvas').style.transform = `translate(${moveX}px, ${moveY}px)`;
    });
});
