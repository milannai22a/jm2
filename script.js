(function () {
  const track = document.getElementById('track');
  const navBtns = document.querySelectorAll('[data-nav]');
  const signalDot = document.getElementById('signalDot');
  const signalNodes = document.querySelectorAll('.signal-node');
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');

  const TOTAL_SLIDES = 6;
  let current = 0;

  function goTo(index) {
    index = Math.max(0, Math.min(TOTAL_SLIDES - 1, index));
    current = index;

    track.style.transform = `translateX(-${index * 100}vw)`;

    navBtns.forEach((btn) => {
      const btnIndex = Number(btn.dataset.nav);
      btn.classList.toggle('active', btnIndex === index);
    });

    const trackWidth = signalDot.parentElement.getBoundingClientRect().width - 64;
    const step = trackWidth / (TOTAL_SLIDES - 1);
    signalDot.style.left = `${32 + step * index}px`;

    signalNodes.forEach((node) => {
      const nodeIndex = Number(node.dataset.node);
      node.classList.toggle('reached', nodeIndex <= index);
    });

    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');

    history.replaceState(null, '', '#' + ['home', 'process', 'team', 'arsenal', 'work', 'contact'][index]);
  }

  navBtns.forEach((btn) => {
    btn.addEventListener('click', () => goTo(Number(btn.dataset.nav)));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') goTo(current + 1);
    if (e.key === 'ArrowLeft') goTo(current - 1);
  });

  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  // Basic swipe support for touch devices
  let touchStartX = null;
  track.addEventListener('touchstart', (e) => { touchStartX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', (e) => {
    if (touchStartX === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 60) {
      if (dx < 0) goTo(current + 1);
      else goTo(current - 1);
    }
    touchStartX = null;
  }, { passive: true });

  document.getElementById('year').textContent = new Date().getFullYear();

  // Resolve initial slide from hash, if present
  const hashMap = { home: 0, process: 1, team: 2, arsenal: 3, work: 4, contact: 5 };
  const initial = hashMap[window.location.hash.replace('#', '')] ?? 0;
  goTo(initial);

  window.addEventListener('resize', () => goTo(current));
})();
