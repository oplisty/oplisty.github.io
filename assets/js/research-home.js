(() => {
  const nav = document.getElementById('home-nav');
  const toggle = document.querySelector('.nav-toggle');
  const setMenu = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open', open);
  };
  toggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  document.addEventListener('click', (event) => {
    if (!toggle.contains(event.target)) setMenu(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      setMenu(false);
      toggle.focus();
    }
  });

  if (document.body.classList.contains('subpage')) return;
  const sections = Array.from(nav.querySelectorAll('a[href*="#"]'), (link) => ({
    link,
    target: document.getElementById(link.hash.slice(1)),
  }));
  function highlightSection() {
    const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    let current = sections[0];
    for (const section of sections) {
      if (atEnd || section.target.getBoundingClientRect().top <= 120) current = section;
    }
    for (const section of sections) {
      if (section === current) section.link.setAttribute('aria-current', 'location');
      else section.link.removeAttribute('aria-current');
    }
  }
  highlightSection();
  window.addEventListener('scroll', highlightSection, { passive: true });
  window.addEventListener('resize', highlightSection);
})();
