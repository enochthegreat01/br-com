(function() {
    function showToast(msg) {
      const toast = document.getElementById('globalToast');
      if (!toast) return;
      toast.textContent = msg;
      toast.classList.add('show');
      setTimeout(() => toast.classList.remove('show'), 3000);
    }

    // Mobile drawer elements
    const hamburger = document.getElementById('hamburgerBtn');
    const drawer = document.getElementById('sideDrawer');
    const overlay = document.getElementById('drawerOverlay');
    const closeDrawer = document.getElementById('closeDrawer');
    
    function openDrawer() {
      drawer.classList.add('active');
      overlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
    
    function closeDrawerFunc() {
      drawer.classList.remove('active');
      overlay.classList.remove('active');
      document.body.style.overflow = '';
    }
    
    if (hamburger) {
      hamburger.addEventListener('click', openDrawer);
    }
    if (closeDrawer) {
      closeDrawer.addEventListener('click', closeDrawerFunc);
    }
    if (overlay) {
      overlay.addEventListener('click', closeDrawerFunc);
    }
    
    // Close drawer when clicking on drawer links
    document.querySelectorAll('.drawer-links a, .drawer-badge').forEach(link => {
      link.addEventListener('click', () => {
        setTimeout(closeDrawerFunc, 150);
      });
    });

    // Buttons interactions
    const exploreBtn = document.getElementById('exploreAction');
    const rcBadge = document.getElementById('rcBadge');
    const drawerRcBadge = document.getElementById('drawerRcBadge');
    const logo = document.getElementById('brandLogo');
    const joinLink = document.getElementById('joinMovementLink');

    if (exploreBtn) {
      exploreBtn.addEventListener('click', () => {
        const pillarsSection = document.getElementById('pillars');
        if (pillarsSection) pillarsSection.scrollIntoView({ behavior: 'smooth' });
        showToast('🚀 Exploring interconnected pillars — innovation awaits.');
      });
    }

    if (joinLink) {
      joinLink.addEventListener('click', () => {
        showToast('🌟 Redirecting to join the Brynchites movement! Welcome aboard.');
      });
    }

    function handleRcClick() {
      showToast('BRYNCH | RC: 9551418 | CAC approved — future-driven infrastructure.');
    }
    
    if (rcBadge) rcBadge.addEventListener('click', handleRcClick);
    if (drawerRcBadge) drawerRcBadge.addEventListener('click', handleRcClick);

    if (logo) {
      logo.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        showToast('⚡ BRYNCH — engineering the future, one system at a time.');
      });
    }

    const partnerLink = document.getElementById('partnerLink');
    if (partnerLink) {
      partnerLink.addEventListener('click', () => {
        showToast('💜 Thank you for partnering with BRYNCH! Redirecting to partnership portal...');
      });
    }

    // Scroll reveal
    const revealElements = document.querySelectorAll('.reveal');
    function checkReveal() {
      revealElements.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 80) {
          el.classList.add('active');
        }
      });
    }
    window.addEventListener('scroll', checkReveal);
    checkReveal();

    // Smooth scroll for nav links (desktop + drawer)
    document.querySelectorAll('.nav-links a[href^="#"], .drawer-links a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetEl = document.getElementById(targetId);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  })();
