// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Hero Slider
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const totalSlides = slides.length;

function showSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    slides[index].classList.add('active');
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    showSlide(currentSlide);
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    showSlide(currentSlide);
}

// Auto-slide every 5 seconds
setInterval(nextSlide, 5000);

// Add event listeners for slider controls
document.querySelector('.next-btn').addEventListener('click', nextSlide);
document.querySelector('.prev-btn').addEventListener('click', prevSlide);

// Agent Filter
const filterBtns = document.querySelectorAll('.filter-btn');
const agentCards = document.querySelectorAll('.agent-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        filterBtns.forEach(b => b.classList.remove('active'));
        // Add active class to clicked button
        btn.classList.add('active');
        
        const filter = btn.getAttribute('data-filter');
        
        agentCards.forEach(card => {
            if (filter === 'all' || card.getAttribute('data-region') === filter) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// AI Recommendations System
const recommendations = [
    {
        title: "ستارلينك للمنازل",
        description: "مثالي للاستخدام المنزلي مع سرعة عالية",
        price: "$599",
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
    },
    {
        title: "كابل إضافي",
        description: "كابل طويل للتركيب في الأماكن البعيدة",
        price: "$25",
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
    },
    {
        title: "حامل معدني",
        description: "حامل قوي لتركيب الجهاز على السطح",
        price: "$50",
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
    }
];

function generateAIRecommendations() {
    const container = document.getElementById('ai-recommendations');
    
    recommendations.forEach(rec => {
        const card = document.createElement('div');
        card.className = 'recommendation-card';
        card.innerHTML = `
            <img src="${rec.image}" alt="${rec.title}" style="width: 100%; height: 150px; object-fit: cover; border-radius: 10px; margin-bottom: 1rem;">
            <h3>${rec.title}</h3>
            <p>${rec.description}</p>
            <p style="font-size: 1.2rem; font-weight: bold; color: #ffd700; margin-top: 1rem;">${rec.price}</p>
        `;
        container.appendChild(card);
    });
}

// Support Chat Functions
function openSupportChat() {
    document.getElementById('support-chat').classList.add('active');
}

function closeSupportChat() {
    document.getElementById('support-chat').classList.remove('active');
}

function sendMessage() {
    const input = document.getElementById('chat-input');
    const message = input.value.trim();
    
    if (message) {
        addMessage(message, 'user');
        input.value = '';
        
        // Simulate bot response
        setTimeout(() => {
            const responses = [
                "شكراً لرسالتك! كيف يمكنني مساعدتك؟",
                "هل تحتاج مساعدة في تركيب الجهاز؟",
                "يمكنني مساعدتك في اختيار الجهاز المناسب",
                "هل تواجه مشكلة تقنية معينة؟"
            ];
            const randomResponse = responses[Math.floor(Math.random() * responses.length)];
            addMessage(randomResponse, 'bot');
        }, 1000);
    }
}

function addMessage(text, sender) {
    const messagesContainer = document.getElementById('chat-messages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;
    messageDiv.innerHTML = `<p>${text}</p>`;
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Add event listener for Enter key in chat input
document.getElementById('chat-input').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        sendMessage();
    }
});

// Smooth scrolling for navigation links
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

// Initialize AI recommendations when page loads
document.addEventListener('DOMContentLoaded', function() {
    generateAIRecommendations();
    
    // Initialize AI system if available
    if (typeof AIRecommendationSystem !== 'undefined') {
        window.aiSystem = new AIRecommendationSystem();
    }
});

// Add scroll effect to header
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(3, 4, 6, 0.95)';
        header.style.backdropFilter = 'blur(10px)';
    } else {
        header.style.background = 'linear-gradient(135deg, #000102ff 0%, #02060eff 100%)';
        header.style.backdropFilter = 'none';
    }
});

// Add animation on scroll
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

// Observe elements for animation
document.querySelectorAll('.service-card, .agent-card, .device-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Search functionality for devices (will be used in devices page)
function searchDevices(query) {
    const devices = document.querySelectorAll('.device-card');
    devices.forEach(device => {
        const title = device.querySelector('h3').textContent.toLowerCase();
        const description = device.querySelector('.device-description').textContent.toLowerCase();
        const searchTerm = query.toLowerCase();
        
        if (title.includes(searchTerm) || description.includes(searchTerm)) {
            device.style.display = 'block';
        } else {
            device.style.display = 'none';
        }
    });
}

// Add to cart functionality (placeholder)
function addToCart(deviceId, deviceName, price) {
    // This would integrate with a shopping cart system
    alert(`تم إضافة ${deviceName} بسعر ${price} إلى السلة`);
}

// Newsletter subscription (placeholder)
function subscribeNewsletter(email) {
    if (email) {
        alert('شكراً لاشتراكك في النشرة الإخبارية!');
    }
}

// Contact form submission (placeholder)
function submitContactForm(formData) {
    alert('شكراً لرسالتك! سنتواصل معك قريباً.');
}

// Language switcher (if needed in future)
function switchLanguage(lang) {
    // This would handle language switching
    console.log('Switching to language:', lang);
}

// Theme switcher (if needed in future)
function toggleTheme() {
    document.body.classList.toggle('dark-theme');
    localStorage.setItem('theme', document.body.classList.contains('dark-theme') ? 'dark' : 'light');
}

// Load saved theme
document.addEventListener('DOMContentLoaded', function() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
    }
});
