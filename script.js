/**
 * ============================================
 * FUTURISTIC TECH PORTFOLIO - JAVASCRIPT
 * ============================================
 * Advanced animations, interactions, and optimizations
 */

// ============================================
// 1. PERFORMANCE OPTIMIZATION
// ============================================

// Detect if user prefers reduced motion
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Detect device capabilities
const isLowEndDevice = navigator.deviceMemory && navigator.deviceMemory <= 4;
const isSlowConnection = navigator.connection && navigator.connection.effectiveType === '4g' || navigator.connection.effectiveType === '3g';

// ============================================
// 2. INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    initializeAnimations();
    initializeInteractions();
    initializePerformance();
    initializeAccessibility();
});

// ============================================
// 3. ANIMATIONS
// ============================================

function initializeAnimations() {
    // Skip animations if user prefers reduced motion
    if (prefersReducedMotion) {
        document.body.style.setProperty('--transition-fast', '0.01ms');
        document.body.style.setProperty('--transition-normal', '0.01ms');
        document.body.style.setProperty('--transition-slow', '0.01ms');
        return;
    }

    // Parallax effect on mouse move
    if (!isLowEndDevice) {
        addParallaxEffect();
    }

    // Intersection Observer for lazy animations
    observeElementsForAnimation();

    // Cursor glow effect
    if (!isLowEndDevice) {
        addCursorGlowEffect();
    }
}

/**
 * Add parallax effect to background elements
 */
function addParallaxEffect() {
    const orbs = document.querySelectorAll('.gradient-orb');
    
    document.addEventListener('mousemove', (e) => {
        const mouseX = e.clientX / window.innerWidth;
        const mouseY = e.clientY / window.innerHeight;

        orbs.forEach((orb, index) => {
            const moveX = (mouseX - 0.5) * (index + 1) * 20;
            const moveY = (mouseY - 0.5) * (index + 1) * 20;
            
            orb.style.transform = `translate(${moveX}px, ${moveY}px)`;
        });
    });
}

/**
 * Observe elements for animation triggers
 */
function observeElementsForAnimation() {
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

    // Observe all animated elements
    document.querySelectorAll('.link-card, .header-section').forEach(el => {
        observer.observe(el);
    });
}

/**
 * Add cursor glow effect
 */
function addCursorGlowEffect() {
    const cursorGlow = document.createElement('div');
    cursorGlow.style.cssText = `
        position: fixed;
        width: 40px;
        height: 40px;
        background: radial-gradient(circle, rgba(0, 217, 255, 0.4), transparent);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        display: none;
    `;
    document.body.appendChild(cursorGlow);

    let mouseX = 0;
    let mouseY = 0;
    let glowX = 0;
    let glowY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursorGlow.style.display = 'block';
    });

    document.addEventListener('mouseleave', () => {
        cursorGlow.style.display = 'none';
    });

    // Smooth animation loop
    function animateGlow() {
        glowX += (mouseX - glowX) * 0.3;
        glowY += (mouseY - glowY) * 0.3;

        cursorGlow.style.left = (glowX - 20) + 'px';
        cursorGlow.style.top = (glowY - 20) + 'px';

        requestAnimationFrame(animateGlow);
    }

    animateGlow();
}

// ============================================
// 4. INTERACTIONS
// ============================================

function initializeInteractions() {
    // Link card interactions
    addLinkCardInteractions();

    // Ripple effect on click
    addRippleEffect();

    // Sound feedback (optional)
    addSoundFeedback();
}

/**
 * Add interactive effects to link cards
 */
function addLinkCardInteractions() {
    const linkCards = document.querySelectorAll('.link-card');

    linkCards.forEach(card => {
        // Hover effect
        card.addEventListener('mouseenter', () => {
            card.style.transition = 'all 0.3s ease';
        });

        // Click effect
        card.addEventListener('click', (e) => {
            if (e.target.closest('.link-card')) {
                createClickRipple(e);
            }
        });

        // Focus for accessibility
        card.addEventListener('focus', () => {
            card.style.outline = '2px solid var(--neon-cyan)';
            card.style.outlineOffset = '2px';
        });

        card.addEventListener('blur', () => {
            card.style.outline = 'none';
        });
    });
}

/**
 * Create ripple effect on click
 */
function createClickRipple(event) {
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const ripple = document.createElement('span');

    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;

    ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        background: radial-gradient(circle, rgba(0, 217, 255, 0.5), transparent);
        border-radius: 50%;
        left: ${x}px;
        top: ${y}px;
        pointer-events: none;
        animation: rippleAnimation 0.6s ease-out;
    `;

    // Add animation keyframes if not already present
    if (!document.getElementById('ripple-animation')) {
        const style = document.createElement('style');
        style.id = 'ripple-animation';
        style.textContent = `
            @keyframes rippleAnimation {
                from {
                    transform: scale(0);
                    opacity: 1;
                }
                to {
                    transform: scale(1);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }

    card.style.position = 'relative';
    card.style.overflow = 'hidden';
    card.appendChild(ripple);

    setTimeout(() => ripple.remove(), 600);
}

/**
 * Add ripple effect styles
 */
function addRippleEffect() {
    const style = document.createElement('style');
    style.textContent = `
        .link-card {
            position: relative;
            overflow: hidden;
        }
    `;
    document.head.appendChild(style);
}

/**
 * Add subtle sound feedback
 */
function addSoundFeedback() {
    // Create audio context for sound effects
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();

    const linkCards = document.querySelectorAll('.link-card');

    linkCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            playTone(audioContext, 800, 0.05);
        });

        card.addEventListener('click', () => {
            playTone(audioContext, 1000, 0.1);
        });
    });
}

/**
 * Play a simple tone
 */
function playTone(audioContext, frequency, duration) {
    try {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);

        oscillator.frequency.value = frequency;
        oscillator.type = 'sine';

        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);

        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + duration);
    } catch (e) {
        // Silently fail if audio context is not available
    }
}

// ============================================
// 5. PERFORMANCE OPTIMIZATION
// ============================================

function initializePerformance() {
    // Lazy load images
    lazyLoadImages();

    // Optimize animations for low-end devices
    if (isLowEndDevice) {
        disableHeavyAnimations();
    }

    // Optimize for slow connections
    if (isSlowConnection) {
        optimizeForSlowConnection();
    }

    // Monitor performance
    monitorPerformance();
}

/**
 * Lazy load images
 */
function lazyLoadImages() {
    const images = document.querySelectorAll('img[loading="lazy"]');

    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.src;
                    img.removeAttribute('loading');
                    observer.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));
    }
}

/**
 * Disable heavy animations on low-end devices
 */
function disableHeavyAnimations() {
    const style = document.createElement('style');
    style.textContent = `
        .gradient-orb {
            animation: none !important;
        }
        .grid-background {
            animation: none !important;
        }
        .stars {
            display: none !important;
        }
        .profile-glow {
            animation: none !important;
        }
    `;
    document.head.appendChild(style);
}

/**
 * Optimize for slow connections
 */
function optimizeForSlowConnection() {
    const style = document.createElement('style');
    style.textContent = `
        .link-card {
            transition: none !important;
        }
        * {
            animation-duration: 0.1s !important;
        }
    `;
    document.head.appendChild(style);
}

/**
 * Monitor performance metrics
 */
function monitorPerformance() {
    if ('PerformanceObserver' in window) {
        try {
            const observer = new PerformanceObserver((list) => {
                for (const entry of list.getEntries()) {
                    if (entry.duration > 50) {
                        console.warn('Long task detected:', entry.duration + 'ms');
                    }
                }
            });

            observer.observe({ entryTypes: ['longtask'] });
        } catch (e) {
            // Silently fail if not supported
        }
    }
}

// ============================================
// 6. ACCESSIBILITY
// ============================================

function initializeAccessibility() {
    // Keyboard navigation
    addKeyboardNavigation();

    // Screen reader announcements
    addAriaLabels();

    // Focus management
    manageFocus();
}

/**
 * Add keyboard navigation support
 */
function addKeyboardNavigation() {
    const linkCards = document.querySelectorAll('.link-card');
    let currentIndex = -1;

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            // Allow default tab behavior
            return;
        }

        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
            e.preventDefault();
            currentIndex = (currentIndex + 1) % linkCards.length;
            linkCards[currentIndex].focus();
        }

        if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
            e.preventDefault();
            currentIndex = (currentIndex - 1 + linkCards.length) % linkCards.length;
            linkCards[currentIndex].focus();
        }

        if (e.key === 'Enter') {
            const focused = document.activeElement;
            if (focused.classList.contains('link-card')) {
                focused.click();
            }
        }
    });
}

/**
 * Add ARIA labels for screen readers
 */
function addAriaLabels() {
    const profileImage = document.querySelector('.profile-image');
    if (profileImage) {
        profileImage.setAttribute('role', 'img');
        profileImage.setAttribute('aria-label', 'Profile picture of Zaid Khaza\'leh');
    }

    const linkCards = document.querySelectorAll('.link-card');
    linkCards.forEach((card, index) => {
        const title = card.querySelector('.link-content h3')?.textContent || 'Link';
        card.setAttribute('aria-label', `${title} - Link ${index + 1}`);
    });
}

/**
 * Manage focus for better UX
 */
function manageFocus() {
    const linkCards = document.querySelectorAll('.link-card');

    linkCards.forEach(card => {
        card.addEventListener('focus', () => {
            card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });
    });
}

// ============================================
// 7. UTILITY FUNCTIONS
// ============================================

/**
 * Throttle function for performance
 */
function throttle(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Debounce function for performance
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Request animation frame polyfill
 */
if (!window.requestAnimationFrame) {
    window.requestAnimationFrame = function(callback) {
        return setTimeout(callback, 1000 / 60);
    };
}

// ============================================
// 8. SERVICE WORKER REGISTRATION
// ============================================

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Service worker registration can be added here for PWA support
        // navigator.serviceWorker.register('/sw.js');
    });
}

// ============================================
// 9. ERROR HANDLING
// ============================================

window.addEventListener('error', (event) => {
    console.error('Global error:', event.error);
});

window.addEventListener('unhandledrejection', (event) => {
    console.error('Unhandled promise rejection:', event.reason);
});

// ============================================
// 10. EXPORT FOR TESTING
// ============================================

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        addParallaxEffect,
        addLinkCardInteractions,
        createClickRipple,
        playTone,
        lazyLoadImages,
        throttle,
        debounce
    };
}
