/* Home page: filter pills, project carousel with the card flip, sticky filter bar. */
(async () => {
  BA.chrome('work');
  BA.intro();
  const projects = await BA.json('/data/projects.json');
  const DISCIPLINES = ['Product design', 'Graphic design', 'Film', 'Photography'];
  const FILTERS = ['Selected work', ...DISCIPLINES];
  const filtersEl = document.getElementById('filters');
  const track = document.getElementById('track');
  const photoCta = document.getElementById('photo-cta');
  let filter = 'Selected work';

  const list = (f) => f === 'Selected work'
    ? DISCIPLINES.map((d) => projects.find((p) => p.featured && p.discipline === d) || projects.find((p) => p.discipline === d)).filter(Boolean)
    : projects.filter((p) => p.discipline === f);

  const stripes = ['stripes', 'stripes-2', 'stripes-3'];
  const card = (p, i) => `<a class="card" href="/work/${p.slug}" style="--d:${Math.min(i, 3) * 70}ms">
      ${BA.media(p.cover, p.media, { cls: stripes[i % 3], ratio: '4/3', alt: p.title }).replace('class="ph ', 'class="media ph ').replace('</div>', '<div class="frame"><i></i><i></i><i></i><i></i></div></div>')}
      <div class="stack" style="--gap:6px">
        <span class="t">${BA.esc(p.title)} · ${BA.esc(p.when)}</span>
        <span class="s">${BA.esc(p.summary)}</span>
        <span class="cap">${BA.esc(p.discipline)} — ${BA.esc(p.role)}</span>
      </div></a>`;

  const renderFilters = () => {
    filtersEl.innerHTML = FILTERS.map((f) => `<button type="button" aria-pressed="${f === filter}">${f}</button>`).join('');
    filtersEl.querySelectorAll('button').forEach((b, i) => (b.onclick = () => pick(FILTERS[i])));
  };
  const renderCards = () => { track.innerHTML = list(filter).map(card).join(''); track.scrollLeft = 0; photoCta.hidden = filter !== 'Photography'; update(); };

  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let busy = false;
  function pick(f) {
    if (f === filter || busy) return;
    filter = f; renderFilters();
    if (reduced) return renderCards();
    busy = true;
    track.classList.add('flip-out');
    setTimeout(() => {
      track.classList.remove('flip-out'); track.classList.add('flip-pre'); renderCards();
      requestAnimationFrame(() => requestAnimationFrame(() => { track.classList.remove('flip-pre'); track.classList.add('flip-in'); setTimeout(() => { track.classList.remove('flip-in'); busy = false; }, 900); }));
    }, 480);
  }

  const update = BA.carousel(track, document.getElementById('count'), document.getElementById('prev'), document.getElementById('next'));
  renderFilters(); renderCards();
  if (location.hash === '#work') document.getElementById('work').scrollIntoView();

  /* When the filter bar sticks to the top, it centres itself and gets a background. */
  const row = document.getElementById('filter-row'), work = document.getElementById('work');
  const onScroll = () => {
    const stuck = row.getBoundingClientRect().top <= 16.5 && work.getBoundingClientRect().bottom > 160;
    row.classList.toggle('stuck', stuck);
    filtersEl.style.marginLeft = stuck ? Math.max(0, (row.offsetWidth - filtersEl.offsetWidth) / 2) + 'px' : '-6px';
  };
  addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll); onScroll();
})();
