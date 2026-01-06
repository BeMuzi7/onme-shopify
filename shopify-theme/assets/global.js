// ONME Global JavaScript

// Scroll Reveal Animation
document.addEventListener('DOMContentLoaded', function() {
  const revealElements = document.querySelectorAll('.reveal');
  
  const revealOnScroll = () => {
    revealElements.forEach(element => {
      const elementTop = element.getBoundingClientRect().top;
      const windowHeight = window.innerHeight;
      
      if (elementTop < windowHeight - 100) {
        element.classList.add('revealed');
      }
    });
  };
  
  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll(); // Initial check
});

// Mobile Menu Toggle
class MobileMenu {
  constructor() {
    this.menuButton = document.querySelector('[data-menu-toggle]');
    this.menu = document.querySelector('[data-mobile-menu]');
    this.overlay = document.querySelector('[data-menu-overlay]');
    this.isOpen = false;
    
    if (this.menuButton) {
      this.init();
    }
  }
  
  init() {
    this.menuButton.addEventListener('click', () => this.toggle());
    
    if (this.overlay) {
      this.overlay.addEventListener('click', () => this.close());
    }
    
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.isOpen) {
        this.close();
      }
    });
  }
  
  toggle() {
    this.isOpen ? this.close() : this.open();
  }
  
  open() {
    this.isOpen = true;
    this.menu.classList.add('is-open');
    this.menuButton.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }
  
  close() {
    this.isOpen = false;
    this.menu.classList.remove('is-open');
    this.menuButton.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }
}

new MobileMenu();

// Smooth Scroll for Anchor Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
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

// Video Autoplay Handler
document.querySelectorAll('video[autoplay]').forEach(video => {
  video.play().catch(() => {
    // Autoplay was prevented, add click to play
    video.closest('.video-container')?.addEventListener('click', () => {
      video.play();
    });
  });
});
