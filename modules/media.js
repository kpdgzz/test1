export function initMediaLoader() {
  const video = document.querySelector('.hero-section video');
  if (!video) return;

  const io = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          video.play().catch(() => {
            // Autoplay may be blocked by browser policy.
          });
        } else {
          video.pause();
        }
      });
    },
    { threshold: 0.2 }
  );

  io.observe(video);
}
