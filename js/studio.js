if (window.gsap && window.ScrollTrigger && !matchMedia('(prefers-reduced-motion: reduce)').matches)
  gsap.to('#st-foto', { yPercent: -12, ease: 'none', scrollTrigger: { trigger: '.st-foto', start: 'top bottom', end: 'bottom top', scrub: true } });
