// ===== GLOBAL VARIABLES =====
let isLoading = true;
let currentTheme = 'dark';
let particles = [];
let animationId;

// ===== DOM ELEMENTS =====
const elements = {
  loading: document.getElementById('loading'),
  header: document.getElementById('header'),
  navToggle: document.getElementById('navToggle'),
  navMenu: document.getElementById('navMenu'),
  navLinks: document.querySelectorAll('.nav__link'),
  themeToggle: document.getElementById('themeToggle'),
  scrollProgress: document.getElementById('scrollProgress'),
  cursor: document.getElementById('cursor'),
  cursorFollower: document.getElementById('cursorFollower'),
  particlesContainer: document.getElementById('particles'),
  contactForm: document.getElementById('contactForm')
};

// ===== UTILITY FUNCTIONS =====
const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

const throttle = (func, limit) => {
  let inThrottle;
  return function() {
    const args = arguments;
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
};

const lerp = (start, end, factor) => {
  return start + (end - start) * factor;
};

const getRandomBetween = (min, max) => {
  return Math.random() * (max - min) + min;
};

// ===== LOADING SCREEN =====
const initLoading = () => {
  // Simulate loading time
  setTimeout(() => {
    if (elements.loading) {
      elements.loading.classList.add('hidden');
      setTimeout(() => {
        elements.loading.style.display = 'none';
        isLoading = false;
        initAnimations();
      }, 500);
    }
  }, 2000);
};

// ===== THEME TOGGLE =====
const initTheme = () => {
  // Check for saved theme preference or default to 'dark'
  const savedTheme = localStorage.getItem('theme') || 'dark';
  currentTheme = savedTheme;
  document.documentElement.setAttribute('data-theme', currentTheme);
  updateThemeIcon();
};

const toggleTheme = () => {
  currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', currentTheme);
  localStorage.setItem('theme', currentTheme);
  updateThemeIcon();
};

const updateThemeIcon = () => {
  const icon = elements.themeToggle?.querySelector('i');
  if (icon) {
    icon.className = currentTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
  }
};

// ===== NAVIGATION =====
const initNavigation = () => {
  // Mobile menu toggle
  elements.navToggle?.addEventListener('click', toggleMobileMenu);
  
  // Close mobile menu when clicking on links
  elements.navLinks.forEach(link => {
    link.addEventListener('click', () => {
      closeMobileMenu();
      updateActiveNavLink(link);
    });
  });
  
  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        const headerHeight = elements.header?.offsetHeight || 80;
        const targetPosition = target.offsetTop - headerHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
};

const toggleMobileMenu = () => {
  elements.navMenu?.classList.toggle('active');
  elements.navToggle?.classList.toggle('active');
  document.body.style.overflow = elements.navMenu?.classList.contains('active') ? 'hidden' : '';
};

const closeMobileMenu = () => {
  elements.navMenu?.classList.remove('active');
  elements.navToggle?.classList.remove('active');
  document.body.style.overflow = '';
};

const updateActiveNavLink = (activeLink) => {
  elements.navLinks.forEach(link => link.classList.remove('active'));
  activeLink.classList.add('active');
};

// ===== SCROLL EFFECTS =====
const initScrollEffects = () => {
  window.addEventListener('scroll', throttle(handleScroll, 16));
};

const handleScroll = () => {
  updateScrollProgress();
  updateHeaderOnScroll();
  updateActiveNavOnScroll();
};

const updateScrollProgress = () => {
  const scrollTop = window.pageYOffset;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const scrollPercent = (scrollTop / docHeight) * 100;
  
  if (elements.scrollProgress) {
    elements.scrollProgress.style.width = `${scrollPercent}%`;
  }
};

const updateHeaderOnScroll = () => {
  if (elements.header) {
    if (window.scrollY > 100) {
      elements.header.classList.add('scrolled');
    } else {
      elements.header.classList.remove('scrolled');
    }
  }
};

const updateActiveNavOnScroll = () => {
  const sections = document.querySelectorAll('section[id]');
  const scrollPos = window.scrollY + 200;
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute('id');
    const navLink = document.querySelector(`.nav__link[href="#${sectionId}"]`);
    
    if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
      elements.navLinks.forEach(link => link.classList.remove('active'));
      navLink?.classList.add('active');
    }
  });
};

// ===== CUSTOM CURSOR =====
const initCursor = () => {
  if (window.innerWidth > 768 && !('ontouchstart' in window)) {
    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    let followerX = 0, followerY = 0;
    
    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });
    
    const updateCursor = () => {
      cursorX = lerp(cursorX, mouseX, 0.9);
      cursorY = lerp(cursorY, mouseY, 0.9);
      followerX = lerp(followerX, mouseX, 0.1);
      followerY = lerp(followerY, mouseY, 0.1);
      
      if (elements.cursor) {
        elements.cursor.style.left = `${cursorX}px`;
        elements.cursor.style.top = `${cursorY}px`;
      }
      
      if (elements.cursorFollower) {
        elements.cursorFollower.style.left = `${followerX}px`;
        elements.cursorFollower.style.top = `${followerY}px`;
      }
      
      requestAnimationFrame(updateCursor);
    };
    
    updateCursor();
    
    // Cursor hover effects
    const hoverElements = document.querySelectorAll('a, button, .btn, .project__card, .skill__item');
    hoverElements.forEach(el => {
      el.addEventListener('mouseenter', () => {
        elements.cursorFollower?.classList.add('hover');
      });
      el.addEventListener('mouseleave', () => {
        elements.cursorFollower?.classList.remove('hover');
      });
    });
  }
};

// ===== PARTICLES SYSTEM =====
class Particle {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.size = getRandomBetween(2, 6);
    this.speedX = getRandomBetween(-1, 1);
    this.speedY = getRandomBetween(-2, -0.5);
    this.opacity = getRandomBetween(0.3, 0.8);
    this.life = 1;
    this.decay = getRandomBetween(0.005, 0.015);
  }
  
  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    this.life -= this.decay;
    this.opacity = this.life;
  }
  
  draw(ctx) {
    ctx.save();
    ctx.globalAlpha = this.opacity;
    ctx.fillStyle = '#4f46e5';
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

const initParticles = () => {
  if (!elements.particlesContainer) return;
  
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  elements.particlesContainer.appendChild(canvas);
  
  const resizeCanvas = () => {
    canvas.width = elements.particlesContainer.offsetWidth;
    canvas.height = elements.particlesContainer.offsetHeight;
  };
  
  resizeCanvas();
  window.addEventListener('resize', debounce(resizeCanvas, 250));
  
  const createParticle = () => {
    const x = getRandomBetween(0, canvas.width);
    const y = canvas.height + 10;
    particles.push(new Particle(x, y));
  };
  
  const animateParticles = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Create new particles
    if (Math.random() < 0.1) {
      createParticle();
    }
    
    // Update and draw particles
    particles = particles.filter(particle => {
      particle.update();
      particle.draw(ctx);
      return particle.life > 0;
    });
    
    animationId = requestAnimationFrame(animateParticles);
  };
  
  animateParticles();
};

// ===== INTERSECTION OBSERVER =====
const initIntersectionObserver = () => {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate');
        
        // Special animations for specific elements
        if (entry.target.classList.contains('skill__item')) {
          animateSkills(entry.target);
        } else if (entry.target.classList.contains('project__card')) {
          animateProjectCard(entry.target);
        } else if (entry.target.classList.contains('hero__stat-number')) {
          animateCounter(entry.target);
        }
      }
    });
  }, observerOptions);
  
  // Observe elements
  const elementsToObserve = document.querySelectorAll(`
    .hero__text,
    .hero__image,
    .about__text,
    .about__image,
    .skills__group,
    .project__card,
    .course__item,
    .certification__item,
    .contact__item,
    .hero__stat
  `);
  
  elementsToObserve.forEach(el => observer.observe(el));
};

const animateSkills = (skillGroup) => {
  const skills = skillGroup.querySelectorAll('.skill__item');
  skills.forEach((skill, index) => {
    setTimeout(() => {
      skill.style.transform = 'translateY(0)';
      skill.style.opacity = '1';
    }, index * 100);
  });
};

const animateProjectCard = (card) => {
  card.style.transform = 'translateY(0)';
  card.style.opacity = '1';
};

const animateCounter = (counter) => {
  const target = parseInt(counter.textContent);
  let current = 0;
  const increment = target / 50;
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    counter.textContent = Math.floor(current) + '+';
  }, 50);
};

// ===== CONTACT FORM =====
const initContactForm = () => {
  if (!elements.contactForm) return;
  
  elements.contactForm.addEventListener('submit', handleFormSubmit);
  
  // Floating label animation
  const inputs = elements.contactForm.querySelectorAll('.form__input');
  inputs.forEach(input => {
    input.addEventListener('focus', () => {
      input.parentElement.classList.add('focused');
    });
    
    input.addEventListener('blur', () => {
      if (!input.value) {
        input.parentElement.classList.remove('focused');
      }
    });
    
    // Check if input has value on load
    if (input.value) {
      input.parentElement.classList.add('focused');
    }
  });
};

const handleFormSubmit = async (e) => {
  e.preventDefault();
  
  const formData = new FormData(elements.contactForm);
  const data = Object.fromEntries(formData);
  
  // Validate form data
  if (!data.name || !data.email || !data.message) {
    showNotification('Please fill in all required fields.', 'error');
    return;
  }
  
  // Show loading state
  const submitBtn = elements.contactForm.querySelector('button[type="submit"]');
  const originalText = submitBtn.innerHTML;
  submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> <span>Preparing...</span>';
  submitBtn.disabled = true;
  
  try {
    // Try EmailJS first if configured
    if (typeof emailjs !== 'undefined' && window.emailjsConfigured) {
      const result = await emailjs.send(
        window.emailjsConfig.serviceId,
        window.emailjsConfig.templateId,
        {
          from_name: data.name,
          from_email: data.email,
          subject: data.subject || 'Contact from Portfolio Website',
          message: data.message,
          to_email: 'karmakarsubhadip59@gmail.com'
        }
      );
      
      showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');
    } else {
      // Use mailto as primary method
      const subject = encodeURIComponent(data.subject || 'Contact from Portfolio Website');
      const body = encodeURIComponent(`Hi Subhadip,

I'm reaching out from your portfolio website.

Name: ${data.name}
Email: ${data.email}
Subject: ${data.subject || 'General Inquiry'}

Message:
${data.message}

---
Best regards,
${data.name}
${data.email}`);
      
      const mailtoLink = `mailto:karmakarsubhadip59@gmail.com?subject=${subject}&body=${body}`;
      
      // Small delay to show the loading state
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      window.location.href = mailtoLink;
      
      showNotification('Opening your email client to send the message...', 'success');
    }
    
    // Reset form
    elements.contactForm.reset();
    const formGroups = elements.contactForm.querySelectorAll('.form__group');
    formGroups.forEach(group => group.classList.remove('focused'));
    
  } catch (error) {
    console.error('Contact form error:', error);
    showNotification('There was an issue. Please try again or contact me directly at karmakarsubhadip59@gmail.com', 'error');
  } finally {
    // Reset button
    submitBtn.innerHTML = originalText;
    submitBtn.disabled = false;
  }
};

// ===== NOTIFICATIONS =====
const showNotification = (message, type = 'info') => {
  const notification = document.createElement('div');
  notification.className = `notification notification--${type}`;
  notification.innerHTML = `
    <div class="notification__content">
      <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
      <span>${message}</span>
    </div>
    <button class="notification__close">
      <i class="fas fa-times"></i>
    </button>
  `;
  
  // Add notification styles if not already added
  if (!document.querySelector('#notification-styles')) {
    const styles = document.createElement('style');
    styles.id = 'notification-styles';
    styles.textContent = `
      .notification {
        position: fixed;
        top: 100px;
        right: 20px;
        background: var(--color-secondary);
        color: var(--color-white);
        padding: 1rem 1.5rem;
        border-radius: var(--border-radius-md);
        border-left: 4px solid var(--color-accent);
        box-shadow: var(--shadow-lg);
        z-index: var(--z-modal);
        display: flex;
        align-items: center;
        gap: 1rem;
        min-width: 300px;
        transform: translateX(100%);
        transition: transform var(--transition-normal);
      }
      
      .notification.show {
        transform: translateX(0);
      }
      
      .notification--success {
        border-left-color: var(--color-success);
      }
      
      .notification--error {
        border-left-color: var(--color-error);
      }
      
      .notification__content {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        flex: 1;
      }
      
      .notification__close {
        background: none;
        border: none;
        color: var(--color-gray);
        cursor: pointer;
        padding: 0.25rem;
        border-radius: var(--border-radius-sm);
        transition: color var(--transition-fast);
      }
      
      .notification__close:hover {
        color: var(--color-white);
      }
    `;
    document.head.appendChild(styles);
  }
  
  document.body.appendChild(notification);
  
  // Show notification
  setTimeout(() => notification.classList.add('show'), 100);
  
  // Auto remove after 5 seconds
  const autoRemove = setTimeout(() => removeNotification(notification), 5000);
  
  // Manual close
  notification.querySelector('.notification__close').addEventListener('click', () => {
    clearTimeout(autoRemove);
    removeNotification(notification);
  });
};

const removeNotification = (notification) => {
  notification.classList.remove('show');
  setTimeout(() => {
    if (notification.parentNode) {
      notification.parentNode.removeChild(notification);
    }
  }, 300);
};

// ===== PERFORMANCE OPTIMIZATIONS =====
const initPerformanceOptimizations = () => {
  // Lazy load images
  const images = document.querySelectorAll('img[loading="lazy"]');
  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src || img.src;
          img.classList.remove('lazy');
          imageObserver.unobserve(img);
        }
      });
    });
    
    images.forEach(img => {
      img.classList.add('lazy');
      imageObserver.observe(img);
    });
  }
  
  // Preload critical resources
  const preloadLinks = [
    { href: 'css/style.css', as: 'style' },
    { href: 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap', as: 'style' }
  ];
  
  preloadLinks.forEach(link => {
    const linkEl = document.createElement('link');
    linkEl.rel = 'preload';
    linkEl.href = link.href;
    linkEl.as = link.as;
    document.head.appendChild(linkEl);
  });
};

// ===== ACCESSIBILITY =====
const initAccessibility = () => {
  // Skip to main content link
  const skipLink = document.createElement('a');
  skipLink.href = '#main';
  skipLink.textContent = 'Skip to main content';
  skipLink.className = 'skip-link';
  skipLink.style.cssText = `
    position: absolute;
    top: -40px;
    left: 6px;
    background: var(--color-accent);
    color: white;
    padding: 8px;
    text-decoration: none;
    border-radius: 4px;
    z-index: 1000;
    transition: top 0.3s;
  `;
  
  skipLink.addEventListener('focus', () => {
    skipLink.style.top = '6px';
  });
  
  skipLink.addEventListener('blur', () => {
    skipLink.style.top = '-40px';
  });
  
  document.body.insertBefore(skipLink, document.body.firstChild);
  
  // Keyboard navigation for mobile menu
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && elements.navMenu?.classList.contains('active')) {
      closeMobileMenu();
      elements.navToggle?.focus();
    }
  });
  
  // Focus management for modal-like elements
  const focusableElements = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
  
  // Trap focus in mobile menu when open
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab' && elements.navMenu?.classList.contains('active')) {
      const focusableContent = elements.navMenu.querySelectorAll(focusableElements);
      const firstFocusable = focusableContent[0];
      const lastFocusable = focusableContent[focusableContent.length - 1];
      
      if (e.shiftKey) {
        if (document.activeElement === firstFocusable) {
          lastFocusable.focus();
          e.preventDefault();
        }
      } else {
        if (document.activeElement === lastFocusable) {
          firstFocusable.focus();
          e.preventDefault();
        }
      }
    }
  });
};

// ===== ANIMATIONS =====
const initAnimations = () => {
  // Add CSS for animations
  const animationStyles = document.createElement('style');
  animationStyles.textContent = `
    .hero__text,
    .hero__image,
    .about__text,
    .about__image,
    .skills__group,
    .project__card,
    .course__item,
    .certification__item,
    .contact__item,
    .hero__stat {
      opacity: 0;
      transform: translateY(30px);
      transition: all 0.6s ease-out;
    }
    
    .hero__image {
      transform: translateX(30px);
    }
    
    .animate {
      opacity: 1 !important;
      transform: translate(0, 0) !important;
    }
    
    .skill__item {
      opacity: 0;
      transform: translateY(20px);
      transition: all 0.3s ease-out;
    }
    
    .lazy {
      opacity: 0;
      transition: opacity 0.3s;
    }
    
    .lazy:not(.lazy) {
      opacity: 1;
    }
  `;
  document.head.appendChild(animationStyles);
};

// ===== ERROR HANDLING =====
const initErrorHandling = () => {
  window.addEventListener('error', (e) => {
    console.error('JavaScript Error:', e.error);
    // You could send this to an error reporting service
  });
  
  window.addEventListener('unhandledrejection', (e) => {
    console.error('Unhandled Promise Rejection:', e.reason);
    // You could send this to an error reporting service
  });
};

// ===== INITIALIZATION =====
const init = () => {
  // Initialize core features
  initTheme();
  initNavigation();
  initScrollEffects();
  initContactForm();
  initPerformanceOptimizations();
  initAccessibility();
  initErrorHandling();
  
  // Initialize visual features after loading
  initLoading();
  
  // Initialize interactive features
  if (elements.themeToggle) {
    elements.themeToggle.addEventListener('click', toggleTheme);
  }
  
  // Initialize advanced features when page is fully loaded
  window.addEventListener('load', () => {
    initCursor();
    initParticles();
    initIntersectionObserver();
  });
  
  // Handle page visibility changes
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      // Pause animations when page is not visible
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    } else {
      // Resume animations when page becomes visible
      if (elements.particlesContainer && !isLoading) {
        initParticles();
      }
    }
  });
  
  // Handle resize events
  window.addEventListener('resize', debounce(() => {
    // Close mobile menu on resize
    if (window.innerWidth > 768) {
      closeMobileMenu();
    }
  }, 250));
};

// ===== START APPLICATION =====
// Wait for DOM to be ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

// ===== EXPORT FOR TESTING =====
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    init,
    toggleTheme,
    showNotification,
    debounce,
    throttle,
    lerp
  };
}