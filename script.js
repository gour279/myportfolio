// Navigation functionality
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

// Mobile menu toggle
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Navbar scroll effect
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)';
    } else {
        navbar.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.1)';
    }

    lastScroll = currentScroll;
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            const offsetTop = target.offsetTop - 70; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe skill items
const skillItems = document.querySelectorAll('.skill-item');
skillItems.forEach(item => {
    observer.observe(item);
});

// Observe timeline items
const timelineItems = document.querySelectorAll('.timeline-item');
timelineItems.forEach(item => {
    observer.observe(item);
});

// Observe project cards
const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach(card => {
    observer.observe(card);
});

// Animate skill progress bars
const animateSkills = () => {
    const skillProgressBars = document.querySelectorAll('.skill-progress');

    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBar = entry.target;
                const skillLevel = progressBar.getAttribute('data-skill');

                // Reset and animate
                progressBar.style.width = '0%';
                setTimeout(() => {
                    progressBar.style.width = skillLevel + '%';
                }, 100);

                skillObserver.unobserve(progressBar);
            }
        });
    }, { threshold: 0.5 });

    skillProgressBars.forEach(bar => {
        skillObserver.observe(bar);
    });
};

// Initialize skill animations
animateSkills();

// Contact form handling
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
                e.preventDefault();

                // Get form values
                const name = document.getElementById('name').value;
                const email = document.getElementById('email').value;
                const subject = document.getElementById('subject').value;
                const message = document.getElementById('message').value;

                // Create mailto link (since we're using HTML only)
                const mailtoLink = `mailto:sujalgour0@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;
        
        // Open email client
        window.location.href = mailtoLink;
        
        // Reset form
        contactForm.reset();
        
        // Show success message (optional)
        alert('Thank you for your message! Your email client will open shortly.');
    });
}

// Add active state to navigation links based on scroll position
const sections = document.querySelectorAll('section[id]');

const activateNavLink = () => {
    const scrollY = window.pageYOffset;
    
    // Check if at top of page
    if (scrollY < 100) {
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#home') {
                link.classList.add('active');
            }
        });
        return;
    }
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
};

// Set initial active state
document.addEventListener('DOMContentLoaded', () => {
    activateNavLink();
});

window.addEventListener('scroll', activateNavLink);

// Preload optimization - prevent layout shift
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// Add smooth fade-in for page load
document.addEventListener('DOMContentLoaded', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease-in';
        document.body.style.opacity = '1';
    }, 10);
});

// Prevent flickering on scroll
let ticking = false;
const updateOnScroll = () => {
    activateNavLink();
    ticking = false;
};

window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(updateOnScroll);
        ticking = true;
    }
});

// Handle window resize
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    }
});

// Typewriter Effect for Home Section
const typewriterEffect = () => {
    const titleElement = document.querySelector('.home-title');
    if (!titleElement) return;
    
    const highlightText = titleElement.querySelector('.highlight');
    
    if (highlightText) {
        const originalHTML = titleElement.innerHTML;
        const highlightContent = highlightText.textContent;
        const typeText = "Hi, I'm ";
        
        // Clear and start typing
        titleElement.innerHTML = '';
        titleElement.style.opacity = '1';
        
        let i = 0;
        const typeInterval = setInterval(() => {
            if (i < typeText.length) {
                const textNode = document.createTextNode(typeText.charAt(i));
                titleElement.appendChild(textNode);
                i++;
            } else {
                clearInterval(typeInterval);
                // Add highlight with animation
                const span = document.createElement('span');
                span.className = 'highlight';
                span.textContent = highlightContent;
                span.style.opacity = '0';
                span.style.transition = 'opacity 0.8s ease';
                titleElement.appendChild(span);
                
                // Fade in the highlight
                requestAnimationFrame(() => {
                    span.style.opacity = '1';
                });
            }
        }, 120);
    }
};

// Initialize typewriter on load (only once)
let typewriterInitialized = false;
window.addEventListener('load', () => {
    if (!typewriterInitialized) {
        setTimeout(typewriterEffect, 800);
        typewriterInitialized = true;
    }
});

// Interactive Button Ripple Effect
const addRippleEffect = () => {
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
};

// Initialize ripple effect
addRippleEffect();

// Animated Counter for Skills
const animateCounters = () => {
    const skillPercentages = document.querySelectorAll('.skill-percentage');
    
    skillPercentages.forEach(percentage => {
        const target = parseInt(percentage.textContent);
        let current = 0;
        const increment = target / 30;
        const duration = 1500;
        const stepTime = duration / 30;
        
        const counter = setInterval(() => {
            current += increment;
            if (current >= target) {
                percentage.textContent = target + '%';
                clearInterval(counter);
            } else {
                percentage.textContent = Math.floor(current) + '%';
            }
        }, stepTime);
    });
};

// Observe skills section for counter animation
const skillsSection = document.querySelector('#skills');
if (skillsSection) {
    const skillsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
                skillsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });
    
    skillsObserver.observe(skillsSection);
}

// Interactive Project Cards - Tilt Effect
const addTiltEffect = () => {
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
        });
    });
};

addTiltEffect();

// Back to Top Button
const createBackToTopButton = () => {
    const button = document.createElement('button');
    button.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 15l-6-6-6 6"/></svg>';
    button.className = 'back-to-top';
    button.setAttribute('aria-label', 'Back to top');
    document.body.appendChild(button);
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            button.classList.add('visible');
        } else {
            button.classList.remove('visible');
        }
    });
    
    button.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
};

createBackToTopButton();

// Interactive Form Inputs
const addFormInteractivity = () => {
    const inputs = document.querySelectorAll('.form-group input, .form-group textarea');
    
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            if (this.value === '') {
                this.parentElement.classList.remove('focused');
            }
        });
        
        // Check if input has value on load
        if (input.value !== '') {
            input.parentElement.classList.add('focused');
        }
    });
};

addFormInteractivity();

// Floating Animation for Social Icons
const addFloatingAnimation = () => {
    const socialIcons = document.querySelectorAll('.social-links a, .social-links-contact a');
    
    socialIcons.forEach((icon, index) => {
        icon.style.animationDelay = `${index * 0.1}s`;
        icon.classList.add('float-animation');
    });
};

addFloatingAnimation();

// Interactive Tag Hover Effects
const addTagInteractivity = () => {
    const tags = document.querySelectorAll('.tag, .interest-tags .tag');
    
    tags.forEach(tag => {
        tag.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1) translateY(-2px)';
        });
        
        tag.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) translateY(0)';
        });
    });
};

addTagInteractivity();

// Scroll Progress Indicator
const createScrollProgress = () => {
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', () => {
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (window.pageYOffset / windowHeight) * 100;
        progressBar.style.width = scrolled + '%';
    });
};

createScrollProgress();

// Parallax Effect for Home Section
const addParallaxEffect = () => {
    const homeSection = document.querySelector('.home');
    if (!homeSection) return;
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const homeContent = homeSection.querySelector('.home-content');
        
        if (homeContent && scrolled < window.innerHeight) {
            homeContent.style.transform = `translateY(${scrolled * 0.5}px)`;
            homeContent.style.opacity = 1 - (scrolled / window.innerHeight) * 0.5;
        }
    });
};

addParallaxEffect();

// Interactive Skills Bar Hover
const addSkillsHover = () => {
    const skillItems = document.querySelectorAll('.skill-item');
    
    skillItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            const progressBar = this.querySelector('.skill-progress');
            if (progressBar) {
                progressBar.style.transform = 'scaleY(1.2)';
            }
        });
        
        item.addEventListener('mouseleave', function() {
            const progressBar = this.querySelector('.skill-progress');
            if (progressBar) {
                progressBar.style.transform = 'scaleY(1)';
            }
        });
    });
};

addSkillsHover();

// Animated Gradient Background for Home
const addAnimatedGradient = () => {
    const homeSection = document.querySelector('.home');
    if (homeSection) {
        homeSection.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)';
        homeSection.style.backgroundSize = '200% 200%';
        homeSection.style.animation = 'gradientShift 15s ease infinite';
    }
};

addAnimatedGradient();