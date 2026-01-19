// ===== TICKER ANIMATION =====
document.addEventListener('DOMContentLoaded', () => {
    const tickerContent = document.querySelector('.ticker-content');
    if (tickerContent) {
        tickerContent.innerHTML += tickerContent.innerHTML;
    }
});

// ===== WEATHER CITY TOGGLE =====
const weatherCities = document.querySelectorAll('.weather-city');
weatherCities.forEach(city => {
    city.addEventListener('click', () => {
        weatherCities.forEach(c => c.classList.remove('active'));
        city.classList.add('active');
    });
});

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== UPDATE TIME =====
function updateDateTime() {
    const dateElement = document.querySelector('.date-full');
    const dayElement = document.querySelector('.date-day');

    if (dateElement && dayElement) {
        const now = new Date();
        const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
        const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

        dayElement.textContent = days[now.getDay()];
        dateElement.textContent = `${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()}`;
    }
}

// ===== EXCHANGE RATE ANIMATION =====
function animateExchangeRates() {
    const rateValues = document.querySelectorAll('.rate-value');
    rateValues.forEach(rate => {
        const originalValue = rate.textContent;
        rate.style.transition = 'transform 0.3s ease, color 0.3s ease';

        setInterval(() => {
            const baseValue = parseFloat(originalValue.replace('R', ''));
            const variation = (Math.random() - 0.5) * 0.1;
            const newValue = (baseValue + variation).toFixed(2);

            rate.style.transform = 'scale(1.1)';
            rate.style.color = variation > 0 ? '#16a34a' : '#dc2626';

            setTimeout(() => {
                rate.style.transform = 'scale(1)';
                rate.style.color = '';
            }, 300);
        }, 10000 + Math.random() * 5000);
    });
}

// ===== NEWS CARD INTERACTIONS =====
const newsCards = document.querySelectorAll('.news-card, .story-card');
newsCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.cursor = 'pointer';
    });

    card.addEventListener('click', () => {
        // Could navigate to full story
        console.log('Story clicked');
    });
});

// ===== LOAD SHEDDING STATUS UPDATE =====
function updateLoadSheddingStatus() {
    const stages = ['Stage 1', 'Stage 2', 'Stage 3', 'Stage 4', 'Stage 5', 'Stage 6'];
    const colors = ['#22c55e', '#84cc16', '#eab308', '#f97316', '#ef4444', '#7f1d1d'];

    const statusValue = document.querySelector('.status-value.stage-4');
    if (statusValue) {
        // Simulate status update
        // In real app, this would fetch from Eskom API
    }
}

// ===== INTERSECTION OBSERVER FOR ANIMATIONS =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe cards for animation
document.querySelectorAll('.news-card, .story-card, .sidebar-widget').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
});

// ===== QUICK LINK TOOLTIPS =====
const quickLinks = document.querySelectorAll('.quick-link');
quickLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const type = link.classList.contains('loadshedding') ? 'Load Shedding' :
            link.classList.contains('lotto') ? 'Lotto Results' : 'Traffic';

        // Show a notification or modal
        showNotification(`${type} feature coming soon!`);
    });
});

function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        background: #007a4d;
        color: white;
        padding: 16px 24px;
        border-radius: 12px;
        font-weight: 600;
        box-shadow: 0 10px 25px rgba(0,0,0,0.2);
        z-index: 9999;
        animation: slideIn 0.3s ease;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add animation keyframes
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

// ===== INITIALIZE =====
document.addEventListener('DOMContentLoaded', () => {
    updateDateTime();
    animateExchangeRates();
    updateLoadSheddingStatus();

    console.log('🇿🇦 South African News Daily - Loaded Successfully');
    console.log('📰 Your trusted source for SA news');
});
