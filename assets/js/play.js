/* Play page, filled from data/games.json. */
(async () => {
  BA.chrome('play');
  const { esc } = BA;
  const games = await BA.json('/data/games.json');
  const phone = (src, label) => `<div style="position:relative;aspect-ratio:9/19.5;background:var(--ink);border-radius:22px;padding:4px"><div class="ph" style="width:100%;height:100%;border-radius:18px;background:var(--bg)"><span class="ph-label">${label}</span>${src ? `<img src="${esc(src)}" alt="${label}" loading="lazy" onerror="this.remove()">` : ''}</div></div>`;
  document.getElementById('main').innerHTML = `
    <div class="wrap" style="padding-top:clamp(24px,3vw,40px)"><a class="back-link" href="/" data-back><span class="arr" aria-hidden="true">←</span>Back</a></div>
    <section class="wrap grid" style="--min:340px;--gap:32px 64px;padding-top:clamp(32px,5vw,72px);padding-bottom:64px;align-items:end">
      <div class="stack" style="--gap:20px"><span class="mono">Play — experiments &amp; side projects</span><h1 class="display" style="font-size:clamp(44px,6.4vw,96px)" tabindex="-1">Built for fun.</h1></div>
      <div class="stack" style="--gap:20px;align-items:flex-start"><p class="body-19" style="line-height:1.55">Games and small experiments where I test ideas about interaction, feedback, and play. Each one taught me something I now use in client work.</p><a class="btn outline" href="https://github.com/bernyao" target="_blank" rel="noopener">GitHub profile ↗</a></div>
    </section>
    <div class="wrap stack" style="--gap:24px;padding-bottom:clamp(80px,9vw,120px)">
      ${games.map((g) => `<article class="grid" style="--min:320px;background:var(--surface2);padding:clamp(20px,4vw,56px);align-items:center">
        <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;max-width:520px;width:100%">${['Title screen', 'Gameplay', 'Result'].map((l, i) => phone((g.screens || [])[i], l)).join('')}</div>
        <div class="stack" style="--gap:16px;align-items:flex-start">
          <span class="mono">${esc(g.kind)} · ${esc(g.year)} · ${esc(g.status)}</span>
          <h2 style="font-size:clamp(32px,3.6vw,48px);font-weight:500;letter-spacing:-.025em;line-height:1">${esc(g.title)}</h2>
          <p style="font-size:18px;line-height:1.55;max-width:480px">${esc(g.summary)}</p>
          <dl class="stack" style="--gap:12px;max-width:480px"><div class="stack" style="--gap:4px"><dt class="mono-11">My contribution</dt><dd class="body-16">${esc(g.role)}</dd></div><div class="stack" style="--gap:4px"><dt class="mono-11">One interaction decision</dt><dd class="body-16">${esc(g.lesson)}</dd></div></dl>
          <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:6px"><a class="btn" href="${esc(g.primaryUrl)}" target="_blank" rel="noopener">${esc(g.primaryLabel)} ↗</a><a class="btn outline" href="${esc(g.codeUrl)}" target="_blank" rel="noopener">View code ↗</a></div>
          <span class="mono-11">Built with ${esc(g.stack)}</span>
        </div></article>`).join('')}
    </div>`;
})();
