/* Shared navigation: one small "pages" menu in every page header, linking the hub and all views.
   Pages are served by two local servers: static pages on :8000, the review workbench on :8001. */
(function () {
  const STATIC = location.port === '8001' ? 'http://localhost:8000/' : '';
  const REVIEW = location.port === '8001' ? '/' : 'http://localhost:8001/';
  const links = [
    ['home', 'Overview', STATIC + 'index.html'],
    ['review', 'Review', REVIEW],
    ['assets', 'Asset positions', STATIC + 'assets.html'],
    ['statewide', 'Statewide stop signs', STATIC + 'statewide.html'],
    ['swarm', 'Search swarm', STATIC + 'swarm.html'],
    ['regulations', 'Wellesley regulations', STATIC + 'regulations.html'],
  ];
  const file = location.pathname.split('/').pop() || (location.port === '8001' ? 'review' : 'index.html');
  const current = { 'index.html': 'home', 'statewide.html': 'statewide', 'swarm.html': 'swarm', 'assets.html': 'assets',
    'regulations.html': 'regulations', 'workbench.html': 'review', 'review': 'review' }[file];
  const css = document.createElement('style');
  css.textContent = `.gnav{position:relative;display:flex;align-items:center;height:30px;font:500 13px/1 system-ui,-apple-system,"Segoe UI",sans-serif}
  .gnav summary{list-style:none;display:flex;align-items:center;gap:6px;height:30px;padding:0 10px;border-radius:15px;cursor:pointer;color:rgba(255,255,255,.85);background:rgba(255,255,255,.08);white-space:nowrap}
  .gnav summary::-webkit-details-marker{display:none}
  .gnav summary:hover,.gnav[open] summary{background:rgba(255,255,255,.16);color:#fff}
  .gnav summary svg{width:12px;height:12px;transition:transform .15s}.gnav[open] summary svg{transform:rotate(180deg)}
  .gnav .menu{position:absolute;z-index:2000;top:36px;left:0;min-width:210px;padding:6px;border-radius:10px;background:#fff;color:#15232a;
    box-shadow:0 1px 2px rgba(16,32,40,.08),0 12px 32px -8px rgba(16,32,40,.35);display:flex;flex-direction:column}
  .gnav .menu a{color:#15232a;text-decoration:none;padding:9px 10px;border-radius:6px;white-space:nowrap}
  .gnav .menu a:hover{background:#eef2f4}.gnav .menu a[aria-current="page"]{font-weight:650;background:rgba(13,116,136,.1);color:#0d7488}
  .gnav:not([open]) .menu{display:none}
  .gnav.end .menu{left:auto;right:0}
  .gnav-home{color:#fff;text-decoration:none;font:700 15px/1 system-ui,-apple-system,"Segoe UI",sans-serif;letter-spacing:.02em;margin-right:auto}
  .gnav .menu hr{border:0;border-top:1px solid #e2e7ea;margin:4px 2px}`;
  document.head.append(css);
  const nav = document.createElement('details'); nav.className = 'gnav';
  const sum = document.createElement('summary'); sum.setAttribute('aria-label', 'Gnomon pages');
  const here = links.find(l => l[0] === current);
  sum.innerHTML = `<span></span><svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 4.5 6 7.5 9 4.5"/></svg>`;
  sum.firstChild.textContent = here ? here[1] : 'Pages';
  const menu = document.createElement('nav'); menu.className = 'menu'; menu.setAttribute('aria-label', 'Gnomon pages');
  links.forEach(([id, label, href], i) => {
    if (i === 2) menu.append(document.createElement('hr'));
    const a = document.createElement('a'); a.href = href; a.textContent = label;
    if (id === current) a.setAttribute('aria-current', 'page'); menu.append(a);
  });
  nav.append(sum, menu);
  nav.addEventListener('toggle', () => { if (nav.open) nav.classList.toggle('end', nav.getBoundingClientRect().left > innerWidth / 2) });
  document.addEventListener('click', e => { if (nav.open && !nav.contains(e.target)) nav.open = false });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.open) { nav.open = false; sum.focus() } });
  const header = document.querySelector('header'); if (!header) return;
  if (!header.querySelector('.brand, .mark, h1')) { const h = document.createElement('a'); h.className = 'gnav-home'; h.href = links[0][2]; h.textContent = 'Gnomon'; header.prepend(h); }
  const slot = header.querySelector('.header-note');
  if (slot) slot.replaceWith(nav);
  else { const actions = header.querySelector('.top-actions, .live'); actions ? header.insertBefore(nav, actions) : header.append(nav); }
})();
