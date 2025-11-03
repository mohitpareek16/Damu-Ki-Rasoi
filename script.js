// ===== PAGE LOADER =====
window.addEventListener('load', () => {
    const loader = document.getElementById('page-loader');
    setTimeout(() => {
        if (loader) {
            loader.classList.add('hidden');
            setTimeout(() => {
                loader.style.display = 'none';
            }, 500);
        }
    }, 800);
});

// ===== HEADER SCROLL EFFECT =====
window.addEventListener('scroll', () => {
    const header = document.getElementById('header');
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// ===== SET CURRENT YEAR IN FOOTER =====
document.getElementById('current-year').textContent = new Date().getFullYear();

// ===== MOBILE NAV TOGGLE =====
const nav = document.querySelector('.nav');
const navToggle = document.getElementById('nav-toggle');
const primaryNav = document.getElementById('primary-navigation');

if (navToggle && nav && primaryNav) {
    navToggle.addEventListener('click', () => {
        const isOpen = nav.classList.toggle('open');
        navToggle.setAttribute('aria-expanded', String(isOpen));
    });
    // Close after clicking a link
    primaryNav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            if (nav.classList.contains('open')) {
                nav.classList.remove('open');
                navToggle.setAttribute('aria-expanded', 'false');
            }
        });
    });
}

// ===== SCROLL REVEAL ANIMATION =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all sections for scroll reveal
document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});

// ===== SIGNATURE DISH CARDS EXPANSION =====
const expandButtons = document.querySelectorAll('.expand-btn');
expandButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.stopPropagation();
        const card = button.closest('.signature-card');
        card.classList.toggle('expanded');
        
        // Toggle button text
        if (card.classList.contains('expanded')) {
            button.textContent = '−';
        } else {
            button.textContent = '+';
        }
    });
});

// ===== TESTIMONIAL SLIDER =====
let currentTestimonial = 0;
const testimonialSlides = document.querySelectorAll('.testimonial-slide');
const totalTestimonials = testimonialSlides.length;

function showTestimonial(index) {
    // Remove active class from all slides
    testimonialSlides.forEach(slide => {
        slide.classList.remove('active');
    });
    
    // Add active class to current slide
    testimonialSlides[index].classList.add('active');
}

function nextTestimonial() {
    currentTestimonial = (currentTestimonial + 1) % totalTestimonials;
    showTestimonial(currentTestimonial);
}

function prevTestimonial() {
    currentTestimonial = (currentTestimonial - 1 + totalTestimonials) % totalTestimonials;
    showTestimonial(currentTestimonial);
}

// Initialize slider
showTestimonial(0);

// Button event listeners
const nextBtn = document.querySelector('.slider-next');
const prevBtn = document.querySelector('.slider-prev');

if (nextBtn) {
    nextBtn.addEventListener('click', nextTestimonial);
}

if (prevBtn) {
    prevBtn.addEventListener('click', prevTestimonial);
}

// Auto-advance slider every 5 seconds
setInterval(nextTestimonial, 5000);

// ===== EVENT MODAL FUNCTIONALITY =====
const eventCards = document.querySelectorAll('.event-card');
const modal = document.getElementById('modal');
const modalBody = document.getElementById('modal-body');
const modalClose = document.querySelector('.modal-close');

// Event data
const eventData = {
    1: {
        title: 'The Jaipur Palace Wedding',
        story: 'The vision was "modern royalty." We curated a 10-course Rajasthani feast, blending authentic dal baati churma with contemporary plating. The highlight was our bespoke dessert bar featuring traditional mithai reimagined as modern art pieces. Each dish told a story of Rajasthan\'s royal heritage, while our team delivered impeccable service to 500 guests across three days.',
        images: [
            'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=600&h=400&fit=crop',
            'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=600&h=400&fit=crop',
            'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=600&h=400&fit=crop'
        ],
        quote: '"An absolutely magical experience. Damu Ki Rasoi brought our royal vision to life with food that was both authentic and innovative. Our guests still talk about it!"'
    },
    2: {
        title: 'Corporate Launch Celebration',
        story: 'A sophisticated corporate launch for 200 guests featuring modern Indian street food stations and premium cocktail pairings. We created interactive live stations including gourmet chaat counters, hand-pulled rumali roti, and a bespoke jalebi fountain. The fusion of traditional flavors with contemporary presentation created an unforgettable brand experience.',
        images: [
            'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=600&h=400&fit=crop',
            'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=600&h=400&fit=crop',
            'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=600&h=400&fit=crop'
        ],
        quote: '"Our team was blown away by the attention to detail and the modern take on classic dishes. It was the perfect launch event."'
    },
    3: {
        title: 'Festival Feast Extravaganza',
        story: 'A grand Diwali celebration for 300 guests featuring traditional sweets, gourmet chaat, and a live tandoor station. We designed a multi-level menu showcasing regional specialties from across India, with stunning presentations that honored the festival of lights. The evening culminated with a dessert bar featuring 20+ varieties of mithai and fusion treats.',
        images: [
            'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=600&h=400&fit=crop',
            'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=600&h=400&fit=crop',
            'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=600&h=400&fit=crop'
        ],
        quote: '"The most authentic and delicious Diwali feast we have ever experienced. It brought back childhood memories while introducing us to new flavors."'
    }
};

// Open modal function
function openModal(eventId) {
    const event = eventData[eventId];
    if (!event) return;
    
    modalBody.innerHTML = `
        <h2 class="modal-title">${event.title}</h2>
        <p class="modal-text">${event.story}</p>
        <div class="modal-gallery">
            ${event.images.map(img => `<img src="${img}" alt="${event.title}">`).join('')}
        </div>
        <p class="modal-quote">${event.quote}</p>
    `;
    
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

// Close modal function
function closeModal() {
    modal.classList.remove('show');
    document.body.style.overflow = 'auto';
}

// Event card click handlers
eventCards.forEach(card => {
    card.addEventListener('click', () => {
        const eventId = parseInt(card.dataset.event);
        openModal(eventId);
    });
});

// Close modal handlers
if (modalClose) {
    modalClose.addEventListener('click', closeModal);
}

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('show')) {
        closeModal();
    }
});

// ===== CONTACT FORM HANDLING =====
const contactForm = document.getElementById('contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Collect form data
        const formData = new FormData(contactForm);
        const data = {};
        formData.forEach((value, key) => {
            data[key] = value;
        });
        
        // Simple form validation
        const requiredFields = contactForm.querySelectorAll('[required]');
        let isValid = true;
        
        requiredFields.forEach(field => {
            if (!field.value.trim()) {
                isValid = false;
                field.style.borderColor = '#ff6b6b';
            } else {
                field.style.borderColor = '';
            }
        });
        
        if (isValid) {
            // Success message
            alert('Thank you for your inquiry! Our team will be in touch within 24 hours.');
            contactForm.reset();
        } else {
            alert('Please fill in all required fields.');
        }
    });
}

// ===== SMOOTH SCROLLING FOR ANCHOR LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#' || href === '#hero') {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
            return;
        }
        
        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            const offset = 80; // Header height
            const elementPosition = target.offsetTop;
            const offsetPosition = elementPosition - offset;
            
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===== ADDITIONAL INTERACTIVITY =====
// Image hover zoom effect (handled by CSS, but can enhance with JS if needed)
const signatureImages = document.querySelectorAll('.signature-image img');
signatureImages.forEach(img => {
    img.addEventListener('mousemove', (e) => {
        // Enhanced hover effect
        const rect = img.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const moveX = (x - centerX) * 0.05;
        const moveY = (y - centerY) * 0.05;
        
        img.style.transform = `translate(${moveX}px, ${moveY}px) scale(1.1)`;
    });
    
    img.addEventListener('mouseleave', () => {
        img.style.transform = 'scale(1)';
    });
});

console.log('🎉 Damu Ki Rasoi website loaded successfully!');

