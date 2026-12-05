(() => {
  const root = document.documentElement;
  let ticking = false;

  function updateScene() {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const progress = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
    // Du bleu d'aube vers un violet chaud de coucher de soleil.
    const start = [24, 32, 67];
    const end = [42, 20, 57];
    const rgb = start.map((value, index) => Math.round(value + (end[index] - value) * progress));
    root.style.setProperty('--sky-r', rgb[0]);
    root.style.setProperty('--sky-g', rgb[1]);
    root.style.setProperty('--sky-b', rgb[2]);
    root.style.setProperty('--scroll', progress.toFixed(3));
    ticking = false;
  }

  function requestUpdate() {
    if (!ticking) {
      window.requestAnimationFrame(updateScene);
      ticking = true;
    }
  }

  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate, { passive: true });
  updateScene();
})();
