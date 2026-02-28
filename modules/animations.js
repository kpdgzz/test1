export function initScrollAnimations() {
  const targets = document.querySelectorAll('.animate-target, .feature-card');
  if (!targets.length) return;

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );

  targets.forEach(el => observer.observe(el));
}
