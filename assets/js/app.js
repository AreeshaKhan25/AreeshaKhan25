/* particles.js field — sparse, slow, violet. Purely decorative. */
(function () {
  var host = document.getElementById('particles-js');
  if (!host || typeof particlesJS === 'undefined') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var dense = window.innerWidth > 860;

  particlesJS('particles-js', {
    particles: {
      number: { value: dense ? 46 : 18, density: { enable: true, value_area: 900 } },
      color: { value: ['#8B5CF6', '#2EA043', '#C4B5FD'] },
      shape: { type: 'circle' },
      opacity: {
        value: 0.32, random: true,
        anim: { enable: true, speed: 0.5, opacity_min: 0.06, sync: false }
      },
      size: {
        value: 2.1, random: true,
        anim: { enable: true, speed: 1.4, size_min: 0.3, sync: false }
      },
      line_linked: {
        enable: true, distance: 138, color: '#8B5CF6', opacity: 0.12, width: 1
      },
      move: {
        enable: true, speed: 0.72, direction: 'none', random: true,
        straight: false, out_mode: 'out', bounce: false
      }
    },
    interactivity: {
      detect_on: 'canvas',
      events: {
        onhover: { enable: dense, mode: 'grab' },
        onclick: { enable: false },
        resize: true
      },
      modes: { grab: { distance: 150, line_linked: { opacity: 0.28 } } }
    },
    retina_detect: true
  });
})();
