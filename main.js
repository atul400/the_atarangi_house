document.addEventListener('DOMContentLoaded', () => {
  // Mobile Menu Toggle
  const hamburger = document.querySelector('.hamburger');
  const closeMenu = document.querySelector('.close-menu');
  const mobileMenu = document.querySelector('.mobile-menu');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-links a');

  const toggleMenu = () => {
    mobileMenu.classList.toggle('active');
    document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : 'auto';
  };

  hamburger.addEventListener('click', toggleMenu);
  closeMenu.addEventListener('click', toggleMenu);
  
  mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('active');
      document.body.style.overflow = 'auto';
    });
  });

  // Sticky Navbar
  const navbar = document.getElementById('navbar');
  
  const handleScroll = () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll);
  // Trigger once on load in case the user reloads halfway down the page
  handleScroll(); 

  // Menu Category Toggle Logic (Simple demonstration)
  const catBtns = document.querySelectorAll('.cat-btn');
  const menuItems = document.querySelectorAll('.menu-item');

  catBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active class from all buttons
      catBtns.forEach(b => b.classList.remove('active'));
      // Add active class to clicked button
      btn.classList.add('active');
      
      const target = btn.getAttribute('data-target');
      
      // Simple logic to show/hide items (Can be refined based on actual HTML classes)
      menuItems.forEach(item => {
        // Here we just simulate filtering. In reality, we'd add categories as classes to .menu-item
        if (target === 'starters' && item.classList.contains('menu-category-starters')) {
           item.style.display = 'flex';
        } else if (target === 'beverages' && item.classList.contains('menu-category-beverages')) {
           item.style.display = 'flex';
        } else if (target === 'mains' && !item.classList.contains('menu-category-starters') && !item.classList.contains('menu-category-beverages')) {
           item.style.display = 'flex';
        } else {
           item.style.display = 'none';
        }
      });
    });
  });

  // Init menu to show starters by default
  const defaultTarget = 'starters';
  menuItems.forEach(item => {
     if (item.classList.contains('menu-category-starters')) {
        item.style.display = 'flex';
     } else {
        item.style.display = 'none';
     }
  });


  // Scroll Reveal Animations using Intersection Observer
  const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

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
        observer.unobserve(entry.target);
      }
    });
  }, revealOptions);

  revealElements.forEach(el => {
    revealOnScroll.observe(el);
  });
});
