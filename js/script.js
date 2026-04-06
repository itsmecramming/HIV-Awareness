/**
 * Main JavaScript for Healing Beyond Stigma Website
 * Handles navigation, mobile menu, animations, and interactive components.
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initScrollAnimations();
  initTabs();
  initAccordions();
});

/**
 * Navigation Bar Logic
 * - Scroll effect
 * - Mobile hamburger menu toggle
 */
function initNavigation() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobile-nav');

  // Navbar scroll effect
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Mobile menu toggle
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      mobileNav.classList.toggle('open');
      
      // Update ARIA
      const isExpanded = hamburger.classList.contains('active');
      hamburger.setAttribute('aria-expanded', isExpanded);
      
      // Prevent body scroll when menu is open
      document.body.style.overflow = isExpanded ? 'hidden' : '';
    });
  }

  // Close mobile menu when clicking a link
  const mobileLinks = mobileNav?.querySelectorAll('a');
  mobileLinks?.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      mobileNav.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });
}

/**
 * Intersection Observer for scroll reveal animations
 */
function initScrollAnimations() {
  const reveals = document.querySelectorAll('.reveal');

  if (!reveals.length) return;

  const revealOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
  };

  const revealOnScroll = new IntersectionObserver(function(entries, observer) {
    entries.forEach(entry => {
      if (!entry.isIntersecting) {
        return;
      } else {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // Stop observing once revealed
      }
    });
  }, revealOptions);

  reveals.forEach(reveal => {
    revealOnScroll.observe(reveal);
  });
}

/**
 * Tab Navigation Logic for Content page
 */
function initTabs() {
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');

  if (!tabBtns.length || !tabContents.length) return;

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active states
      tabBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      tabContents.forEach(c => c.classList.remove('active'));

      // Add active state to clicked tab
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      
      const targetId = btn.getAttribute('data-target');
      const targetContent = document.getElementById(targetId);
      
      if (targetContent) {
        targetContent.classList.add('active');
      }
    });
  });
}

/**
 * Accordion Logic for Prevention Section
 */
function initAccordions() {
  const accordionHeaders = document.querySelectorAll('.accordion-header');

  if (!accordionHeaders.length) return;

  accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
      // Toggle current
      header.classList.toggle('active');
      const body = header.nextElementSibling;
      
      if (body) {
        body.classList.toggle('open');
      }

      // Close others (optional - currently allowing multiple open)
      // If we want only one open at a time, uncomment below:
      /*
      accordionHeaders.forEach(otherHeader => {
        if (otherHeader !== header) {
          otherHeader.classList.remove('active');
          if (otherHeader.nextElementSibling) {
            otherHeader.nextElementSibling.classList.remove('open');
          }
        }
      });
      */
    });
  });
}
