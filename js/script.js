// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initLoader();
    initNavigation();
    initHeroSlider();
    initAOS();
    initCounters();
    initBackToTop();
    
    // Add smooth scrolling for anchor links
    initSmoothScrolling();
    
    // Initialize responsive animations
    initResponsiveAnimations();
});

// Loader with logo animation
function initLoader() {
    const loader = document.getElementById('loader');
    
    window.addEventListener('load', function() {
        setTimeout(() => {
            loader.classList.add('hide');
            setTimeout(() => {
                loader.style.display = 'none';
            }, 1000);
        }, 2000);
    });
}

// Navigation
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const hamburger = document.querySelector('.nav-hamburger');
    const menu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Mobile menu toggle
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        menu.classList.toggle('active');
        document.body.style.overflow = menu.classList.contains('active') ? 'hidden' : 'visible';
    });
    
    // Close mobile menu when link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            menu.classList.remove('active');
            document.body.style.overflow = 'visible';
        });
    });
    
    // Set active nav link based on current page
    setActiveNavLink();
}

function setActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        }
    });
}

// Hero Slider
function initHeroSlider() {
    if (document.querySelector('.hero-swiper')) {
        const heroSwiper = new Swiper('.hero-swiper', {
            loop: true,
            autoplay: {
                delay: 5000,
                disableOnInteraction: false,
            },
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            effect: 'fade',
            fadeEffect: {
                crossFade: true
            },
            speed: 1000,
        });
        
        // Add typewriter effect to hero titles
        initTypewriter();
    }
}

// Typewriter Effect
function initTypewriter() {
    const titles = document.querySelectorAll('.typewriter');
    titles.forEach(title => {
        const text = title.textContent;
        title.textContent = '';
        title.style.borderRight = '3px solid var(--accent-gold)';
        
        let i = 0;
        const typeInterval = setInterval(() => {
            title.textContent += text.charAt(i);
            i++;
            if (i >= text.length) {
                clearInterval(typeInterval);
                setTimeout(() => {
                    title.style.borderRight = 'none';
                }, 1000);
            }
        }, 100);
    });
}

// Initialize AOS (Animate On Scroll) with responsive settings
function initAOS() {
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true,
        offset: 100,
        disable: function() {
            const isMobile = window.innerWidth < 768;
            if (isMobile) {
                // Initialize fallback animations for mobile
                initMobileAnimations();
            }
            return isMobile;
        }
    });
}

// Initialize animations for mobile devices
function initMobileAnimations() {
    const animatedElements = document.querySelectorAll('[data-aos]');
    
    animatedElements.forEach(element => {
        // Remove AOS attributes to prevent conflicts
        element.removeAttribute('data-aos');
        element.removeAttribute('data-aos-delay');
        element.removeAttribute('data-aos-duration');
        
        // Add mobile-specific animation class
        element.classList.add('mobile-animate');
    });
    
    // Initialize intersection observer for mobile animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    document.querySelectorAll('.mobile-animate').forEach(element => {
        observer.observe(element);
    });
}

// Initialize responsive animations
function initResponsiveAnimations() {
    // Check if we're on mobile and AOS is disabled
    if (window.innerWidth < 768) {
        initMobileAnimations();
    }
    
    // Reinitialize on window resize
    window.addEventListener('resize', debounce(function() {
        if (window.innerWidth < 768) {
            initMobileAnimations();
        }
    }, 250));
}

// Initialize map markers animation
function initMapMarkers() {
    const markers = document.querySelectorAll('.marker');
    if (markers.length > 0) {
        markers.forEach((marker, index) => {
            setTimeout(() => {
                marker.style.opacity = '1';
                marker.style.transform = 'translate(-50%, -50%) scale(1)';
            }, index * 200);
        });
    }
}

// Enhanced custom animations
function initCustomAnimations() {
    const animateOnScroll = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                
                // Add specific animations based on class
                if (entry.target.classList.contains('fade-in')) {
                    entry.target.style.animation = 'fadeIn 1s ease-out forwards';
                } else if (entry.target.classList.contains('slide-up')) {
                    entry.target.style.animation = 'slideInUp 1s ease-out forwards';
                } else if (entry.target.classList.contains('slide-left')) {
                    entry.target.style.animation = 'slideInLeft 1s ease-out forwards';
                } else if (entry.target.classList.contains('slide-right')) {
                    entry.target.style.animation = 'slideInRight 1s ease-out forwards';
                }
                
                observer.unobserve(entry.target);
            }
        });
    };
    
    const observer = new IntersectionObserver(animateOnScroll, {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    });
    
    const elementsToAnimate = document.querySelectorAll('[data-aos], .fade-in, .slide-up, .slide-left, .slide-right');
    
    elementsToAnimate.forEach(element => {
    // Commented out opacity: 0 to keep all sections visible
    // if (!element.classList.contains('always-visible')) {
    //     element.style.opacity = '0';
    // }
        observer.observe(element);
    });
}

// Counter Animation
function initCounters() {
    const counters = document.querySelectorAll('.stat-number');
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-target'));
                const increment = target / 100;
                let current = 0;
                
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        counter.textContent = target + (target === 98 ? '%' : '+');
                        clearInterval(timer);
                    } else {
                        counter.textContent = Math.floor(current) + (target === 98 ? '%' : '+');
                    }
                }, 20);
                
                observer.unobserve(counter);
            }
        });
    }, observerOptions);
    
    counters.forEach(counter => {
        observer.observe(counter);
    });
}

// Back to Top Button
function initBackToTop() {
    const backToTopBtn = document.getElementById('back-to-top');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            backToTopBtn.style.display = 'flex';
            setTimeout(() => backToTopBtn.style.opacity = '1', 10);
        } else {
            backToTopBtn.style.opacity = '0';
            setTimeout(() => backToTopBtn.style.display = 'none', 300);
        }
    });
    
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Smooth Scrolling
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 70;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Utility Functions

// Add loading animation to buttons
function addButtonLoading(button) {
    const originalText = button.innerHTML;
    button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
    button.disabled = true;
    
    setTimeout(() => {
        button.innerHTML = originalText;
        button.disabled = false;
    }, 2000);
}

// Add hover effects to cards
function initCardHoverEffects() {
    const cards = document.querySelectorAll('.service-card, .news-card, .team-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            if (window.innerWidth > 768) { // Only apply hover effects on desktop
                this.style.transform = 'translateY(-10px)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            if (window.innerWidth > 768) { // Only apply hover effects on desktop
                this.style.transform = 'translateY(0)';
            }
        });
    });
}

// Initialize parallax effect for hero backgrounds
function initParallax() {
    const parallaxElements = document.querySelectorAll('.parallax');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        parallaxElements.forEach(element => {
            element.style.transform = `translateY(${rate}px)`;
        });
    });
}

// Form validation utility
function validateForm(form) {
    const inputs = form.querySelectorAll('input[required], textarea[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.classList.add('error');
            isValid = false;
        } else {
            input.classList.remove('error');
        }
    });
    
    return isValid;
}

// Add error styles for form validation
const style = document.createElement('style');
style.textContent = `
    .error {
        border-color: #ef4444 !important;
        box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1) !important;
    }
    
    /* Mobile animation styles */
    .mobile-animate {
        opacity: 0;
        transform: translateY(20px);
        transition: opacity 0.6s ease, transform 0.6s ease;
    }
    
    .mobile-animate.animate {
        opacity: 1;
        transform: translateY(0);
    }
`;
document.head.appendChild(style);

// Initialize page-specific functionality
function initPageSpecific() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    switch(currentPage) {
        case 'index.html':
        case '':
            initHomePage();
            break;
        case 'about.html':
            initAboutPage();
            break;
        case 'services.html':
            initServicesPage();
            break;
        case 'contact.html':
            initContactPage();
            break;
    }
}

// Page-specific initializers
function initHomePage() {
    initCustomAnimations();
    initCardHoverEffects();
}

function initAboutPage() {
    // About page specific functionality will be added
}

function initServicesPage() {
    // Services page specific functionality will be added
}

function initContactPage() {
    // Contact page specific functionality will be added
}

// Call page-specific initialization
document.addEventListener('DOMContentLoaded', initPageSpecific);

// Performance optimization
function debounce(func, wait, immediate) {
    let timeout;
    return function executedFunction() {
        const context = this;
        const args = arguments;
        const later = function() {
            timeout = null;
            if (!immediate) func.apply(context, args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
    };
}

// Optimize scroll events
const optimizedScrollHandler = debounce(function() {
    // Handle scroll events here
}, 16); // 60fps

window.addEventListener('scroll', optimizedScrollHandler);