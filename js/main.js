/**
 * Global JavaScript for Tea Website
 */

document.addEventListener('DOMContentLoaded', () => {

  // --- Sticky Navigation Bar ---
  const navbar = document.querySelector('.navbar');
  
  if (navbar) {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
        navbar.classList.remove('transparent-light');
      } else {
        navbar.classList.remove('scrolled');
        // If it was meant to be light initially (like over a dark hero)
        if (navbar.getAttribute('data-transparent') === 'light') {
          navbar.classList.add('transparent-light');
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    // Initialize state on load
    handleScroll();
  }

  // --- Scroll Reveal Animation ---
  const revealElements = document.querySelectorAll('.reveal');
  
  const revealOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
  };

  const revealOnScroll = new IntersectionObserver(function(entries, observer) {
    entries.forEach(entry => {
      if (!entry.isIntersecting) {
        return;
      } else {
        entry.target.classList.add('active');
        observer.unobserve(entry.target); // Unobserve after revealing
      }
    });
  }, revealOptions);

    revealElements.forEach(el => {
      revealOnScroll.observe(el);
    });

    // --- Mobile Menu Toggle ---
    const menuToggle = document.createElement('button');
    menuToggle.className = 'mobile-menu-toggle';
    menuToggle.setAttribute('aria-label', 'Toggle Menu');
    menuToggle.innerHTML = `
      <span class="hamburger-line"></span>
      <span class="hamburger-line"></span>
      <span class="hamburger-line"></span>
    `;

    const navLinks = document.querySelector('.nav-links');
    const navBar = document.querySelector('.navbar');

    if (navBar && navLinks) {
      navBar.insertBefore(menuToggle, navLinks);
      
      menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
        
        // Disable body scroll when menu is open
        if (navLinks.classList.contains('active')) {
          document.body.style.overflow = 'hidden';
        } else {
          document.body.style.overflow = '';
        }
      });

      // Close menu when clicking a link
      navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
          menuToggle.classList.remove('active');
          navLinks.classList.remove('active');
          document.body.style.overflow = '';
        });
      });
    }

});
