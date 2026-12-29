{
  const $ = s => document.querySelector(s);
  const el = (tag, props = {}, ...figli) => { const e = Object.assign(document.createElement(tag), props); e.append(...figli); return e; };
  const web = u => /^https?:\/\//i.test(u || '');

  document.title = SITO.nome;
  document.querySelectorAll('[data-t]').forEach(e => e.textContent = SITO[e.dataset.t]);
  $('#avviso').textContent = SITO.avviso;
  $('#bio').append(...SITO.chiSono.map(t => el('p', { textContent: t })));

  // Galleria: ogni foto mantiene le proprie proporzioni
  $('#griglia').append(...SITO.foto.map((f, i) => {
    const img = el('img', { alt: f.titolo });
    const b = el('button', { type: 'button', onclick: () => apri(i) }, img, el('span', {}, f.titolo, el('small', { textContent: f.nota })));
    img.onload = () => b.style.setProperty('--r', img.naturalWidth / img.naturalHeight);
    img.src = f.file;
    return b;
  }));

  const PLAY = '<svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="30" fill="#f6b3a0"/><path d="M24 18v24l19-12z" fill="#2a1512"/></svg>';
  $('#lista').append(...SITO.video.map(v => {
    const fig = el('figure', {}, el('img', { src: v.copertina, alt: '' }));
    const ok = web(v.link);
    if (ok) fig.insertAdjacentHTML('beforeend', PLAY);
    return el(ok ? 'a' : 'div', ok ? { href: v.link, target: '_blank', rel: 'noopener' } : {}, fig,
      el('b', { textContent: v.titolo }), el('small', { textContent: v.nota + (ok ? '' : ' (video da collegare)') }));
  }));

  $('#social').append(...[['Instagram', SITO.instagram], ['YouTube', SITO.youtube]].map(([n, u]) => web(u)
    ? el('a', { className: 'btn', href: u, target: '_blank', rel: 'noopener', textContent: n })
    : el('span', { className: 'vuoto', textContent: n + ': profilo da collegare' })));

  // Visore a tutto schermo
  const d = $('#visore');
  let n = 0;
  const mostra = i => {
    n = (i + SITO.foto.length) % SITO.foto.length;
    const f = SITO.foto[n];
    d.querySelector('img').src = f.file;
    d.querySelector('img').alt = f.titolo;
    d.querySelector('p').replaceChildren(f.titolo, el('small', { textContent: f.nota }));
  };
  const apri = i => { mostra(i); d.showModal(); };
  $('#prec').onclick = () => mostra(n - 1);
  $('#succ').onclick = () => mostra(n + 1);
  $('#chiudi').onclick = () => d.close();
  d.onclick = e => { if (e.target === d) d.close(); };
  d.onkeydown = e => { if (e.key === 'ArrowLeft') mostra(n - 1); if (e.key === 'ArrowRight') mostra(n + 1); };

  const testata = $('header');
  const sfondo = () => testata.classList.toggle('giu', scrollY > innerHeight * .6);
  addEventListener('scroll', sfondo, { passive: true });
  sfondo();
}
