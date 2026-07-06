// ============================================
// LOADING SCREEN
// ============================================
(function loaderSequence() {
  const loader = document.getElementById('loader');
  const linesEl = document.getElementById('loaderLines');
  const bar = document.getElementById('loaderBar');

  const bootLines = [
    'booting tanish.dev...',
    'loading assets... done',
    'compiling portfolio... done',
    'ready.'
  ];

  document.body.style.overflow = 'hidden';

  let i = 0;
  function printLine() {
    if (i >= bootLines.length) return;
    const div = document.createElement('div');
    const isLast = i === bootLines.length - 1;
    div.innerHTML = `<span class="prompt-char">$</span><span class="${isLast ? 'ok' : ''}">${bootLines[i]}</span>`;
    linesEl.appendChild(div);
    i++;
    if (i < bootLines.length) setTimeout(printLine, 380);
  }
  printLine();

  let progress = 0;
  const barInterval = setInterval(() => {
    progress += Math.random() * 18 + 8;
    if (progress >= 100) {
      progress = 100;
      clearInterval(barInterval);
    }
    bar.style.width = progress + '%';
  }, 220);

  const MIN_DISPLAY_TIME = 2000;
  const start = Date.now();

  function finish() {
    const elapsed = Date.now() - start;
    const wait = Math.max(MIN_DISPLAY_TIME - elapsed, 0);
    setTimeout(() => {
      loader.classList.add('loader-hidden');
      document.body.style.overflow = '';
    }, wait);
  }

  if (document.readyState === 'complete') {
    finish();
  } else {
    window.addEventListener('load', finish);
  }
  // Safety net in case load event never fires cleanly
  setTimeout(finish, 4500);
})();

// ============================================
// TYPEWRITER — rotating roles
// ============================================
(function typewriter() {
  const el = document.getElementById('typedRole');
  if (!el) return;

  const roles = [
    'Web Developer',
    'Python Learner',
    'UI Designer',
    'Student & Builder'
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function tick() {
    const current = roles[roleIndex];

    if (!deleting) {
      charIndex++;
      el.textContent = current.slice(0, charIndex);
      if (charIndex === current.length) {
        deleting = true;
        setTimeout(tick, 1400);
        return;
      }
    } else {
      charIndex--;
      el.textContent = current.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
      }
    }

    setTimeout(tick, deleting ? 40 : 80);
  }

  tick();
})();

// ============================================
// MOBILE NAV TOGGLE
// ============================================
(function mobileNav() {
  const toggle = document.getElementById('menuToggle');
  const tabbar = document.getElementById('tabbar');
  if (!toggle || !tabbar) return;

  toggle.addEventListener('click', () => {
    const isOpen = tabbar.classList.toggle('open');
    toggle.classList.toggle('open', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  tabbar.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => {
      tabbar.classList.remove('open');
      toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
})();

// ============================================
// SCROLL SPY — highlight active tab
// ============================================
(function scrollSpy() {
  const sections = document.querySelectorAll('main section[id]');
  const tabs = document.querySelectorAll('.tab');
  if (!sections.length || !tabs.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        tabs.forEach(tab => {
          tab.classList.toggle('active', tab.dataset.target === entry.target.id);
        });
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(section => observer.observe(section));
})();

// ============================================
// SCROLL REVEAL
// ============================================
(function scrollReveal() {
  const targets = document.querySelectorAll(
    '.about-text, .about-stats, .skill-group, .project-card, .contact-card'
  );
  targets.forEach(t => t.classList.add('reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  targets.forEach(t => observer.observe(t));
})();

// ============================================
// FOOTER YEAR
// ============================================
document.getElementById('year').textContent = new Date().getFullYear();
