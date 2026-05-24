  // ── MEDIA KIT STATS ──────────────────────────────────────────
  // Actualiza estos valores mensualmente con los datos reales de
  // YouTube Studio e Instagram Insights (o Beacons).
  const STATS = {
    yt: {
      subs:      { value: 0,    suffix: '',  label: '—' },   // ej: 4200
      views:     { value: 0,    suffix: '',  label: '—' },   // ej: 85000
      watchtime: { value: 0,    suffix: 'h', label: '—' },   // ej: 3200
      engage:    { value: 0,    suffix: '%', label: '—' },   // ej: 8.4
    },
    ig: {
      followers: { value: 0,    suffix: '',  label: '—' },
      reach:     { value: 0,    suffix: '',  label: '—' },
      engage:    { value: 0,    suffix: '%', label: '—' },
      colombia:  { value: 0,    suffix: '%', label: '—' },
    }
  };
  // Cuando tengas los números, reemplaza value:0 por el número real
  // y borra la línea label:'—' de esa métrica.
  // Ejemplo: subs: { value: 4200, suffix: '' }

  function formatNum(n) {
    if (n >= 1000000) return (n/1000000).toFixed(1) + 'M';
    if (n >= 1000)    return (n/1000).toFixed(1)    + 'K';
    return n.toString();
  }

  function animateCounter(el, target, suffix, duration = 1200) {
    const start = performance.now();
    const isDecimal = target % 1 !== 0;
    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = isDecimal
        ? (target * eased).toFixed(1)
        : Math.floor(target * eased);
      el.textContent = formatNum(isDecimal ? parseFloat(current) : current) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  function fillStats() {
    const map = [
      ['yt-subs',      STATS.yt.subs],
      ['yt-views',     STATS.yt.views],
      ['yt-watchtime', STATS.yt.watchtime],
      ['yt-engage',    STATS.yt.engage],
      ['ig-followers', STATS.ig.followers],
      ['ig-reach',     STATS.ig.reach],
      ['ig-engage',    STATS.ig.engage],
      ['ig-colombia',  STATS.ig.colombia],
    ];
    map.forEach(([id, cfg]) => {
      const el = document.getElementById(id);
      if (!el) return;
      if (cfg.label) { el.textContent = cfg.label; return; }
      animateCounter(el, cfg.value, cfg.suffix || '');
    });
  }

  // Trigger counter only when stats section enters view
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        fillStats();
        statsObserver.disconnect();
      }
    });
  }, { threshold: 0.3 });

  const kitSection = document.getElementById('mediakit');
  if (kitSection) statsObserver.observe(kitSection);
  // ─────────────────────────────────────────────────────────────

  // Intersection observer for fade-up animations
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

  // Form submit handler
  function handleSubmit(e) {
    e.preventDefault();
    const btn = e.target.querySelector('.form-submit');
    btn.textContent = 'Enviado';
    btn.style.background = '#27ae60';
    setTimeout(() => {
      btn.textContent = 'Enviar mensaje';
      btn.style.background = '';
    }, 3000);
  }

  // Ciudad notify button
  document.querySelector('.ciudad-btn').addEventListener('click', () => {
    const input = document.querySelector('.ciudad-input');
    if (input.value && input.value.includes('@')) {
      input.value = '';
      input.placeholder = 'Te avisamos cuando esté listo';
      input.disabled = true;
      document.querySelector('.ciudad-btn').textContent = 'Listo';
    }
  });
