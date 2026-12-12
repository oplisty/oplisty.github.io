(() => {
  const content = document.querySelector('.blog-post .page__content');
  const title = document.querySelector('.reader-heading h1');
  const first = content.firstElementChild;
  if (first?.matches('h1') && first.textContent.trim() === title.textContent.trim()) {
    title.id = first.id;
    first.remove();
  }

  // Build from rendered headings so the links use Kramdown's actual IDs.
  const manual = content.querySelector(':scope > h2[id="目录"]');
  const list = manual?.nextElementSibling;
  const headings = [...content.querySelectorAll(':scope > :is(h1,h2,h3)[id]')]
    .filter(heading => heading !== manual);
  if (headings.length < 2) return;

  const outline = document.querySelector('.outline');
  const nav = outline.querySelector('nav');
  const level = Math.min(...headings.map(h => Number(h.tagName[1])));
  const fewSections = headings.filter(h => h.tagName === 'H' + level).length < 5;
  const sections = [];
  for (const heading of headings) {
    const depth = Number(heading.tagName[1]) - level;
    if (depth > 1 || (depth && !fewSections)) continue;
    const link = document.createElement('a');
    link.href = '#' + encodeURIComponent(heading.id);
    link.textContent = heading.textContent;
    if (depth) link.className = 'subheading';
    nav.append(link);
    sections.push({ heading, link });
  }
  if (!nav.childElementCount) return;
  if (list?.matches('ul, ol')) {
    outline.id = manual.id;
    list.remove();
    manual.remove();
  }
  const wide = window.matchMedia('(min-width: 1000px)');
  const setOpen = () => { outline.open = wide.matches; };
  setOpen();
  wide.addEventListener('change', setOpen);
  nav.addEventListener('click', event => {
    if (!wide.matches && event.target.closest('a')) outline.open = false;
  });
  outline.hidden = false;

  let current;
  function markSection() {
    const active = sections.findLast(({ heading }) => heading.getBoundingClientRect().top <= 130);
    if (active === current) return;
    current?.link.removeAttribute('aria-current');
    current = active;
    current?.link.setAttribute('aria-current', 'location');
  }
  markSection();
  window.addEventListener('scroll', markSection, { passive: true });
})();
