/*

    Tooplate 2169 Hustle Bee

    https://www.tooplate.com/view/2169-hustle-bee

    Free HTML CSS Template

*/

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const nav = document.getElementById('nav');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const backToTop = document.getElementById('backToTop');
  const revealEls = document.querySelectorAll('.reveal, .reveal-scale');

  // ===== MOBILE NAV =====
  if (navToggle && navLinks) {
    function closeMobileNav() {
      navToggle.classList.remove('active');
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    }

    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.classList.toggle('active', isOpen);
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMobileNav);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navLinks.classList.contains('open')) {
        closeMobileNav();
        navToggle.focus();
      }
    });
  }

  // ===== SCROLL STATE (NAV & BACK TO TOP) =====
  function handleScroll() {
    const scrollY = window.scrollY;

    if (nav) {
      nav.classList.toggle('scrolled', scrollY > 40);
    }

    if (backToTop) {
      backToTop.classList.toggle('visible', scrollY > 360);
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // ===== BACK TO TOP =====
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth'
      });
    });
  }

  // ===== SCROLL REVEAL =====
  if (revealEls.length > 0 && 'IntersectionObserver' in window && !prefersReducedMotion) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });

    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }

  // ===== ANIMATED STAT COUNTERS ([data-count]) =====
  const counterEls = document.querySelectorAll('[data-count]');
  function animateCounter(el) {
    if (el.dataset.counted === 'true') return;
    el.dataset.counted = 'true';

    const target = Number(el.dataset.count) || 0;
    const prefix = el.dataset.prefix || '';
    const suffix = el.dataset.suffix || '';

    if (prefersReducedMotion || target === 0) {
      el.textContent = `${prefix}${target.toLocaleString()}${suffix}`;
      return;
    }

    const duration = 900;
    const start = performance.now();

    function step(now) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * eased);
      el.textContent = `${prefix}${current.toLocaleString()}${suffix}`;
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    }

    requestAnimationFrame(step);
  }

  if (counterEls.length > 0) {
    if ('IntersectionObserver' in window && !prefersReducedMotion) {
      const countObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.2 });

      counterEls.forEach((el) => countObserver.observe(el));
    } else {
      counterEls.forEach(animateCounter);
    }
  }

  // ===== ANIMATED HORIZONTAL & VERTICAL METER BARS =====
  const barEls = document.querySelectorAll('[data-bar], [data-bar-h]');
  function applyBar(el) {
    if (el.dataset.bar !== undefined) {
      el.style.width = `${el.dataset.bar}%`;
    }
    if (el.dataset.barH !== undefined) {
      el.style.height = `${el.dataset.barH}%`;
    }
  }

  if (barEls.length > 0) {
    if ('IntersectionObserver' in window && !prefersReducedMotion) {
      const barObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            applyBar(entry.target);
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.15 });

      barEls.forEach((el) => barObserver.observe(el));
    } else {
      barEls.forEach(applyBar);
    }
  }

  // ===== TOP 10 TRACKS TIMEFRAME SWITCHER (charts.html) =====
  const chartTabsEl = document.getElementById('chartTabs');
  const topTracksListEl = document.getElementById('topTracksList');

  if (chartTabsEl && topTracksListEl) {
    const TRACK_CHARTS = {
      '2026': [
        { title: 'Babylon', artist: 'Dirt Poor Robins', vibe: 'Theatrical Rock', plays: 114 },
        { title: 'The Emptiness Machine', artist: 'Linkin Park', vibe: 'Alternative Rock', plays: 104 },
        { title: 'Enchante', artist: 'Dirt Poor Robins', vibe: 'Art Rock', plays: 98 },
        { title: 'Welcome to Lady Hell', artist: 'Dirt Poor Robins', vibe: 'Dark Cabaret', plays: 83 },
        { title: 'Spiracle', artist: 'Flower Face', vibe: 'Dream Pop', plays: 81 },
        { title: 'Primadonna', artist: 'Marina', vibe: 'Electropop', plays: 74 },
        { title: 'Bang!', artist: 'AJR', vibe: 'Indie Pop', plays: 69 },
        { title: 'We Could Be the Same', artist: 'maNga', vibe: 'Alt Rock', plays: 64 },
        { title: '2004', artist: 'Anthony Amorim', vibe: 'Pop Rock', plays: 59 },
        { title: 'Bubblegum Bitch', artist: 'Marina', vibe: 'Pop Rock', plays: 54 }
      ],
      '6m': [
        { title: 'Babylon', artist: 'Dirt Poor Robins', vibe: 'Theatrical Rock', plays: 68 },
        { title: 'The Emptiness Machine', artist: 'Linkin Park', vibe: 'Alternative Rock', plays: 64 },
        { title: 'Enchante', artist: 'Dirt Poor Robins', vibe: 'Art Rock', plays: 57 },
        { title: 'Spiracle', artist: 'Flower Face', vibe: 'Dream Pop', plays: 49 },
        { title: 'Welcome to Lady Hell', artist: 'Dirt Poor Robins', vibe: 'Dark Cabaret', plays: 45 },
        { title: 'We Could Be the Same', artist: 'maNga', vibe: 'Alt Rock', plays: 41 },
        { title: 'Primadonna', artist: 'Marina', vibe: 'Electropop', plays: 38 },
        { title: 'Way Less Sad', artist: 'AJR', vibe: 'Indie Pop', plays: 35 },
        { title: '2004', artist: 'Anthony Amorim', vibe: 'Pop Rock', plays: 31 },
        { title: 'Oh No!', artist: 'Marina', vibe: 'Electropop', plays: 28 }
      ],
      'all': [
        { title: 'Babylon', artist: 'Dirt Poor Robins', vibe: 'Theatrical Rock', plays: 246 },
        { title: 'Welcome to Lady Hell', artist: 'Dirt Poor Robins', vibe: 'Dark Cabaret', plays: 218 },
        { title: 'The Emptiness Machine', artist: 'Linkin Park', vibe: 'Alternative Rock', plays: 192 },
        { title: 'Primadonna', artist: 'Marina', vibe: 'Electropop', plays: 185 },
        { title: 'Enchante', artist: 'Dirt Poor Robins', vibe: 'Art Rock', plays: 174 },
        { title: 'We Could Be the Same', artist: 'maNga', vibe: 'Alt Rock', plays: 162 },
        { title: 'Spiracle', artist: 'Flower Face', vibe: 'Dream Pop', plays: 149 },
        { title: 'Bang!', artist: 'AJR', vibe: 'Indie Pop', plays: 138 },
        { title: '2004', artist: 'Anthony Amorim', vibe: 'Pop Rock', plays: 124 },
        { title: 'Teen Idle', artist: 'Marina', vibe: 'Pop Rock', plays: 116 }
      ]
    };

    function renderTrackChart(rangeKey) {
      const tracks = TRACK_CHARTS[rangeKey] || TRACK_CHARTS['2026'];
      const maxPlays = tracks[0] ? tracks[0].plays : 1;
      topTracksListEl.replaceChildren();

      tracks.forEach((track, idx) => {
        const row = document.createElement('div');
        row.className = 'track-row';

        const rankEl = document.createElement('span');
        rankEl.className = 'track-rank';
        rankEl.textContent = idx < 9 ? `0${idx + 1}` : `${idx + 1}`;

        const infoEl = document.createElement('div');
        infoEl.className = 'track-info';
        const titleEl = document.createElement('div');
        titleEl.className = 'track-title';
        titleEl.textContent = track.title;
        const artistEl = document.createElement('div');
        artistEl.className = 'track-artist';
        artistEl.textContent = track.artist;
        infoEl.append(titleEl, artistEl);

        const vibeEl = document.createElement('span');
        vibeEl.className = 'track-vibe';
        vibeEl.textContent = track.vibe;

        const barTrack = document.createElement('div');
        barTrack.className = 'track-bar-track';
        const barFill = document.createElement('div');
        barFill.className = 'track-bar-fill';
        barFill.style.width = `${Math.round((track.plays / maxPlays) * 100)}%`;
        barTrack.appendChild(barFill);

        const playsEl = document.createElement('span');
        playsEl.className = 'track-plays';
        playsEl.textContent = `${track.plays} plays`;

        row.append(rankEl, infoEl, vibeEl, barTrack, playsEl);
        topTracksListEl.appendChild(row);
      });
    }

    chartTabsEl.addEventListener('click', (e) => {
      const btn = e.target.closest('.chart-tab');
      if (!btn) return;
      chartTabsEl.querySelectorAll('.chart-tab').forEach((tab) => {
        const isSelected = tab === btn;
        tab.classList.toggle('active', isSelected);
        tab.setAttribute('aria-pressed', String(isSelected));
      });
      renderTrackChart(btn.dataset.range);
    });

    renderTrackChart('2026');
  }
})();
