// ===== Mobile nav toggle =====
const navToggle = document.getElementById('navToggle');
const mobileNav = document.getElementById('mobileNav');

navToggle.addEventListener('click', () => {
  const isOpen = mobileNav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

mobileNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileNav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// ===== Boot console typing effect =====
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const consoleLines = document.querySelectorAll('#bootConsole .console-line');

function revealHero() {
  document.body.classList.add('is-visible');
}

if (prefersReducedMotion) {
  // Skip the animation entirely; show final text immediately.
  consoleLines.forEach(line => { line.textContent = line.dataset.text; });
  revealHero();
} else {
  let lineIndex = 0;

  function typeLine(line, callback) {
    const text = line.dataset.text;
    let charIndex = 0;
    const speed = 18;

    function step() {
      line.textContent = text.slice(0, charIndex);
      charIndex++;
      if (charIndex <= text.length) {
        setTimeout(step, speed);
      } else {
        setTimeout(callback, 140);
      }
    }
    step();
  }

  function typeNextLine() {
    if (lineIndex >= consoleLines.length) {
      revealHero();
      return;
    }
    typeLine(consoleLines[lineIndex], () => {
      lineIndex++;
      typeNextLine();
    });
  }

  // Small initial delay so the page doesn't feel like it's mid-action on load.
  setTimeout(typeNextLine, 200);
}
