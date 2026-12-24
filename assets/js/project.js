/* Project page (/work/<slug>): one template for every project, with a section that
   changes by "showcase": product, graphic, film, photo, ba-identity or hatter-pantry. */
(async () => {
  BA.chrome('work');
  const { esc, media, mark } = BA;
  const projects = await BA.json('/data/projects.json');
  const slug = BA.slugFrom('work');
  const p = projects.find((x) => x.slug === slug);
  const main = document.getElementById('main');
  if (!p) { main.innerHTML = `<section class="wrap" style="padding:120px var(--pad)"><h1 class="display">Not found.</h1><p style="margin-top:24px"><a class="back-link" href="/#work"><span class="arr" aria-hidden="true">←</span>Back to all work</a></p></section>`; return; }
  document.title = `${p.title} — Bernard Aopare`;

  const same = projects.filter((x) => x.discipline === p.discipline);
  const next = same.length > 1 ? same[(same.indexOf(p) + 1) % same.length] : projects[(projects.indexOf(p) + 1) % projects.length];
  const sec = (inner, style = '') => `<section class="wrap" style="padding-bottom:64px;${style}">${inner}</section>`;
  const cta = (t, s, url, label) => url ? `<div class="cta-row"><div class="stack" style="--gap:6px"><span class="t">${t}</span><span class="s">${s}</span></div><a class="btn" href="${esc(url)}" target="_blank" rel="noopener">${esc(label)} ↗</a></div>` : '';
  const fig = (box, caption) => `<figure>${box}<figcaption class="cap">${caption}</figcaption></figure>`;
  const mk = (o, style) => `<span class="mark" style="display:block;${style}">${mark(o)}</span>`;
  const img = (k) => (p.images || {})[k];

  /* ---------- hero ---------- */
  let hero = '';
  if (p.heroStyle === 'film') {
    hero = `<div class="ph" style="aspect-ratio:16/9;background:var(--ink)">${p.hero ? `<img src="${esc(p.hero)}" alt="" onerror="this.remove()">` : ''}
      ${p.video ? `<a class="play-btn" href="${esc(p.video)}" target="_blank" rel="noopener" aria-label="Play film">▶</a>` : `<span class="play-btn" aria-hidden="true">▶</span>`}
      <span class="mono" style="position:absolute;left:16px;bottom:14px;color:var(--bg)">${esc(p.runtime)}</span></div>`;
  } else if (p.heroStyle === 'ba-mark') {
    hero = `<div class="ph" style="aspect-ratio:16/9;background:var(--surface2)">${mk({ lockup: 'stacked', stem: 10.5 }, 'width:min(380px,46%);color:var(--ink)')}</div>`;
  } else if (p.heroStyle === 'hatter-logo') {
    hero = `<div class="ph" style="aspect-ratio:16/9;background:#fff;border:1px solid var(--line)"><img src="${esc(p.hero)}" alt="${esc(p.title)} logo" style="position:static;height:72%;width:auto;object-fit:contain"></div>`;
  } else {
    hero = media(p.hero, `${p.media} — hero`, { ratio: '16/9', alt: p.title });
  }

  /* ---------- showcase ---------- */
  let show = '';
  if (p.showcase === 'product') {
    show = sec(`<div class="stack" style="--gap:24px">
      <div class="band grid" style="--min:280px;--gap:32px 48px;padding:clamp(24px,4vw,48px)">
        <div class="stack" style="--gap:10px"><span class="mono-11 inv-stone">What research showed</span><span style="font-size:20px;line-height:1.45">${esc(p.found)}</span></div>
        <div class="stack" style="--gap:10px"><span class="mono-11 inv-stone">What it changed</span><span style="font-size:20px;line-height:1.45">${esc(p.changed)}</span></div></div>
      <div class="grid" style="--gap:12px">${media(img('a'), 'Before — earlier design')}${media(img('b'), 'After — tested design', { cls: 'stripes-2' })}</div></div>`);
  } else if (p.showcase === 'graphic') {
    show = sec(`<div class="stack" style="--gap:12px">${media(img('a'), 'Visual system overview', { ratio: '21/9' })}
      <div class="grid" style="--gap:12px">${media(img('b'), 'Application — print', { ratio: '4/5', cls: 'stripes-2' })}${media(img('c'), 'Application — digital', { ratio: '4/5', cls: 'stripes-3' })}</div>
      ${p.link ? cta('See the complete system.', 'Logo, colour, typography, and applications.', p.link.url, p.link.label) : ''}</div>`);
  } else if (p.showcase === 'film') {
    show = sec(`<div class="grid"><div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px">${media(img('a'), 'Still', { ratio: '16/10' })}${media(img('b'), 'Still', { ratio: '16/10', cls: 'stripes-2' })}</div>
      <div class="stack" style="--gap:14px"><h2 class="mono" style="color:var(--ink)">Credits</h2><dl class="rule">${(p.credits || []).map((c) => `<div class="row" style="padding:12px 0;border-bottom:1px solid var(--line)"><dt class="muted" style="font-size:15px">${esc(c.role)}</dt><dd style="font-size:15px">${esc(c.name)}</dd></div>`).join('')}</dl></div></div>`);
  } else if (p.showcase === 'photo') {
    const g = p.gallery || [];
    const item = (s, i, w) => `<figure style="${w}">${media(s.src, s.caption, { ratio: '4/5', alt: `${p.title} — ${s.caption}`, pos: s.pos || p.photoPos || '' })}<figcaption class="cap">${esc(s.caption)}</figcaption></figure>`;
    const series = g.length > 3
      ? `<div class="track" id="seq" style="gap:12px;padding:0">${g.map((s, i) => item(s, i, 'flex:0 0 max(calc((100% - 24px) / 3), min(100%, 260px));min-width:0;scroll-snap-align:start;margin:0')).join('')}</div>
         <div class="row" style="margin-top:8px"><span class="mono" id="seq-count"></span><div style="display:flex;gap:8px"><button class="round-btn" id="seq-prev" aria-label="Previous photos">←</button><button class="round-btn" id="seq-next" aria-label="Next photos">→</button></div></div>`
      : `<div class="grid" style="--gap:12px">${g.map((s, i) => item(s, i, '')).join('')}</div>`;
    show = sec(`<div class="stack" style="--gap:12px">${series}${cta('View the complete series.', 'The full edit, prints, and booking are on my photography site.', 'https://bernyjpg.mypixieset.com', 'Visit photography site')}</div>`);
  } else if (p.showcase === 'ba-identity') {
    const sw = (bg, fg, name, hex, small) => `<div style="background:${bg};color:${fg};padding:${small ? 8 : 14}px;display:flex;flex-direction:column;justify-content:flex-end;gap:2px;min-width:0">${small ? `<span style="font-family:var(--mono);font-size:11px;writing-mode:vertical-rl;transform:rotate(180deg)">${name}</span>` : `<span style="font-weight:600;font-size:14px">${name}</span><span style="font-family:var(--mono);font-size:11px">${hex}</span>`}</div>`;
    show = sec(`<div class="stack" style="--gap:12px">
      ${fig(`<div style="background:#181818;padding:clamp(48px,8vw,112px) 24px;display:flex;justify-content:center">${mk({ color: '#F5F3EE', guides: true, stem: 10.5 }, 'width:min(460px,70%)')}</div>`, 'Construction — two equal lenses of radius R; stems, gap, and point are measured from R.')}
      <div class="grid" style="--gap:12px">
        ${fig(`<div style="aspect-ratio:4/3;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:28px;padding:12%">${mk({ color: '#181818', lockup: 'horizontal', stem: 10.5 }, 'width:100%')}<div style="display:flex;align-items:flex-end;gap:24px">${mk({ color: '#181818', stem: 10.5 }, 'width:72px')}${mk({ color: '#181818', stem: 10.5 }, 'width:40px')}${mk({ color: '#181818', optical: 'small' }, 'width:24px')}${mk({ color: '#181818', optical: 'small' }, 'width:16px')}</div></div>`, 'Lockups and sizes — the small-size cut takes over at 32 px and below.')}
        ${fig(`<div style="aspect-ratio:4/3;display:grid;grid-template-columns:46fr 34fr 10fr 10fr;border:1px solid var(--line)">${sw('#F5F3EE', '#181818', 'Warm white', '#F5F3EE')}${sw('#181818', '#F5F3EE', 'Ink', '#181818')}${sw('#A8A59E', '#181818', 'Stone', '', 1)}${sw('#165371', '#F5F3EE', 'Deep blue', '', 1)}</div>`, 'Colour — a restrained palette so the work supplies the colour.')}
      </div>
      <div class="grid" style="--min:260px;--gap:12px">
        ${fig(`<div style="aspect-ratio:1;background:#EAE7E0;display:flex;align-items:center;justify-content:center"><div style="width:56%;aspect-ratio:1;border-radius:50%;background:#181818;display:flex;align-items:center;justify-content:center">${mk({ color: '#F5F3EE', stem: 10.5 }, 'width:58%')}</div></div>`, 'Avatar')}
        ${fig(`<div style="aspect-ratio:1;background:#EAE7E0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:12%"><div style="width:100%;aspect-ratio:85/55;background:#181818;display:flex;align-items:center;justify-content:center;box-shadow:0 1px 2px rgba(0,0,0,.12)">${mk({ color: '#F5F3EE', stem: 10.5 }, 'width:28%')}</div><div style="width:100%;aspect-ratio:85/55;background:#F5F3EE;color:#181818;padding:7%;display:flex;flex-direction:column;justify-content:space-between;box-shadow:0 1px 2px rgba(0,0,0,.12)"><div style="display:flex;flex-direction:column;gap:2px"><span style="font-size:12px;font-weight:600">bernard aopare</span><span style="font-size:9px;color:#55524D">Designer &amp; visual storyteller</span></div><span style="font-family:var(--mono);font-size:8px;color:#55524D">bernardaopare@gmail.com</span></div></div>`, 'Business card — 85 × 55 mm')}
        ${fig(`<div style="aspect-ratio:1;background:#F5F3EE;color:#181818;padding:10%;display:flex;flex-direction:column;justify-content:space-between;border:1px solid var(--line)"><span style="font-size:clamp(36px,5vw,56px);font-weight:500;letter-spacing:-.035em;line-height:.95">Notice first.</span><div style="display:flex;flex-direction:column;gap:8px"><span style="font-size:15px;line-height:1.5">Instrument Sans for everything you read.</span><span style="font-family:var(--mono);font-size:11px;color:#55524D">JetBrains Mono — captions and details</span></div></div>`, 'Typography')}
      </div>
      ${cta('See the complete system.', 'Mark construction, colour, type, motion, voice, and applications.', p.link.url, p.link.label)}</div>`);
  } else if (p.showcase === 'hatter-pantry') {
    const logo = (src, h = 72) => `<img src="${esc(src)}" alt="" style="position:absolute;inset:0;margin:auto;height:${h}%;width:auto;max-width:88%;object-fit:contain">`;
    show = sec(`<div class="stack" style="--gap:12px">
      <div class="grid" style="--gap:12px">
        ${fig(`<div style="position:relative;aspect-ratio:4/5;background:#fff;border:1px solid var(--line)">${logo(img('a'))}</div>`, 'Chosen — the paper bag. Simple, recyclable, and groceries in plain view.')}
        ${fig(`<div style="position:relative;aspect-ratio:4/5;background:#fff;border:1px solid var(--line)">${logo(img('b'))}</div>`, 'Explored — the Stetson hat on top. Strong on Hatters pride, but too many parts.')}
      </div>
      <div class="grid" style="--min:260px;--gap:12px">
        ${fig(`<div style="aspect-ratio:1;display:grid;grid-template-columns:62fr 38fr;border:1px solid var(--line)"><div style="background:#57894D"></div><div style="background:#fff"></div></div>`, 'Colour — pantry green #57894D and white. One colour, nothing else.')}
        ${fig(`<div style="position:relative;aspect-ratio:1;background:#57894D">${logo(img('c'), 64)}</div>`, 'Reversed — white on green for signage, tote bags, and social.')}
        ${fig(`<div style="aspect-ratio:1;background:#fff;border:1px solid var(--line);display:flex;align-items:flex-end;justify-content:center;gap:24px;padding:14%"><img src="${esc(img('a'))}" alt="" style="width:44%"><img src="${esc(img('a'))}" alt="" style="width:24%"><img src="${esc(img('a'))}" alt="" style="width:12%"></div>`, 'Sizes — the bag still reads as a bag when it gets small.')}
      </div>
      ${cta('See the complete system.', 'Logo versions, colour, type, voice, and mockups from tote bags to LED signs.', p.link.url, p.link.label)}</div>`);
  } else if (p.showcase === 'gallery') {
    const g = p.gallery || [];
    const gf = (it) => fig(media(it.src, it.caption, { ratio: it.ratio || '4/3', alt: `${p.title} — ${it.caption}` }), esc(it.caption));
    const rows = []; let pair = [];
    g.forEach((it) => { if (it.wide) { if (pair.length) { rows.push(`<div class="grid" style="--min:420px;--gap:12px">${pair.map(gf).join('')}</div>`); pair = []; } rows.push(gf(it)); } else { pair.push(it); if (pair.length === 2) { rows.push(`<div class="grid" style="--min:420px;--gap:12px">${pair.map(gf).join('')}</div>`); pair = []; } } });
    if (pair.length) rows.push(`<div class="grid" style="--min:420px;--gap:12px">${pair.map(gf).join('')}</div>`);
    show = sec(`<div class="stack" style="--gap:12px">${rows.join('')}
      ${p.related ? `<div class="cta-row"><div class="stack" style="--gap:6px"><span class="t">${esc(p.related.title)}</span><span class="s">${esc(p.related.text)}</span></div><a class="btn" href="${esc(p.related.url)}">${esc(p.related.label)} →</a></div>` : ''}</div>`);
  }

  main.innerHTML = `
    <section class="wrap stack" style="--gap:24px;padding-top:clamp(40px,6vw,88px);padding-bottom:40px">
      <div class="row" style="align-items:center"><a class="back-link" href="/#work" data-back><span class="arr" aria-hidden="true">←</span>${esc(p.discipline)} work</a><span class="mono">${esc(p.when)}</span></div>
      <h1 class="display" tabindex="-1">${esc(p.title)}</h1>
      <p class="lead text2" style="max-width:760px">${esc(p.summary)}</p>
    </section>
    <div class="wrap">${hero}</div>
    <section class="wrap grid" style="padding-top:64px;padding-bottom:64px">
      <dl style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px 16px;align-content:start">
        ${[['Discipline', p.discipline], ['Contribution', p.role], ['Date', p.when], ['Client', p.client]].map(([k, v]) => `<div class="stack" style="--gap:6px"><dt class="mono-11">${k}</dt><dd style="font-size:16px">${esc(v)}</dd></div>`).join('')}
      </dl>
      <div class="stack"><h2 class="mono" style="color:var(--ink)">What I noticed</h2><p class="statement">${esc(p.noticed)}</p></div>
    </section>
    ${sec(`<div class="facts">${p.facts.map((f) => `<div><span class="mono-11">${esc(f.label)}</span><span class="body-16">${esc(f.text)}</span></div>`).join('')}</div>`)}
    ${show}
    ${sec(`<div class="stack" style="--gap:24px"><h2 class="h2 rule" style="padding-top:24px">Decisions that shaped the work</h2>
      <ol class="grid" style="--min:280px;--gap:32px;padding:0;list-style:none">${p.decisions.map((d, i) => `<li class="stack" style="--gap:10px"><span class="mono muted2">${String(i + 1).padStart(2, '0')}</span><span style="font-size:18px;font-weight:500;line-height:1.3">${esc(d.title)}</span><span class="body-16 text2" style="line-height:1.55">${esc(d.text)}</span></li>`).join('')}</ol></div>`)}
    <section class="wrap grid" style="padding-bottom:clamp(80px,9vw,120px)">
      <div class="stack rule" style="--gap:14px;padding-top:24px"><h2 class="mono" style="color:var(--ink)">What I made</h2><p class="body-19">${esc(p.made)}</p></div>
      <div class="stack rule" style="--gap:14px;padding-top:24px"><h2 class="mono" style="color:var(--ink)">Outcome and reflection</h2><p class="body-19">${esc(p.outcome)}</p><p class="muted" style="font-size:17px;line-height:1.6">${esc(p.reflection)}</p></div>
    </section>
    ${p.caseStudy ? `<section class="wrap" style="padding-bottom:clamp(80px,9vw,120px)"><a class="btn big-btn" href="/case/${p.caseStudy}">View full case study →</a></section>` : ''}
    <a class="next-band" href="/work/${next.slug}"><div class="wrap">
      <div class="stack" style="--gap:12px"><span class="mono" style="color:var(--inv-stone)">Next ${esc(next.discipline.toLowerCase())} project</span><span class="title">${esc(next.title)}</span></div>
      <span class="mono" style="color:var(--inv-muted)">${esc(next.discipline)} — ${esc(next.role)}</span></div></a>`;

  const seq = document.getElementById('seq');
  if (seq) BA.carousel(seq, document.getElementById('seq-count'), document.getElementById('seq-prev'), document.getElementById('seq-next'), ['photograph', 'photographs'], 12);
})();
