// Mobile Menu Toggle
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth Scrolling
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

// Active Navigation on Scroll
const sections = document.querySelectorAll('section');
const nav = document.querySelector('nav');

window.addEventListener('scroll', () => {
    // Add scrolled class to nav
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }

    // Update active navigation link
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Intersection Observer for Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all animated elements
document.querySelectorAll('.project-card, .skill-card, .service-card, .testimonial-card, .education-item, .stat-card, .tech-card').forEach(el => {
    observer.observe(el);
});

// Theme Toggle with Local Storage
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.querySelector('.theme-icon');
const themeNotification = document.getElementById('themeNotification');
const themeNotificationText = document.getElementById('themeNotificationText');
const html = document.documentElement;

// Check for saved theme preference or default to dark mode
const currentTheme = localStorage.getItem('theme') || 'dark';
html.setAttribute('data-theme', currentTheme);
updateThemeIcon(currentTheme);

themeToggle.addEventListener('click', () => {
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
    
    // Show notification
    showThemeNotification(newTheme);
    
    // Add ripple effect
    createRipple(themeToggle);
});

function updateThemeIcon(theme) {
    if (theme === 'dark') {
        themeIcon.textContent = '🌙';
    } else {
        themeIcon.textContent = '☀️';
    }
}

function showThemeNotification(theme) {
    const themeName = theme === 'dark' ? 'Dark Mode' : 'Light Mode';
    themeNotificationText.textContent = `${themeName} activated!`;
    themeNotification.classList.add('show');
    
    setTimeout(() => {
        themeNotification.classList.remove('show');
    }, 2000);
}

function createRipple(element) {
    const ripple = document.createElement('div');
    ripple.style.cssText = `
        position: absolute;
        width: 100%;
        height: 100%;
        border-radius: 50%;
        background: radial-gradient(circle, var(--accent) 0%, transparent 70%);
        opacity: 0.6;
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    `;
    element.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
}

// Add ripple animation to styles
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple-animation {
        0% {
            transform: scale(0);
            opacity: 0.6;
        }
        100% {
            transform: scale(2);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Cursor Effect (Optional)
const cursor = document.createElement('div');
cursor.style.cssText = `
    position: fixed;
    width: 20px;
    height: 20px;
    border: 2px solid var(--accent);
    border-radius: 50%;
    pointer-events: none;
    z-index: 9999;
    transition: transform 0.2s ease;
    display: none;
`;
document.body.appendChild(cursor);

document.addEventListener('mousemove', (e) => {
    if (window.innerWidth > 768) {
        cursor.style.display = 'block';
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    }
});

// Parallax Effect for Background Orbs
window.addEventListener('mousemove', (e) => {
    const orbs = document.querySelectorAll('.gradient-orb');
    const mouseX = e.clientX / window.innerWidth;
    const mouseY = e.clientY / window.innerHeight;

    orbs.forEach((orb, index) => {
        const speed = (index + 1) * 20;
        const x = (mouseX - 0.5) * speed;
        const y = (mouseY - 0.5) * speed;
        orb.style.transform = `translate(${x}px, ${y}px)`;
    });
});

// Contact Form Submission Handler
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const button = contactForm.querySelector('.submit-btn');
        const originalText = button.textContent;
        
        // Show loading state
        button.textContent = 'Sending...';
        button.disabled = true;
        
        const formData = new FormData(contactForm);
        
        try {
            const response = await fetch(contactForm.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });
            
            if (response.ok) {
                button.textContent = 'Message Sent! ✓';
                button.style.background = 'linear-gradient(135deg, #00ff88, #00ccff)';
                showNotification('Thank you! Your message has been sent successfully.', 'success');
                
                setTimeout(() => {
                    button.textContent = originalText;
                    button.style.background = '';
                    button.disabled = false;
                    contactForm.reset();
                }, 2000);
            } else {
                throw new Error('Form submission failed');
            }
        } catch (error) {
            button.textContent = 'Failed to Send';
            button.style.background = 'linear-gradient(135deg, #ff4444, #ff8888)';
            showNotification('Oops! Something went wrong. Please try again.', 'error');
            
            setTimeout(() => {
                button.textContent = originalText;
                button.style.background = '';
                button.disabled = false;
            }, 3000);
        }
    });
}

function showNotification(message, type) {
    const notification = document.createElement('div');
    const bgColor = type === 'success' ? 'var(--accent)' : '#ff4444';
    
    notification.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        background: var(--bg-card);
        color: var(--text-primary);
        padding: 1.2rem 1.8rem;
        border-radius: 12px;
        border: 2px solid ${bgColor};
        box-shadow: 0 10px 40px ${type === 'success' ? 'var(--accent-glow)' : 'rgba(255, 68, 68, 0.3)'};
        z-index: 10000;
        animation: slideIn 0.4s ease;
        max-width: 400px;
    `;
    
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.4s ease';
        setTimeout(() => notification.remove(), 400);
    }, 4000);
}

// Enhanced hover effects for project cards
const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Service cards 3D tilt effect
const serviceCards = document.querySelectorAll('.service-card');
serviceCards.forEach(card => {
    card.addEventListener('mousemove', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        
        this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
});

// Tech cards rotation on hover
const techCards = document.querySelectorAll('.tech-card');
techCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        const icon = this.querySelector('.tech-icon');
        if (icon) {
            icon.style.transform = 'scale(1.2) rotate(360deg)';
        }
    });
    
    card.addEventListener('mouseleave', function() {
        const icon = this.querySelector('.tech-icon');
        if (icon) {
            icon.style.transform = 'scale(1) rotate(0deg)';
        }
    });
});

// Education timeline animations
const educationItems = document.querySelectorAll('.education-item');
educationItems.forEach((item, index) => {
    const iconObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const icon = entry.target.querySelector('.education-icon');
                if (icon) {
                    icon.style.animation = 'spin-education-icon 0.8s ease-out';
                    setTimeout(() => {
                        icon.style.animation = '';
                    }, 800);
                }
            }
        });
    }, { threshold: 0.3 });

    iconObserver.observe(item);

    item.addEventListener('mouseenter', function() {
        const icon = this.querySelector('.education-icon');
        if (icon) {
            icon.style.transform = 'translateX(-50%) scale(1.2) rotate(360deg)';
        }
    });
    
    item.addEventListener('mouseleave', function() {
        const icon = this.querySelector('.education-icon');
        if (icon) {
            icon.style.transform = 'translateX(-50%) scale(1) rotate(0deg)';
        }
    });

    // Parallax effect on scroll
    window.addEventListener('scroll', () => {
        const rect = item.getBoundingClientRect();
        const scrollPercent = (window.innerHeight - rect.top) / window.innerHeight;
        
        if (scrollPercent > 0 && scrollPercent < 1) {
            const content = item.querySelector('.education-content');
            if (content) {
                const translateY = (scrollPercent - 0.5) * 20;
                content.style.transform = `translateY(${translateY}px)`;
            }
        }
    });

    // Hover effect for degree title
    const degreeTitle = item.querySelector('.education-degree');
    if (degreeTitle) {
        item.addEventListener('mouseenter', function() {
            degreeTitle.style.animation = 'pulse 0.6s ease';
        });
        
        item.addEventListener('mouseleave', function() {
            degreeTitle.style.animation = '';
        });
    }

    // Duration badge pulse
    const duration = item.querySelector('.education-duration');
    if (duration) {
        item.addEventListener('mouseenter', function() {
            duration.style.transform = 'scale(1.1)';
            duration.style.boxShadow = '0 0 15px var(--accent-glow)';
        });
        
        item.addEventListener('mouseleave', function() {
            duration.style.transform = 'scale(1)';
            duration.style.boxShadow = 'none';
        });
    }
});

// Social links enhanced effects
const socialLinks = document.querySelectorAll('.social-link');
socialLinks.forEach((link, index) => {
    link.style.opacity = '0';
    link.style.transform = 'translateY(50px)';
    setTimeout(() => {
        link.style.transition = 'all 0.6s ease';
        link.style.opacity = '1';
        link.style.transform = 'translateY(0)';
    }, 100 * index);

    link.addEventListener('mousemove', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        this.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px) translateY(-10px) scale(1.05)`;
    });
    
    link.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Profile picture animation
const profilePic = document.querySelector('.profile-pic-wrapper');
if (profilePic) {
    profilePic.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05) rotate(5deg)';
        this.style.boxShadow = '0 0 60px var(--accent-glow), 0 0 100px rgba(0, 255, 136, 0.3)';
    });
    
    profilePic.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1) rotate(0deg)';
        this.style.boxShadow = '0 0 40px var(--accent-glow), 0 0 80px rgba(0, 255, 136, 0.2)';
    });
}

// Scroll progress indicator
const createScrollProgress = () => {
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        height: 4px;
        background: linear-gradient(90deg, var(--accent), var(--accent-secondary));
        z-index: 9999;
        transition: width 0.1s ease;
        box-shadow: 0 0 10px var(--accent-glow);
    `;
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', () => {
        const scrollPercentage = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
        progressBar.style.width = scrollPercentage + '%';
    });
};
createScrollProgress();

// Create click ripple effect function
function createClickRipple(e, element) {
    const ripple = document.createElement('div');
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        border-radius: 50%;
        background: radial-gradient(circle, var(--accent) 0%, transparent 70%);
        top: ${y}px;
        left: ${x}px;
        pointer-events: none;
        opacity: 0.6;
        animation: click-ripple 0.8s ease-out;
    `;
    element.style.position = 'relative';
    element.style.overflow = 'hidden';
    element.appendChild(ripple);
    setTimeout(() => ripple.remove(), 800);
}

// Add animations to stylesheet
const animationStyles = document.createElement('style');
animationStyles.textContent = `
    @keyframes pulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.05); }
    }
    @keyframes bounce-icon {
        0%, 100% { transform: translateY(0); }
        25% { transform: translateY(-10px); }
        50% { transform: translateY(-5px); }
        75% { transform: translateY(-8px); }
    }
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-10px); }
        50% { transform: translateX(10px); }
        75% { transform: translateX(-5px); }
    }
    @keyframes spin-logo {
        0% { transform: rotate(0deg) scale(1); }
        50% { transform: rotate(180deg) scale(1.1); }
        100% { transform: rotate(360deg) scale(1); }
    }
    @keyframes button-ripple {
        0% { transform: scale(0); opacity: 0.6; }
        100% { transform: scale(2); opacity: 0; }
    }
    @keyframes click-ripple {
        0% { transform: scale(0); opacity: 0.6; }
        100% { transform: scale(2); opacity: 0; }
    }
    @keyframes title-glow {
        0%, 100% { text-shadow: 0 0 10px var(--accent-glow); }
        50% { text-shadow: 0 0 30px var(--accent-glow), 0 0 50px var(--accent-glow); }
    }
    @keyframes spin-education-icon {
        0% { 
            transform: translateX(-50%) rotate(0deg) scale(1); 
            box-shadow: 0 0 20px var(--accent-glow);
        }
        50% { 
            transform: translateX(-50%) rotate(180deg) scale(1.2); 
            box-shadow: 0 0 40px var(--accent-glow);
        }
        100% { 
            transform: translateX(-50%) rotate(360deg) scale(1); 
            box-shadow: 0 0 20px var(--accent-glow);
        }
    }
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
    .education-item.highlighted .education-content {
        border-color: var(--accent) !important;
        box-shadow: 0 0 30px var(--accent-glow) !important;
    }
`;
document.head.appendChild(animationStyles);

// Lazy loading effect for images
const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'scale(1)';
        }
    });
});

document.querySelectorAll('img').forEach(img => {
    if (!img.dataset.animated) {
        img.dataset.animated = 'true';
        img.style.opacity = '0';
        img.style.transform = 'scale(0.9)';
        img.style.transition = 'all 0.6s ease';
        imageObserver.observe(img);
    }
});

// Stat cards counter animation
const statCards = document.querySelectorAll('.stat-card');
statCards.forEach(card => {
    const statNumber = card.querySelector('.stat-number');
    if (statNumber) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !statNumber.dataset.animated) {
                    statNumber.dataset.animated = 'true';
                    const text = statNumber.textContent;
                    const hasPlus = text.includes('+');
                    const hasPercent = text.includes('%');
                    const number = parseInt(text.replace(/\D/g, ''));
                    
                    if (!isNaN(number)) {
                        let current = 0;
                        const increment = number / 50;
                        const timer = setInterval(() => {
                            current += increment;
                            if (current >= number) {
                                current = number;
                                clearInterval(timer);
                            }
                            statNumber.textContent = Math.floor(current) + (hasPlus ? '+' : '') + (hasPercent ? '%' : '');
                        }, 30);
                    }
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(card);
    }
});

// Dropdown menu functionality for mobile
const dropdowns = document.querySelectorAll('.dropdown');
dropdowns.forEach(dropdown => {
    const toggle = dropdown.querySelector('.dropdown-toggle');
    
    if (window.innerWidth <= 768) {
        toggle.addEventListener('click', (e) => {
            e.preventDefault();
            dropdown.classList.toggle('active');
        });
    }
});

console.log('✨ NEUROX Portfolio - All Interactive Animations Loaded!');
console.log('🎨 Enhanced JavaScript Portfolio by Saif Ur Rehman');
