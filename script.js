(() => {
  const header = document.querySelector('[data-header]');
  const menuButton = document.querySelector('[data-menu-toggle]');
  const nav = document.querySelector('[data-nav]');
  const mobileCta = document.querySelector('[data-mobile-cta]');

  const updateHeader = () => {
    const scrolled = window.scrollY > 24;
    header?.classList.toggle('scrolled', scrolled);
    mobileCta?.classList.toggle('visible', window.scrollY > 700 && window.innerWidth <= 820);
  };
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  menuButton?.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!open));
    nav?.classList.toggle('open', !open);
    document.body.classList.toggle('menu-open', !open);
  });
  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    menuButton?.setAttribute('aria-expanded', 'false');
    nav.classList.remove('open');
    document.body.classList.remove('menu-open');
  }));

  const toggle = document.querySelector('[data-testimonial-toggle]');
  const more = document.getElementById('more-testimonials');
  toggle?.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    more.hidden = expanded;
    toggle.firstChild.textContent = expanded ? 'További ügyféltapasztalatok ' : 'Kevesebb ügyféltapasztalat ';
  });

  const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px' }) : null;
  document.querySelectorAll('.reveal').forEach(element => {
    if (observer) observer.observe(element); else element.classList.add('is-visible');
  });

  const form = document.querySelector('[data-contact-form]');
  const status = document.querySelector('[data-form-status]');
  form?.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const subject = encodeURIComponent('30 perces ismerkedő beszélgetés – ' + data.get('name'));
    const body = encodeURIComponent(
      `Szia Zsófi!\n\nSzeretnék egyeztetni egy 30 perces ismerkedő beszélgetést.\n\nNév: ${data.get('name')}\nE-mail: ${data.get('email')}\nÁltalában megfelelő időszak: ${data.get('availability')}\n\nAmi most foglalkoztat:\n${data.get('topic')}\n`
    );
    status.textContent = 'Megnyitom a levelezőprogramot az előkészített üzenettel…';
    window.location.href = `mailto:boros.zsofia@gmail.com?subject=${subject}&body=${body}`;
  });
})();
