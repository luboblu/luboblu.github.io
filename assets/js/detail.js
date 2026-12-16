(() => {
  const links = [...document.querySelectorAll('.section-links a')];
  const sections = links.map(link => document.querySelector(link.hash));
  const strip = document.querySelector('.section-links');
  const buttons = document.querySelectorAll('.languages button');
  const labels = document.querySelectorAll('[data-en]');
  labels.forEach(label => label.dataset.zh = label.textContent);

  function highlight() {
    const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) + 12;
    let current = 0;
    sections.forEach((section, i) => {
      if (section && section.getBoundingClientRect().top <= offset) current = i;
    });
    if (window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2) current = links.length - 1;
    const active = links[current];
    if (active.hasAttribute('aria-current')) return;
    links.forEach(link => link.removeAttribute('aria-current'));
    active.setAttribute('aria-current', 'location');
    strip.scrollLeft = active.offsetLeft - (strip.clientWidth - active.offsetWidth) / 2;
  }

  function translate(lang) {
    document.documentElement.lang = lang === 'zh' ? 'zh-TW' : 'en';
    const dict = detailCopy[lang].translation ?? detailCopy[lang];
    labels.forEach(label => label.textContent = label.dataset[lang]);
    document.querySelectorAll('[data-i18n]').forEach(node => {
      const key = node.dataset.i18n;
      // Some pages use flat translation keys, others group them by section.
      let value = dict[key] ?? key.split('.').reduce((obj, k) => obj?.[k], dict);
      if (typeof value !== 'string') return;
      if (node.matches('h1,h2,h3,.section-links a')) {
        value = value.replace(/^[\p{Extended_Pictographic}\uFE0F\s]+/u, '');
      }
      if (value.includes('@') && !value.includes('mailto:')) {
        value = value.replace(/[\w.+-]+@[\w.-]+\.\w+/g, '<a href="mailto:$&">$&</a>');
      }
      // Markup comes from the static bilingual copy bundled in each page.
      node.innerHTML = value;
    });
    buttons.forEach(btn => btn.setAttribute('aria-pressed', btn.id === 'btn-' + lang));
    document.title = document.querySelector('h1').textContent.trim() + ' | Hsin-Ting Lu';
    highlight();
  }

  function preferredLanguage() {
    try { return localStorage.getItem('siteLanguage') === 'zh' ? 'zh' : 'en'; }
    catch { return 'en'; }
  }
  buttons.forEach(btn => btn.addEventListener('click', () => {
    const lang = btn.id.slice(4);
    translate(lang);
    try { localStorage.setItem('siteLanguage', lang); } catch {}
  }));
  translate(preferredLanguage());
  window.addEventListener('pageshow', event => {
    if (event.persisted) translate(preferredLanguage());
  });
  window.addEventListener('scroll', highlight, { passive: true });
  window.addEventListener('resize', highlight);

  document.querySelectorAll('main table').forEach(table => {
    const wrap = document.createElement('div');
    wrap.className = 'table-scroll';
    table.before(wrap);
    wrap.append(table);
  });
  document.querySelectorAll('a:has(> i:only-child)').forEach(link => {
    if (!link.textContent.trim() && link.hostname) link.setAttribute('aria-label', link.hostname);
  });
  const viewer = document.createElement('dialog');
  viewer.className = 'viewer';
  viewer.innerHTML = '<button type="button">×</button><img alt="">';
  document.body.append(viewer);
  viewer.addEventListener('click', () => viewer.close());
  document.querySelectorAll('main img').forEach(img => {
    if (img.closest('a,button')) return;
    img.tabIndex = 0;
    img.setAttribute('role', 'button');
    img.setAttribute('aria-haspopup', 'dialog');
    img.addEventListener('click', () => {
      const preview = viewer.querySelector('img');
      preview.src = img.src;
      preview.alt = img.alt;
      viewer.setAttribute('aria-label', img.alt);
      viewer.querySelector('button').ariaLabel = document.documentElement.lang === 'en' ? 'Close' : '關閉';
      viewer.showModal();
    });
    img.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        img.click();
      }
    });
  });
})();
