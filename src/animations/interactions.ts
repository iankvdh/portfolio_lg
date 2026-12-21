export function setupInteractions() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const hero = document.querySelector<HTMLElement>('[data-mosaic]');
  const toggle = document.querySelector<HTMLButtonElement>(
    '[data-motion-toggle]',
  );
  let userPaused = false;
  let heroVisible = true;

  function updateMotion() {
    hero?.classList.toggle(
      'mosaic-paused',
      userPaused || reducedMotion.matches || !heroVisible || document.hidden,
    );
    if (!toggle) return;
    toggle.disabled = reducedMotion.matches;
    toggle.setAttribute('aria-pressed', String(userPaused));
    const label = toggle.querySelector('[data-motion-label]');
    if (label) {
      label.textContent = reducedMotion.matches
        ? 'movimiento reducido'
        : userPaused
          ? 'reanudar movimiento'
          : 'pausar movimiento';
    }
    const symbol = toggle.querySelector('.pause-symbol');
    if (symbol) symbol.textContent = userPaused ? '▷' : 'Ⅱ';
  }

  function toggleMotion() {
    userPaused = !userPaused;
    updateMotion();
  }

  const heroObserver = new IntersectionObserver(([entry]) => {
    heroVisible = entry.isIntersecting;
    updateMotion();
  });
  if (hero) heroObserver.observe(hero);
  toggle?.addEventListener('click', toggleMotion);
  reducedMotion.addEventListener('change', updateMotion);
  document.addEventListener('visibilitychange', updateMotion);
  updateMotion();

  const revealObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.remove('reveal-pending');
          revealObserver.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.08 },
  );
  if (!reducedMotion.matches) {
    document.querySelectorAll<HTMLElement>('.reveal').forEach((element) => {
      // El contenido de la primera pantalla se conserva visible desde el inicio.
      if (element.getBoundingClientRect().top > window.innerHeight) {
        element.classList.add('reveal-pending');
        revealObserver.observe(element);
      }
    });
  }

  document.addEventListener(
    'astro:before-swap',
    () => {
      heroObserver.disconnect();
      revealObserver.disconnect();
      toggle?.removeEventListener('click', toggleMotion);
      reducedMotion.removeEventListener('change', updateMotion);
      document.removeEventListener('visibilitychange', updateMotion);
    },
    { once: true },
  );
}
