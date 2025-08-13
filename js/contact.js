// Contact Page Specific JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Initialize animations for small screens
    initResponsiveAnimations();
    
    // Add floating animation to contact info card
    initFloatingAnimation();
    
    // Add hover effects to office cards
    initOfficeCards();
    
    // Initialize form validation
    initFormValidation();
});

function initResponsiveAnimations() {
    // Check if AOS is disabled on mobile and provide fallback
    if (window.innerWidth < 768) {
        const animatedElements = document.querySelectorAll('[data-aos]');
        
        animatedElements.forEach(element => {
            // Remove AOS attributes to prevent conflicts
            element.removeAttribute('data-aos');
            element.removeAttribute('data-aos-delay');
            
            // Add simple fade-in animation for mobile
            element.style.opacity = '0';
            element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            
            // Create intersection observer for mobile animations
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.1 });
            
            observer.observe(element);
        });
    }
}

function initFloatingAnimation() {
    const infoCard = document.querySelector('.info-card');
    if (infoCard) {
        // Add event listener for reduced motion preference
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        
        if (!prefersReducedMotion) {
            infoCard.classList.add('floating-animation');
        }
    }
}

function initOfficeCards() {
    const officeCards = document.querySelectorAll('.office-card');
    
    officeCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            if (window.innerWidth > 768) { // Only on desktop
                this.style.transform = 'translateY(-10px)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            if (window.innerWidth > 768) { // Only on desktop
                this.style.transform = 'translateY(0)';
            }
        });
    });
}

function initFormValidation() {
    const form = document.getElementById('contactForm');
    if (!form) return;
    
    const inputs = form.querySelectorAll('input, textarea, select');
    
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            const formGroup = this.closest('.form-group');
            if (formGroup) {
                formGroup.classList.add('focused');
            }
        });
        
        input.addEventListener('blur', function() {
            const formGroup = this.closest('.form-group');
            if (formGroup) {
                formGroup.classList.remove('focused');
                if (this.value) {
                    formGroup.classList.add('has-value');
                } else {
                    formGroup.classList.remove('has-value');
                }
            }
        });
    });
    
    // Add real-time validation for email field
    const emailInput = form.querySelector('#email');
    if (emailInput) {
        emailInput.addEventListener('input', function() {
            if (this.value && !validateEmail(this.value)) {
                this.classList.add('invalid');
            } else {
                this.classList.remove('invalid');
            }
        });
    }
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Handle form submission
function handleFormSubmit(event) {
    event.preventDefault();
    
    const form = event.target;
    const formData = new FormData(form);
    const submitButton = form.querySelector('button[type="submit"]');
    
    // Show loading state
    submitButton.disabled = true;
    submitButton.innerHTML = 'Sending... <i class="fas fa-spinner fa-spin"></i>';
    
    // Simulate form submission (replace with actual AJAX call)
    setTimeout(() => {
        // Reset form
        form.reset();
        
        // Show success message
        submitButton.innerHTML = 'Message Sent! <i class="fas fa-check"></i>';
        
        // Reset button after delay
        setTimeout(() => {
            submitButton.disabled = false;
            submitButton.innerHTML = 'Send Message <i class="fas fa-paper-plane"></i>';
        }, 3000);
    }, 1500);
}

// Add form submission handler if form exists
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', handleFormSubmit);
}