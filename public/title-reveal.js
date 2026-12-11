(() => {
  'use strict';
  if (!('IntersectionObserver' in window)) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reduced.matches) return;

  const observer = new IntersectionObserver((entries) => {
    for (const {isIntersecting,target} of entries) {
      if (!isIntersecting) continue;
      observer.unobserve(target);
      if (!reduced.matches) target.classList.add('titleMaskRun');
    }
  }, {rootMargin:'0px 0px -8% 0px',threshold:0.12});

  document.querySelectorAll('[data-title-mask]').forEach((heading) => observer.observe(heading));
})();
