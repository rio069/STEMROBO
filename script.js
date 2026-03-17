// ======================================================================
// 🚀 JAVASCRIPT (Code that makes the website interactive)
// ======================================================================
// This file controls the "behavior" of the website. 
// Just like HTML is the skeleton and CSS is the clothing, JavaScript is the brain.
// It detects when you scroll down the page and triggers animations.
// ======================================================================

// -------------------------------------------------------------------
// 1. HIGHLIGHTING THE ACTIVE MENU ITEM
// -------------------------------------------------------------------
// When you scroll down the page, this part of the code checks which section 
// you are looking at (like Grade 1, Grade 2) and highlights the correct button 
// in the top menu bar automatically.
  const navLinks = document.querySelectorAll('.grade-nav a');
  const sections = document.querySelectorAll('[id]');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.style.color = '';
          link.style.borderBottomColor = '';
        });
        const active = document.querySelector(`.grade-nav a[href="#${entry.target.id}"]`);
        if (active) {
          active.style.color = '#00e5ff';
          active.style.borderBottomColor = '#00e5ff';
        }
      }
    });
  }, { threshold: 0.3 });

  sections.forEach(s => observer.observe(s));

  // -------------------------------------------------------------------
// 2. SCROLL ANIMATIONS (Fading in cards)
// -------------------------------------------------------------------
// This code hides the informational cards when the page loads. 
// As you scroll down and a card appears on your screen, this code 
// makes it smoothly fade in and slide up into place!
  const cards = document.querySelectorAll('.module-card, .tip-card, .overview-cell');
  const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  cards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(16px)';
    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    cardObserver.observe(card);
  });
