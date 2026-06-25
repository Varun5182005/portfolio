document.addEventListener('DOMContentLoaded', () => {

  // --- MOBILE NAV TOGGLE ---
  const mobileNavToggle = document.getElementById('mobileNavToggle');
  const navMenu = document.getElementById('navMenu');

  if (mobileNavToggle && navMenu) {
    mobileNavToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      
      // Toggle menu icons between hamburger and close (X)
      const isOpen = navMenu.classList.contains('open');
      mobileNavToggle.innerHTML = isOpen 
        ? `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="menu-icon"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`
        : `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="menu-icon"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>`;
    });

    // Close menu when clicking navigation links (mobile UX)
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (navMenu.classList.contains('open')) {
          navMenu.classList.remove('open');
          mobileNavToggle.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="menu-icon"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>`;
        }
      });
    });
  }

  // --- HEADER SCROLL EFFECT ---
  const header = document.getElementById('header');
  const scrollThreshold = 50;

  window.addEventListener('scroll', () => {
    if (window.scrollY > scrollThreshold) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // --- BACK TO TOP BUTTON ---
  const backToTopBtn = document.getElementById('backToTop');
  const topThreshold = 300;

  window.addEventListener('scroll', () => {
    if (window.scrollY > topThreshold) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  });

  // --- SCROLL ANIMATIONS & INTERSECTION OBSERVERS ---
  const revealElements = document.querySelectorAll('.reveal-on-scroll');

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        
        // If it's a skill category card, trigger skill bar load
        if (entry.target.classList.contains('skills-category')) {
          animateSkillBars(entry.target);
        }
        
        // Once animated, stop observing (one-way animation for performance)
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15, // Trigger when 15% of the element is visible
    rootMargin: '0px 0px -50px 0px' // Adjust scroll trigger point
  });

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });

  // Function to fill progress bars in skill lists
  function animateSkillBars(categoryCard) {
    const fills = categoryCard.querySelectorAll('.skill-bar-fill');
    fills.forEach(fill => {
      const percentage = fill.getAttribute('data-percent');
      fill.style.width = percentage;
    });
  }

  // --- ACTIVE NAVBAR HIGHLIGHTING ON SCROLL ---
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');

  const activeObserverOptions = {
    threshold: 0.5, // 50% of the section must be in view
    rootMargin: '-80px 0px -20% 0px' // Offset header height
  };

  const activeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }, activeObserverOptions);

  sections.forEach(section => {
    activeObserver.observe(section);
  });

  // --- CONTACT FORM HANDLER ---
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn.innerText;
      
      // Visual feedback loading state
      submitBtn.innerText = 'Sending...';
      submitBtn.disabled = true;
      formStatus.className = 'form-status';
      formStatus.innerText = '';

      // Mock network request
      setTimeout(() => {
        const name = document.getElementById('name').value;
        
        formStatus.innerText = `Thank you, ${name}! Your message has been sent successfully. I will get back to you shortly.`;
        formStatus.classList.add('success');
        
        // Reset form
        contactForm.reset();
        
        // Reset button
        submitBtn.innerText = originalBtnText;
        submitBtn.disabled = false;
        
        // Clear message toast after 6 seconds
        setTimeout(() => {
          formStatus.innerText = '';
          formStatus.classList.remove('success');
        }, 6000);

      }, 1500); // 1.5s simulated network delay
    });
  }

  // --- WATER RIPPLE EFFECT ON CURSOR MOVE ---
  const profileContainer = document.querySelector('.hero-image-container');
  if (profileContainer) {
    let lastRipple = 0;
    const throttleDelay = 80; // Milliseconds between ripples to prevent cluttering

    profileContainer.addEventListener('mousemove', (e) => {
      const now = Date.now();
      if (now - lastRipple < throttleDelay) return;
      lastRipple = now;

      const rect = profileContainer.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const ripple = document.createElement('span');
      ripple.className = 'water-ripple';
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;

      profileContainer.appendChild(ripple);

      // Remove the ripple element after the ripple-effect animation ends (800ms)
      setTimeout(() => {
        ripple.remove();
      }, 800);
    });
  }
});
