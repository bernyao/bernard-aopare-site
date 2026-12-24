/* Case study page (/case/<slug>), filled from data/case-studies.json. */
(async () => {
  BA.chrome('work');
  const { esc, media } = BA;
  const [cases, projects] = await Promise.all([BA.json('/data/case-studies.json'), BA.json('/data/projects.json')]);
  const slug = BA.slugFrom('case');
  const c = cases.find((x) => x.slug === slug);
  const main = document.getElementById('main');
  if (!c) { main.innerHTML = `<section class="wrap" style="padding:120px var(--pad)"><h1 class="display">Not found.</h1><p style="margin-top:24px"><a class="back-link" href="/#work"><span class="arr" aria-hidden="true">←</span>Back to all work</a></p></section>`; return; }
  const p = projects.find((x) => x.slug === c.project) || {};
  const next = cases[(cases.indexOf(c) + 1) % cases.length];
  const nextP = projects.find((x) => x.slug === next.project) || {};
  document.title = `${p.title || c.slug} — case study — Bernard Aopare`;

  const PAD = 'padding-top:clamp(64px,8vw,112px)';
  const head = (n, title, sub, light) => `<div class="stack" style="--gap:12px"><span class="mono"${light ? ' style="color:var(--inv-stone)"' : ''}>${n}</span><h2 class="h2">${title}</h2>${sub ? `<span class="muted" style="font-size:16px">${sub}</span>` : ''}</div>`;
  const kv = (items, style = '') => items.map((x) => `<div class="stack" style="--gap:6px;${style}"><dt class="mono-11">${esc(x.label)}</dt><dd class="body-16">${esc(x.text)}</dd></div>`).join('');
  const toc = [['The challenge', 'cs-challenge'], ['What I noticed', 'cs-noticed'], ['Decisions', 'cs-decisions'], ['Testing and iteration', 'cs-refinement'], ['The final work', 'cs-final'], ...(c.designSystem && c.designSystem.items && c.designSystem.items.length ? [['Design system', 'cs-system']] : []), ['Outcome', 'cs-outcome'], ['Reflection', 'cs-reflection'], ...(c.moreScreens && c.moreScreens.length ? [['More screens', 'cs-screens']] : []), ['Credits', 'cs-credits']];
  const hasScreens = !!(c.moreScreens && c.moreScreens.length);
  const ds = c.designSystem && c.designSystem.items && c.designSystem.items.length ? c.designSystem : null;
  const order = ['cs-challenge', 'cs-noticed', 'cs-decisions', 'cs-refinement', 'cs-final', ...(ds ? ['cs-system'] : []), 'cs-outcome', 'cs-reflection', ...(hasScreens ? ['cs-screens'] : []), 'cs-credits'];
  const num = (id) => String(order.indexOf(id) + 1).padStart(2, '0');
  const dsFig = (f) => `<figure style="gap:10px">${media(f.image, f.title, { ratio: f.ratio || '4/3' })}<figcaption class="stack" style="--gap:2px"><span style="font-size:16px;font-weight:500">${esc(f.title)}</span>${f.caption ? `<span class="muted" style="font-size:15px;line-height:1.5">${esc(f.caption)}</span>` : ''}</figcaption></figure>`;

  main.innerHTML = `
    <section class="wrap stack" style="--gap:24px;padding-top:clamp(40px,6vw,88px);padding-bottom:40px">
      <a class="back-link" href="/work/${esc(p.slug)}" data-back style="align-self:flex-start"><span class="arr" aria-hidden="true">←</span>${esc(p.title)} overview</a>
      <span class="mono">Case study · ${esc(p.discipline)} · ${esc(p.when)}</span>
      <h1 class="display" tabindex="-1">${esc(p.title)}</h1>
      <p style="font-size:clamp(24px,2.6vw,36px);font-weight:500;letter-spacing:-.02em;line-height:1.15;max-width:900px;text-wrap:balance">${esc(c.headline)}</p>
      <p class="text2" style="font-size:19px;line-height:1.55;max-width:720px">${esc(c.overview)}</p>
    </section>
    <section class="wrap" style="padding-bottom:40px"><dl class="facts" style="--min:200px">${c.details.map((d) => `<div style="padding:20px;gap:8px"><dt class="mono-11">${esc(d.label)}</dt><dd style="font-size:16px;line-height:1.45">${esc(d.text)}</dd></div>`).join('')}</dl></section>
    <div class="wrap"><figure>${media(c.heroImage, 'Final work — hero image or short video', { ratio: '16/9' })}<figcaption class="cap">${esc(c.heroCaption)}</figcaption></figure></div>
    <nav class="wrap" aria-label="Case study sections" style="padding-top:40px"><div class="rule" style="display:flex;gap:8px 20px;flex-wrap:wrap;padding-top:16px;font-size:14px">${toc.map(([l, id]) => `<a href="#${id}" class="muted">${l}</a>`).join('')}</div></nav>

    <section id="cs-challenge" class="wrap grid" style="${PAD};--gap:32px 64px">${head(num('cs-challenge'), 'The challenge', 'What needed to change?')}
      <div class="stack" style="--gap:28px"><p class="statement">${esc(c.challenge)}</p><dl class="grid" style="--min:220px;--gap:24px">${kv(c.challengeItems, 'border-top:1px solid var(--line);padding-top:14px')}</dl></div></section>

    <section id="cs-noticed" class="wrap stack" style="${PAD};--gap:32px">
      <div class="grid" style="--gap:24px 64px">${head(num('cs-noticed'), 'What I noticed', 'What shaped the work?')}<p class="body-19">${esc(c.method)}</p></div>
      <div class="grid" style="--min:300px;--gap:16px">${c.findings.map((f, i) => `<article class="stack" style="background:var(--surface);padding:28px;--gap:18px"><span class="mono muted2">Finding ${String(i + 1).padStart(2, '0')}</span><p style="font-size:20px;font-weight:500;line-height:1.3;letter-spacing:-.01em">${esc(f.finding)}</p><div class="stack" style="--gap:4px"><span class="mono-11">Evidence</span><span class="text2" style="font-size:15px;line-height:1.5">${esc(f.evidence)}</span></div><div class="stack" style="--gap:4px"><span class="mono-11">Implication</span><span class="text2" style="font-size:15px;line-height:1.5">${esc(f.implication)}</span></div></article>`).join('')}</div></section>

    <section id="cs-decisions" class="wrap stack" style="${PAD};--gap:40px">${head(num('cs-decisions'), 'Decisions that shaped the work', 'Why this approach?')}
      ${c.decisions.map((d, i) => `<article class="grid rule" style="--min:340px;--gap:28px 64px;padding-top:28px;align-items:start"><div class="stack" style="--gap:20px"><div class="stack" style="--gap:8px"><span class="mono muted2">Decision ${String(i + 1).padStart(2, '0')}</span><h3 style="font-size:clamp(22px,2.2vw,28px);font-weight:500;letter-spacing:-.015em;line-height:1.2">${esc(d.decision)}</h3></div><div class="stack" style="--gap:4px"><span class="mono-11">The reasoning</span><span class="body-16">${esc(d.reasoning)}</span></div><div class="stack" style="--gap:4px"><span class="mono-11">Alternatives and tradeoff</span><span class="body-16 text2">${esc(d.tradeoff)}</span></div></div>
        <figure>${media(d.image, d.evidence, { cls: 'stripes-2' })}<figcaption class="cap">Evidence — ${esc(d.evidence)}</figcaption></figure></article>`).join('')}</section>

    <section id="cs-refinement" class="wrap stack" style="${PAD};--gap:32px">${head(num('cs-refinement'), 'Testing and iteration', 'How did the work change?')}
      <div class="iter"><table><thead><tr><th style="width:28%">Finding or feedback</th><th style="width:26%">What I changed</th><th style="width:24%">Why</th><th>Follow-up</th></tr></thead><tbody>
      ${c.iterations.map((r) => `<tr><td style="font-weight:500">${esc(r.finding)}</td><td>${esc(r.change)}</td><td class="text2">${esc(r.why)}</td><td class="text2">${esc(r.followup)}</td></tr>`).join('')}</tbody></table></div>
      <div class="grid" style="--gap:12px"><figure>${media(c.beforeImage, 'Before — annotated')}<figcaption class="cap">Before — ${esc(c.beforeCaption)}</figcaption></figure><figure>${media(c.afterImage, 'After — annotated', { cls: 'stripes-2' })}<figcaption class="cap">After — ${esc(c.afterCaption)}</figcaption></figure></div></section>

    <section id="cs-final" class="wrap stack" style="${PAD};--gap:32px">
      <div class="grid" style="--gap:24px 64px">${head(num('cs-final'), 'The final work')}<p class="body-19">${esc(c.finalIntro)}</p></div>
      <div class="grid" style="--min:300px;--gap:24px 12px">${c.finals.map((f) => `<figure style="gap:12px">${media(f.image, f.title, { ratio: '3/4' })}<figcaption class="stack" style="--gap:4px"><span style="font-size:16px;font-weight:500">${esc(f.title)}</span><span class="muted" style="font-size:15px;line-height:1.5">${esc(f.caption)}</span></figcaption></figure>`).join('')}</div></section>

    ${ds ? `<section id="cs-system" class="wrap stack" style="${PAD};--gap:32px">
      <div class="grid" style="--gap:24px 64px">${head(num('cs-system'), 'Design system', ds.subtitle || '')}${ds.intro ? `<p class="body-19">${esc(ds.intro)}</p>` : ''}</div>
      ${ds.items.filter((f) => f.wide).slice(0, 1).map(dsFig).join('')}
      <div class="grid" style="--min:420px;--gap:28px 16px">${ds.items.filter((f, i) => !f.wide).map(dsFig).join('')}</div>
      ${ds.items.filter((f) => f.wide).slice(1).map(dsFig).join('')}</section>` : ''}

    <section id="cs-outcome" class="wrap" style="${PAD}"><div class="band grid" style="--min:260px;--gap:32px 48px;padding:clamp(28px,4vw,56px)">${head(num('cs-outcome'), 'Outcome', '', true)}
      <div class="stack" style="--gap:8px"><span class="mono-11 inv-stone">Result</span><span style="font-size:20px;line-height:1.4">${esc(c.result)}</span></div>
      <div class="stack" style="--gap:8px"><span class="mono-11 inv-stone">Evidence</span><span class="inv-muted" style="font-size:16px;line-height:1.55">${esc(c.evidence)}</span></div>
      <div class="stack" style="--gap:8px"><span class="mono-11 inv-stone">Limit</span><span class="inv-muted" style="font-size:16px;line-height:1.55">${esc(c.limit)}</span></div></div></section>

    <section id="cs-reflection" class="wrap grid" style="${PAD};--gap:32px 64px">${head(num('cs-reflection'), 'Reflection and next steps')}
      <dl>${c.reflection.map((q) => `<div class="stack rule-line" style="--gap:6px;padding:18px 0"><dt class="mono-11">${esc(q.label)}</dt><dd style="font-size:17px;line-height:1.55">${esc(q.text)}</dd></div>`).join('')}</dl></section>

    ${hasScreens ? `<section id="cs-screens" class="wrap stack" style="${PAD};--gap:32px">
      <div class="grid" style="--gap:24px 64px">${head(num('cs-screens'), 'More screens', 'The rest of the flow')}${c.moreScreensIntro ? `<p class="body-19">${esc(c.moreScreensIntro)}</p>` : ''}</div>
      <div class="grid" style="--min:200px;--gap:28px 16px">${c.moreScreens.map((f) => `<figure style="gap:10px">${media(f.image, f.title, { ratio: '393/852', style: 'border-radius:22px;border:1px solid var(--line)' })}<figcaption class="stack" style="--gap:2px"><span style="font-size:15px;font-weight:500">${esc(f.title)}</span>${f.caption ? `<span class="muted" style="font-size:14px;line-height:1.45">${esc(f.caption)}</span>` : ''}</figcaption></figure>`).join('')}</div></section>` : ''}

    <section id="cs-credits" class="wrap grid" style="${PAD};padding-bottom:clamp(64px,8vw,112px);--gap:32px 64px">${head(num('cs-credits'), 'Credits')}
      <div class="stack" style="--gap:24px"><dl class="rule">${c.credits.map((x) => `<div class="row" style="padding:12px 0;border-bottom:1px solid var(--line)"><dt class="muted" style="font-size:15px">${esc(x.role)}</dt><dd style="font-size:15px">${esc(x.name)}</dd></div>`).join('')}</dl>
      <div style="display:flex;gap:10px;flex-wrap:wrap">${c.linkUrl ? `<a class="btn" href="${esc(c.linkUrl)}" target="_blank" rel="noopener">${esc(c.linkLabel)} ↗</a>` : ''}<a class="btn outline" href="/contact">Discuss a similar project</a></div></div></section>

    <a class="next-band" href="/case/${next.slug}"><div class="wrap"><div class="stack" style="--gap:12px"><span class="mono" style="color:var(--inv-stone)">Next case study</span><span class="title">${esc(nextP.title)}</span></div><span class="mono" style="color:var(--inv-muted)">${esc(nextP.discipline)} — ${esc(nextP.role)}</span></div></a>`;
})();
