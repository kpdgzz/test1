export function initNavigation() {
  const header = document.querySelector('[data-header]');
  if (!header) return;

  let lastY = window.scrollY;

  window.addEventListener(
    'scroll',
    () => {
      const currentY = window.scrollY;
      const isGoingDown = currentY > lastY && currentY > 80;
      header.classList.toggle('is-hidden', isGoingDown);
      lastY = currentY;
    },
    { passive: true }
  );
}
