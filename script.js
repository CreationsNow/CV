const monogram = document.querySelector('.monogram');
const prefersReducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const isTouchDevice = matchMedia('(hover: none)').matches;

// NA-logo seuraa hiirtä
if (monogram && !prefersReducedMotion) {
  document.addEventListener('pointermove', (event) => {
    const x = (event.clientX / innerWidth - 0.5) * 40;
    const y = (event.clientY / innerHeight - 0.5) * 40;
    monogram.style.translate = `${x}px ${y}px`;
  });
}

// Avattavat kortit: hiiri päällä avaa, klikkaus lukitsee auki
function setupCards(cardSelector, triggerSelector) {
  const cards = document.querySelectorAll(cardSelector);

  function syncStates() {
    cards.forEach((card) => {
      const expanded = card.classList.contains('is-open') || card.classList.contains('is-active');
      card.querySelector(triggerSelector).setAttribute('aria-expanded', String(expanded));
    });
  }

  cards.forEach((card) => {
    card.addEventListener('mouseenter', () => {
      if (isTouchDevice) return;
      cards.forEach((other) => other.classList.remove('is-open'));
      card.classList.add('is-open');
      syncStates();
    });

    card.addEventListener('mouseleave', () => {
      if (isTouchDevice) return;
      card.classList.remove('is-open');
      syncStates();
    });

    card.querySelector(triggerSelector).addEventListener('click', () => {
      const wasActive = card.classList.contains('is-active');
      cards.forEach((other) => other.classList.remove('is-active'));
      if (!wasActive) card.classList.add('is-active');
      syncStates();
    });
  });
}

setupCards('.hover-box', '.hover-box-trigger');
setupCards('.suunnikas-card', '.suunnikas-trigger');