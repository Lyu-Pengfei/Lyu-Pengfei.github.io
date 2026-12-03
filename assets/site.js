/* Progressive enhancement: all content remains readable without JavaScript. */
(() => {
  const tools = document.querySelector('.publication-tools');
  const items = [...document.querySelectorAll('.pub')];
  const search = document.querySelector('#pub-search');
  const count = document.querySelector('#pub-count');
  const empty = document.querySelector('#pub-empty');
  let filter = 'all';
  if (tools && items.length) {
    tools.hidden = false;
    function refresh() {
      const query = search.value.trim().toLowerCase();
      let shown = 0;
      for (const item of items) {
        const match = (filter === 'all' || item.dataset.kind === filter) && item.textContent.toLowerCase().includes(query);
        item.hidden = !match;
        if (match) shown++;
      }
      count.textContent = shown + ' of ' + items.length + ' works';
      empty.hidden = shown !== 0;
    }
    for (const button of tools.querySelectorAll('[data-filter]')) {
      button.addEventListener('click', () => {
        filter = button.dataset.filter;
        for (const other of tools.querySelectorAll('[data-filter]')) other.setAttribute('aria-pressed', String(other === button));
        refresh();
      });
    }
    search.addEventListener('input', refresh);
    refresh();
  }
  const sections = [...document.querySelectorAll('main section[id]')];
  const links = [...document.querySelectorAll('nav a[href^="#"]')];
  function updateNav() {
    const line = Math.min(150, window.innerHeight * .25);
    let current = sections[0]?.id;
    for (const section of sections) if (section.getBoundingClientRect().top <= line) current = section.id;
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 5) current = sections.at(-1)?.id;
    for (const link of links) {
      const active = link.getAttribute('href') === '#' + current;
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'location'); else link.removeAttribute('aria-current');
    }
  }
  window.addEventListener('scroll', updateNav, {passive: true});
  window.addEventListener('resize', updateNav, {passive: true});
  updateNav();
})();
