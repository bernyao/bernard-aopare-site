/* Shared pieces for every page: the b.a mark, navigation, footer, theme, intro
   and a few small helpers. Page-specific code lives in home.js, project.js, etc. */

const BA = (() => {
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* The b.a mark: two lenses of radius R, stems, gap and point measured from R. */
  function mark({ color = 'currentColor', lockup = 'symbol', optical = 'regular', stem = 8, gap = 14, dot = 10, guides = false } = {}) {
    const R = 100, asc = 87, H = asc + 2 * R, small = optical === 'small';
    const w = small ? 16 : stem, g = small ? 26 : gap, dr = small ? 16 : dot;
    const bcx = w / 2 + R, acx = bcx + 2 * R + g, W = acx + R + w / 2;
    let vbW = W, vbH = H, tx = 0, ty = 0, tl = 0, fs = 0;
    if (lockup === 'stacked') { fs = 54; tl = W; ty = H + 64; vbH = H + 80; }
    if (lockup === 'horizontal') { fs = 80; tl = 640; tx = W + 64; ty = asc + R + 22; vbW = W + 64 + 640; }
    const dcx = (bcx + R + acx - R) / 2, f = `fill="${color}"`;
    let s = `<svg viewBox="0 0 ${vbW} ${vbH}" role="img" aria-label="b.a — bernard aopare">`;
    s += `<rect x="0" y="0" width="${w}" height="${H}" ${f}/><circle cx="${bcx}" cy="${asc + R}" r="${R}" ${f}/>`;
    s += `<circle cx="${dcx}" cy="${H - dr}" r="${dr}" ${f}/><circle cx="${acx}" cy="${asc + R}" r="${R}" ${f}/>`;
    s += `<rect x="${W - w}" y="87" width="${w}" height="200" ${f}/>`;
    if (lockup !== 'symbol') s += `<text x="${tx}" y="${ty}" textLength="${tl}" lengthAdjust="spacing" ${f} style="font-family:Montserrat,sans-serif;font-weight:500;font-size:${fs}px">bernard aopare</text>`;
    if (guides) {
      const gx2 = W + 40, d = 'stroke-dasharray="4 4" vector-effect="non-scaling-stroke"';
      s += `<g fill="none" stroke="#7FB3D1" stroke-width="1" vector-effect="non-scaling-stroke">`;
      for (const y of [0, 87, 187, 287]) s += `<line x1="-40" y1="${y}" x2="${gx2}" y2="${y}" ${d}/>`;
      for (const x of [bcx, acx, dcx]) s += `<line x1="${x}" y1="-30" x2="${x}" y2="317" ${d}/>`;
      s += `<circle cx="${bcx}" cy="187" r="100"/><circle cx="${acx}" cy="187" r="100"/></g>`;
    }
    return s + '</svg>';
  }
  /* Fill every <span class="mark" data-…> on the page with the mark. */
  function drawMarks(root = document) {
    root.querySelectorAll('.mark[data-lockup], .mark[data-mark]').forEach((el) => {
      const d = el.dataset;
      el.innerHTML = mark({ color: d.color || 'currentColor', lockup: d.lockup || 'symbol', optical: d.optical || 'regular', stem: +(d.stem || 8), gap: +(d.gap || 14), dot: +(d.dot || 10), guides: d.guides === 'true' });
    });
  }

  /* An image box that shows a striped placeholder with a label until the image exists. */
  function media(src, label, { cls = 'stripes', ratio = '4/3', fit = '', alt = '', style = '', pos = '' } = {}) {
    const img = src ? `<img src="${esc(src)}" alt="${esc(alt || label)}" loading="lazy" class="${fit}"${pos ? ` style="object-position:${esc(pos)}"` : ''} onerror="this.remove()">` : '';
    return `<div class="ph ${cls}" style="aspect-ratio:${ratio};${style}"><span class="ph-label">${esc(label)}</span>${img}</div>`;
  }

  const NAV = [['Work', '/#work', 'work'], ['Play', '/play', 'play'], ['About', '/about', 'about'], ['Contact', '/contact', 'contact']];
  const SUN = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  const MOON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';

  function chrome(active) {
    const nav = document.getElementById('site-nav');
    if (nav) {
      nav.className = 'site-nav';
      nav.setAttribute('aria-label', 'Main');
      nav.innerHTML = `<div class="wrap"><a class="home mark" data-lockup="horizontal" href="/" aria-label="Bernard Aopare — home"></a>
        <div class="links">${NAV.map(([l, h, k]) => `<a href="${h}"${k === active ? ' aria-current="page"' : ''}>${l}</a>`).join('')}
        <button class="theme-toggle" type="button"></button></div></div>`;
      const btn = nav.querySelector('.theme-toggle');
      const paint = () => { const dark = document.documentElement.dataset.theme === 'dark'; btn.innerHTML = dark ? SUN : MOON; btn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode'); btn.title = btn.getAttribute('aria-label'); };
      btn.addEventListener('click', () => { const t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; document.documentElement.dataset.theme = t; try { localStorage.setItem('ba-theme', t); } catch (e) {} paint(); });
      paint();
    }
    const foot = document.getElementById('site-footer');
    if (foot) {
      foot.className = 'site-footer';
      foot.innerHTML = `<div class="wrap"><div class="social"><a href="mailto:bernardaopare@gmail.com">Email</a><a href="https://www.instagram.com/1berny" target="_blank" rel="noopener">Instagram</a><a href="https://www.linkedin.com/in/bernard-a-547a86139" target="_blank" rel="noopener">LinkedIn</a><a href="https://github.com/bernyao" target="_blank" rel="noopener">GitHub</a><a href="#">Vimeo</a></div>
        <div class="sig"><span class="mark" data-mark></span><span>© ${new Date().getFullYear()} Bernard Aopare</span></div></div>`;
    }
    drawMarks();
  }

  /* First visit of the session: the mark opens from the centre, then fades. */
  function intro() {
    let seen = false;
    try { seen = sessionStorage.getItem('ba-intro-seen') === '1'; sessionStorage.setItem('ba-intro-seen', '1'); } catch (e) {}
    if (seen || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = document.createElement('div');
    el.className = 'intro'; el.setAttribute('aria-hidden', 'true');
    el.innerHTML = `<span class="mark">${mark()}</span>`;
    document.body.appendChild(el);
    setTimeout(() => el.classList.add('open'), 40);
    setTimeout(() => el.classList.add('fade'), 700);
    setTimeout(() => el.remove(), 1100);
  }

  /* Count + previous/next arrows for a horizontal scroller. */
  function carousel(track, countEl, prev, next, noun = ['project', 'projects'], gap = 24) {
    const update = () => {
      const n = track.children.length;
      if (countEl) countEl.textContent = `${n} ${n === 1 ? noun[0] : noun[1]}`;
      prev.disabled = track.scrollLeft <= 4;
      next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
    };
    const slide = (dir) => track.scrollBy({ left: dir * (track.clientWidth + gap), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    prev.onclick = () => slide(-1); next.onclick = () => slide(1);
    track.addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update);
    update();
    return update;
  }


  /* Lightbox: click any image inside a <figure> in main to view it full size. Esc / arrows / click outside. */
  (function lightbox() {
    let box, imgEl, capEl, list = [], i = 0, lastFocus;
    const targets = () => [...document.querySelectorAll('main figure .ph img')].filter((im) => im.naturalWidth && !im.closest('a'));
    const show = () => { const im = list[i]; imgEl.src = im.currentSrc || im.src; imgEl.alt = im.alt; const fc = im.closest('figure').querySelector('figcaption'); capEl.textContent = fc ? ([...fc.children].length ? [...fc.children].map((x) => x.textContent.trim()).filter(Boolean).join(' — ') : fc.textContent.trim()) : im.alt; box.querySelector('.lb-count').textContent = list.length > 1 ? `${i + 1} / ${list.length}` : ''; };
    const close = () => { box.hidden = true; document.documentElement.style.overflow = ''; lastFocus && lastFocus.focus(); };
    const step = (d) => { i = (i + d + list.length) % list.length; show(); };
    const build = () => {
      box = document.createElement('div'); box.className = 'lb'; box.hidden = true; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Image viewer');
      box.innerHTML = '<button class="lb-btn lb-close" aria-label="Close">×</button><button class="lb-btn lb-prev" aria-label="Previous image">←</button><figure class="lb-fig"><img alt=""><figcaption><span class="lb-cap"></span><span class="lb-count"></span></figcaption></figure><button class="lb-btn lb-next" aria-label="Next image">→</button>';
      document.body.appendChild(box); imgEl = box.querySelector('img'); capEl = box.querySelector('.lb-cap');
      box.addEventListener('click', (e) => { if (e.target === box || e.target.classList.contains('lb-fig')) close(); });
      box.querySelector('.lb-close').onclick = close; box.querySelector('.lb-prev').onclick = () => step(-1); box.querySelector('.lb-next').onclick = () => step(1);
      document.addEventListener('keydown', (e) => { if (box.hidden) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); });
    };
    document.addEventListener('click', (e) => {
      const im = e.target.closest('main figure .ph'); if (!im) return; const img = im.querySelector('img'); if (!img || img.closest('a') || !img.naturalWidth) return;
      if (!box) build(); list = targets(); i = Math.max(0, list.indexOf(img)); lastFocus = document.activeElement;
      box.querySelector('.lb-prev').hidden = box.querySelector('.lb-next').hidden = list.length < 2;
      show(); box.hidden = false; document.documentElement.style.overflow = 'hidden'; box.querySelector('.lb-close').focus();
    });
    document.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('main figure .ph[tabindex]')) { e.preventDefault(); e.target.click(); } });
    new MutationObserver(() => document.querySelectorAll('main figure .ph:not([tabindex])').forEach((ph) => { if (ph.querySelector('img') && !ph.closest('a')) { ph.tabIndex = 0; ph.setAttribute('role', 'button'); ph.setAttribute('aria-label', 'View image full size'); } })).observe(document.documentElement, { childList: true, subtree: true });
  })();

  const json = (path) => fetch(path).then((r) => r.json());
  /* /work/ledger  →  "ledger"  (also works as project.html?slug=ledger) */
  const slugFrom = (prefix) => new URLSearchParams(location.search).get('slug') || decodeURIComponent(location.pathname.replace(new RegExp(`^/${prefix}/`), '').replace(/\/$/, '').replace(/\.html$/, ''));

  return { esc, mark, drawMarks, media, chrome, intro, carousel, json, slugFrom };
})();

/* Back links: return to the previous page on this site, otherwise go to the link's href. */
document.addEventListener('click', (e) => {
  const a = e.target.closest && e.target.closest('a[data-back]');
  if (!a) return;
  let same = false;
  try { same = document.referrer && new URL(document.referrer).origin === location.origin && history.length > 1; } catch (err) {}
  if (same) { e.preventDefault(); history.back(); }
});
