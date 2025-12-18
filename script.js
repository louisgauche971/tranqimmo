(() => {
  // Mobile nav
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('#nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });

    // Close on click
    nav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Tabs
  const tabs = Array.from(document.querySelectorAll('.tab'));
  const panels = Array.from(document.querySelectorAll('.panel'));
  const setActive = (id) => {
    tabs.forEach(t => {
      const active = t.id === id;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    panels.forEach(p => {
      const active = `panel-${id.replace('tab-','')}` === p.id;
      p.classList.toggle('is-active', active);
    });
  };

  tabs.forEach(t => t.addEventListener('click', () => setActive(t.id)));

  // Simple mailto fallback (edit destination)
  const mailto = document.getElementById('mailtoFallback');
  if (mailto) {
    const to = 'contact@tranqimmo.fr'; // TODO: change to your email
    mailto.addEventListener('click', (e) => {
      e.preventDefault();
      const form = document.querySelector('form[name="tranqimmo-leads"]');
      if (!form) return;
      const data = new FormData(form);
      const subject = encodeURIComponent('Tranqimmo — Demande de contact (prototype)');
      const lines = [];
      for (const [k,v] of data.entries()) {
        if (k === 'form-name' || k === 'bot-field') continue;
        lines.push(`${k}: ${v}`);
      }
      const body = encodeURIComponent(lines.join('\n'));
      window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
    });
  }
})();
