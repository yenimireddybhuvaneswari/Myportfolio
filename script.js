;(function(){
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Theme
  const root = document.documentElement;
  const saved = localStorage.getItem('theme');
  if (saved === 'light') {
    root.classList.add('light');
  }
  const toggle = document.querySelector('.theme-toggle');
  if (toggle) {
    toggle.addEventListener('click', () => {
      root.classList.toggle('light');
      localStorage.setItem('theme', root.classList.contains('light') ? 'light' : 'dark');
    });
  }

  // Reveal on scroll
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });

  const observeReveal = (el) => {
    if (el) observer.observe(el);
  };
  document.querySelectorAll('.reveal').forEach(observeReveal);

  // Projects with animated placeholders
  const projects = [
    {
      title: 'Media Club Social Campaigns',
      desc: 'Posters, reels, and banners. Result: +30% engagement.',
      icon: '📱',
      gradient: 'var(--gradient-1)'
    },
    {
      title: 'Predicting Diabetes — Data Visuals',
      desc: 'Infographics translating model outputs for stakeholders.',
      icon: '📊',
      gradient: 'var(--gradient-2)'
    },
    {
      title: 'Racial Bias in Healthcare AI — Research Visuals',
      desc: 'Clarity-first diagrams to communicate fairness strategies.',
      icon: '🔬',
      gradient: 'var(--gradient-3)'
    },
    {
      title: 'Smart Dental IoT — Pitch Deck',
      desc: 'Branded, concise investor-facing deck and iconography.',
      icon: '🦷',
      gradient: 'var(--gradient-4)'
    }
  ];
  
  const grid = document.getElementById('projects');
  if (grid) {
    projects.forEach((p, index) => {
      const card = document.createElement('article');
      card.className = 'work-card reveal';
      card.style.animationDelay = `${index * 0.1}s`;
      card.innerHTML = `
        <div class="media" style="background: ${p.gradient}; display: flex; align-items: center; justify-content: center;">
          <div style="font-size: 64px; opacity: 0.8; animation: pulse 2s ease-in-out infinite;">${p.icon}</div>
        </div>
        <div class="body">
          <h3>${p.title}</h3>
          <p>${p.desc}</p>
        </div>
      `;
      grid.appendChild(card);
      observeReveal(card);
    });
  }

  // Contact form UX enhancements (works with FormSubmit action)
  const contactForm = document.querySelector('form[name="contact"]');
  if (contactForm) {
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    contactForm.addEventListener('submit', () => {
      if (submitBtn) {
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
      }
    });
  }
  // Add CSS animations
  const style = document.createElement('style');
  style.textContent = `
    @keyframes pulse {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.1); }
    }
    
    .work-card {
      animation: slideInUp 0.6s ease-out forwards;
    }
    
    @keyframes slideInUp {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
  `;
  document.head.appendChild(style);
})();