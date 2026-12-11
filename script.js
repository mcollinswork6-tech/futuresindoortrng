(() => {
  const navbar = document.getElementById('navbar');
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const tabButtons = document.querySelectorAll('.tab-btn');
  const panels = {
    rentals: document.getElementById('panel-rentals'),
    memberships: document.getElementById('panel-memberships'),
  };
  const copyAddressBtn = document.getElementById('copyAddressBtn');
  const toast = document.getElementById('toast');
  const yearEl = document.getElementById('year');

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Sticky navbar shadow on scroll
  const handleScroll = () => {
    if (window.scrollY > 12) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // Mobile menu toggle
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Pricing / Memberships segmented tab switch
  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      tabButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });

      Object.entries(panels).forEach(([key, panel]) => {
        if (!panel) return;
        const show = key === target;
        panel.hidden = !show;
        panel.classList.toggle('active', show);
      });
    });
  });

  // Live Woodland, CA (America/Los_Angeles) open status indicator
  const updateFacilityStatus = () => {
    const statusDot = document.getElementById('statusDot');
    const statusText = document.getElementById('statusText');
    if (!statusDot || !statusText) return;

    try {
      const nowPT = new Date(
        new Date().toLocaleString('en-US', { timeZone: 'America/Los_Angeles' })
      );
      const hour = nowPT.getHours();
      if (hour >= 8 && hour < 22) {
        statusDot.classList.remove('closed');
        statusText.textContent = 'OPEN NOW · UNTIL 10:00 PM · WOODLAND, CA';
      } else if (hour === 7) {
        statusDot.classList.remove('closed');
        statusText.textContent = 'PREMIER MEMBER HOURS · PUBLIC AT 8:00 AM';
      } else {
        statusDot.classList.add('closed');
        statusText.textContent = 'OPENS AT 8:00 AM (7:00 AM PREMIER) · WOODLAND, CA';
      }
    } catch {
      // Keep default static text if timezone API is unavailable
    }
  };
  updateFacilityStatus();

  // Copy facility address with toast notification
  let toastTimer;
  const showToast = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
  };

  if (copyAddressBtn) {
    copyAddressBtn.addEventListener('click', async () => {
      const address = '202 Kentucky Ave, Woodland, CA 95695';
      try {
        await navigator.clipboard.writeText(address);
        showToast('Address copied to clipboard');
      } catch {
        showToast(address);
      }
    });
  }

  // Smooth scroll reveal using IntersectionObserver
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }
})();
