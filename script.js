const projects = [
    {
        title: "Web Portfolyo",
        description: "Modern ve şık bir portfolyo tasarımı.",
        icon: "🎨",
        category: "Tasarım"
    },
    {
        title: "To-Do Uygulaması",
        description: "Günlük işlerini takip etmen için basit bir araç.",
        icon: "✅",
        category: "Uygulama"
    },
    {
        title: "Hava Durumu",
        description: "Anlık hava durumu bilgilerini gösteren web sayfası.",
        icon: "☁️",
        category: "API"
    },
    {
        title: "Hesap Makinesi",
        description: "Temel matematiksel işlemleri yapabilen uygulama.",
        icon: "🔢",
        category: "Uygulama"
    },
    {
        title: "Haber Portalı",
        description: "Okul etkinliklerini paylaşan bir haber sitesi.",
        icon: "📰",
        category: "Web"
    },
    {
        title: "Kelime Tahmin",
        description: "Eğlenceli bir kelime bulma oyunu.",
        icon: "🎮",
        category: "Oyun"
    }
];

// Initialize Projects
function initProjects() {
    const container = document.getElementById('project-container');
    projects.forEach(project => {
        const card = document.createElement('div');
        card.className = 'project-card';
        card.innerHTML = `
            <div class="project-img">${project.icon}</div>
            <div class="project-info">
                <span class="skill-tag">${project.category}</span>
                <h3>${project.title}</h3>
                <p>${project.description}</p>
            </div>
        `;
        container.appendChild(card);
    });
}

// Theme Switching Logic
const themeBtns = document.querySelectorAll('.theme-btn');
const body = document.body;
const snowContainer = document.getElementById('snow-container');

themeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const theme = btn.getAttribute('data-set-theme');
        
        // Update active button
        themeBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        // Update body theme
        body.setAttribute('data-theme', theme);
        
        // Handle snowfall
        if (theme === 'newyear') {
            startSnowing();
        } else {
            stopSnowing();
        }
    });
});

// Snowfall Effect
let snowInterval;

function startSnowing() {
    if (snowInterval) return;
    snowInterval = setInterval(() => {
        const snowflake = document.createElement('div');
        snowflake.className = 'snowflake';
        snowflake.innerHTML = '❄';
        snowflake.style.left = Math.random() * 100 + 'vw';
        snowflake.style.fontSize = (Math.random() * 10 + 10) + 'px';
        snowflake.style.opacity = Math.random();
        snowflake.style.animationDuration = (Math.random() * 3 + 2) + 's';
        
        snowContainer.appendChild(snowflake);
        
        setTimeout(() => {
            snowflake.remove();
        }, 5000);
    }, 150);
}

function stopSnowing() {
    clearInterval(snowInterval);
    snowInterval = null;
    snowContainer.innerHTML = '';
}

// Scroll Reveal
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.scroll-reveal').forEach(el => observer.observe(el));

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Init
window.addEventListener('DOMContentLoaded', () => {
    initProjects();
});
