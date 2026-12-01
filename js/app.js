/* Cartas de Selene — lógica do funil (roda 100% no navegador) */
(function () {
  const C = window.CONFIG || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const setAll = (sel, txt) => $$(sel).forEach(el => (el.textContent = txt));
  const num = v => parseFloat(String(v || '').replace(/\./g, '').replace(',', '.')) || 0;
  const fmt = n => n.toFixed(2).replace('.', ',');
  const cap = s => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ─── Textos da configuração ─── */
  $$('.js-logo').forEach(el => (el.innerHTML = iconeSVG(LOGO)));
  document.title = C.marca + ' — o que essa pessoa te escreveria';
  setAll('.js-brand', C.marca);
  setAll('.js-reader', C.tarologa);
  setAll('.js-reader-first', (C.tarologa || '').split(' ')[0]);
  setAll('.js-reader-last', (C.tarologa || '').split(' ').slice(1).join(' '));
  setAll('.js-anos', C.anosExperiencia);
  setAll('.js-precoC', C.precoCompleta);
  setAll('.js-precoS', C.precoSimples);
  setAll('.js-garantia', C.garantiaDias);
  $$('.js-privacy').forEach(a => (a.href = C.politicaPrivacidade || '#'));
  [['C', C.precoDeCompleta, C.precoCompleta], ['S', C.precoDeSimples, C.precoSimples]].forEach(([k, de, por]) => {
    if (de && num(de) > num(por)) setAll('.js-de' + k, de);
    else $$('.js-anchor' + k).forEach(e => e.remove());
  });
  if (C.fotoTarologa) $('#bioPhoto').innerHTML = '<img src="' + esc(C.fotoTarologa) + '" alt="' + esc(C.tarologa) + '">';
  if (C.videoHero) {
    const hm = $('#heroMedia');
    hm.classList.add('has-vsl');
    hm.innerHTML = '<video id="heroVideo" src="' + esc(C.videoHero) + '"' + (C.videoCapa ? ' poster="' + esc(C.videoCapa) + '"' : '') +
      ' playsinline muted autoplay loop preload="auto"></video>' +
      '<button type="button" class="vsl-sound" id="vslSound"><span>🔊</span>Toque para ouvir a ' + esc((C.tarologa || '').split(' ')[0] || 'mensagem') + '</button>';
    const v = $('#heroVideo'), sb = $('#vslSound');
    const ouvir = () => {
      v.loop = false; v.muted = false; v.currentTime = 0; v.controls = true;
      const p = v.play(); if (p && p.catch) p.catch(() => {});
      sb.remove(); track('ViewContent', { content_name: 'VSL com som' });
    };
    sb.addEventListener('click', ouvir);
    v.addEventListener('click', () => { if (v.muted) ouvir(); });
  } else if (C.imagemHero) {
    $('#heroMedia').innerHTML = '<img class="hero-img" src="' + esc(C.imagemHero) + '" alt="Mãos abrindo as cartas do baralho cigano à luz de velas">';
  }

  /* ─── Depoimentos: carrossel que anda sozinho ───
     Com prints em CONFIG.depoimentos → mostra os prints.
     Sem prints → no seu computador (localhost) mostra molduras indicando onde
     cada print entra; num site publicado a seção fica escondida. */
  (function () {
    const prints = Array.isArray(C.depoimentos) ? C.depoimentos.filter(Boolean) : [];
    const local = ['localhost', '127.0.0.1', ''].includes(location.hostname);
    if (!prints.length && !local) return;
    const sec = $('#depoSection'), track = $('#depoTrack'), dotsEl = $('#depoDots');
    sec.hidden = false;
    const cards = prints.length
      ? prints.map(src => '<figure class="depo"><img src="' + esc(src) + '" alt="Depoimento de cliente" loading="lazy" draggable="false"></figure>')
      : [1, 2, 3, 4, 5].map(n => '<figure class="depo depo-vazio"><div><span>✉</span><b>Print ' + n + '</b><small>Coloque a imagem em img/depoimentos/ e o caminho em <code>depoimentos</code> no config.js</small></div></figure>');
    track.innerHTML = cards.join('') + cards.join(''); // duplicado para o loop sem fim
    $$('.depo', track).slice(cards.length).forEach(c => c.setAttribute('aria-hidden', 'true'));
    if (!prints.length) $('#depoHint').textContent = 'Modo local: estas molduras somem quando você colocar os prints reais.';

    const n = cards.length;
    for (let i = 0; i < n; i++) {
      const d = document.createElement('button'); d.className = 'dot'; d.setAttribute('aria-label', 'Depoimento ' + (i + 1));
      d.onclick = () => { pos = i * step(); track.scrollLeft = pos; pause(4000); };
      dotsEl.appendChild(d);
    }
    const dots = $$('.dot', dotsEl);
    const step = () => { const c = $('.depo', track); return c ? c.offsetWidth + 16 : 260; };
    const half = () => track.scrollWidth / 2;
    let pos = 0, paused = false, t;
    const pause = ms => { paused = true; clearTimeout(t); t = setTimeout(() => { pos = track.scrollLeft; paused = false; }, ms); };
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    (function loop() {
      if (!paused && !reduce) { pos += 0.4; if (pos >= half()) pos -= half(); track.scrollLeft = pos; }
      else if (track.scrollLeft >= half()) track.scrollLeft -= half();
      const idx = Math.round((track.scrollLeft % half()) / step()) % n;
      dots.forEach((d, i) => d.classList.toggle('on', i === idx));
      requestAnimationFrame(loop);
    })();
    ['mouseenter', 'touchstart'].forEach(ev => track.addEventListener(ev, () => { paused = true; clearTimeout(t); }, { passive: true }));
    track.addEventListener('mouseleave', () => pause(600));
    track.addEventListener('touchend', () => pause(2500), { passive: true });
    let down = false, sx = 0, sl = 0, moved = 0;
    track.addEventListener('mousedown', e => { down = true; moved = 0; sx = e.pageX; sl = track.scrollLeft; e.preventDefault(); });
    addEventListener('mouseup', () => (down = false));
    track.addEventListener('mousemove', e => { if (down) { moved = Math.abs(e.pageX - sx); track.scrollLeft = sl - (e.pageX - sx); pos = track.scrollLeft; } });
    track.addEventListener('click', e => {
      const img = e.target.closest('img'); if (!img || moved > 8) return;
      $('#lbImg').src = img.src; $('#lb').classList.add('open');
    });
  })();
  $('#lbX').onclick = () => $('#lb').classList.remove('open');
  $('#lb').addEventListener('click', e => { if (e.target.id === 'lb') $('#lb').classList.remove('open'); });

  /* ─── Meta Pixel opcional ─── */
  if (C.pixelId) {
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', C.pixelId); fbq('track', 'PageView');
  }
  const track = (ev, data) => { try { if (window.fbq) fbq('track', ev, data || {}); } catch (e) {} };

  /* ─── Navegação entre telas ─── */
  const screens = ['s-landing', 's-step1', 's-step2', 's-step3', 's-ritual', 's-offer', 's-done'];
  let current = 0;
  const H = { push(s) { try { history.pushState(s, '', location.pathname + location.search + (s.s ? '#' + screens[s.s].slice(2) : '')); } catch (e) {} } };
  function go(n, push = true) {
    if (n === current) return;
    $('#' + screens[current]).classList.remove('active');
    current = n;
    $('#' + screens[n]).classList.add('active');
    window.scrollTo(0, 0);
    if (push) H.push({ s: n });
    if (n === 1) setTimeout(() => $('#nome').focus({ preventScroll: true }), 300);
    if (n === 4) runRitual();
  }
  try { history.replaceState({ s: 0, guard: true }, '', location.pathname + location.search); history.pushState({ s: 0 }, '', location.pathname + location.search); } catch (e) {}
  window.addEventListener('popstate', e => {
    const st = e.state || {};
    if (st.guard && current === 0) {
      if (maybeExit()) { H.push({ s: 0 }); return; }
      history.back(); return;
    }
    if (current === 5 && maybeExit()) { H.push({ s: 5 }); return; }
    let n = typeof st.s === 'number' ? st.s : 0;
    if (n === 4) n = current > 4 ? 3 : 5; // não refaz o ritual pelo "voltar"
    go(n, false);
  });
  $$('.js-go').forEach(b => b.addEventListener('click', () => go(+b.dataset.go)));

  /* ─── Formulário ─── */
  $('#nasc').addEventListener('input', e => {
    let v = e.target.value.replace(/\D/g, '').slice(0, 8);
    if (v.length > 4) v = v.slice(0, 2) + '/' + v.slice(2, 4) + '/' + v.slice(4);
    else if (v.length > 2) v = v.slice(0, 2) + '/' + v.slice(2);
    e.target.value = v;
  });
  function validDate(s) {
    const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(s); if (!m) return false;
    const d = +m[1], mo = +m[2], y = +m[3], dt = new Date(y, mo - 1, d);
    return dt.getFullYear() === y && dt.getMonth() === mo - 1 && dt.getDate() === d && y > 1920 && y <= new Date().getFullYear() - 18;
  }
  const lead = {};
  const rules = {
    2: [['f-nome', 'nome', v => v.trim().length >= 2], ['f-nasc', 'nasc', validDate]],
    3: [['f-pessoa', 'pessoa', v => v.trim().length >= 2], ['f-rel', 'rel', v => v.trim().length >= 2]],
    4: [['f-sit', 'sit', v => v.trim().length >= 5], ['f-email', 'email', v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())]],
  };
  $$('.input').forEach(i => i.addEventListener('input', () => i.closest('.field').classList.remove('bad')));
  $$('input.input').forEach(i => i.addEventListener('keydown', e => {
    if (e.key === 'Enter') { e.preventDefault(); const b = i.closest('.screen').querySelector('.js-next'); b && b.click(); }
  }));
  $$('.js-next').forEach(btn => btn.addEventListener('click', () => {
    const next = +btn.dataset.next; let ok = true, first;
    rules[next].forEach(([fid, id, fn]) => {
      const v = $('#' + id).value, good = fn(v);
      $('#' + fid).classList.toggle('bad', !good);
      if (!good && !first) first = $('#' + id);
      ok = ok && good; lead[id] = v.trim();
    });
    if (!ok) { first.focus(); return; }
    if (next === 4) submitLead();
    go(next);
  }));

  function submitLead() {
    setAll('.js-nome', cap(lead.nome.split(' ')[0]));
    setAll('.js-pessoa', cap(lead.pessoa.split(' ')[0]));
    track('Lead');
    const payload = { ...lead, origem: location.href, data: new Date().toISOString() };
    try { const k = 'carta_leads', arr = JSON.parse(localStorage.getItem(k) || '[]'); arr.push(payload); localStorage.setItem(k, JSON.stringify(arr)); } catch (e) {}
    if (C.webhookUrl) fetch(C.webhookUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) }).catch(() => {});
  }

  /* Sugestão de domínio no e-mail */
  (function () {
    const DOM = ['gmail.com', 'hotmail.com', 'outlook.com', 'yahoo.com.br', 'icloud.com'];
    const inp = $('#email'), box = $('#emailSug');
    function render() {
      const v = inp.value.trim(), at = v.indexOf('@');
      if (at < 1) { box.hidden = true; return; }
      const user = v.slice(0, at), typed = v.slice(at + 1).toLowerCase();
      const list = DOM.filter(d => d.startsWith(typed) && d !== typed);
      if (!list.length) { box.hidden = true; return; }
      box.innerHTML = '';
      list.forEach(d => {
        const b = document.createElement('button'); b.type = 'button'; b.textContent = '@' + d;
        b.addEventListener('mousedown', e => e.preventDefault());
        b.onclick = () => { inp.value = user + '@' + d; box.hidden = true; inp.closest('.field').classList.remove('bad'); inp.focus(); };
        box.appendChild(b);
      });
      box.hidden = false;
    }
    inp.addEventListener('input', render); inp.addEventListener('focus', render);
  })();

  /* ─── Ritual: embaralhar, escolher 3 e revelar ─── */
  const CARTAS = [
    ['Cavaleiro','♞'],['Trevo','☘'],['Navio','⚓'],['Casa','⌂'],['Árvore','♣'],['Nuvens','☁'],['Serpente','∿'],['Caixão','⚱'],['Buquê','✿'],
    ['Foice','☾'],['Chicote','≀'],['Pássaros','✧'],['Criança','☺'],['Raposa','◭'],['Urso','◉'],['Estrela','★'],['Cegonha','⌇'],['Cachorro','♥'],
    ['Torre','♜'],['Jardim','❀'],['Montanha','▲'],['Caminhos','⋔'],['Ratos','∴'],['Coração','❤'],['Anel','◯'],['Livro','▤'],['Carta','✉'],
    ['Cigano','♂'],['Cigana','♀'],['Lírios','⚜'],['Sol','☀'],['Lua','☽'],['Chave','⚷'],['Peixes','♓'],['Âncora','⚓'],['Cruz','✝'],
  ];
  const back = () => '<svg viewBox="0 0 60 96" preserveAspectRatio="none" aria-hidden="true"><use href="#cardBack"/></svg>';
  const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  let tiragem = [];
  const pessoa = () => cap((lead.pessoa || '').split(' ')[0]) || 'essa pessoa';

  function runRitual() {
    const p = pessoa(); tiragem = [];
    $('#pickPhase').hidden = false; $('#revealPhase').hidden = true;
    $('#revealNote').style.opacity = 0; const tb = $('#toOfferBtn'); tb.style.opacity = 0; tb.style.pointerEvents = 'none';
    const deck = $('#deck'); deck.hidden = false; deck.innerHTML = '';
    for (let i = 0; i < 5; i++) { const d = document.createElement('div'); d.className = 'dc'; d.style.animationDelay = (i * 0.09) + 's'; d.innerHTML = back(); deck.appendChild(d); }
    $('#pickGrid').hidden = true; $('#pickCounter').hidden = true;
    const m = $('#shuffleMsg'); m.hidden = false;
    $('#pickEyebrow').textContent = 'Misturando as 36 cartas';
    $('#pickTitle').innerHTML = 'Mentalize <em>' + esc(p) + '</em> enquanto o baralho se mistura';
    const msgs = ['Feche os olhos por um instante…', 'Pensando em ' + p + '…', 'Pronto. Agora é com você.'];
    m.textContent = msgs[0];
    [1300, 2700].forEach((t, i) => setTimeout(() => { m.style.opacity = 0; setTimeout(() => { m.textContent = msgs[i + 1]; m.style.opacity = 1; }, 400); }, t));
    setTimeout(() => {
      deck.hidden = true; m.hidden = true;
      $('#pickEyebrow').textContent = 'Hora de escolher';
      $('#pickTitle').innerHTML = 'Escolha <em>3 cartas</em> sem pensar demais';
      const g = $('#pickGrid'); g.innerHTML = ''; g.hidden = false;
      const c = $('#pickCounter'); c.hidden = false; c.textContent = '0 de 3 escolhidas';
      shuffle(CARTAS.map((_, i) => i)).slice(0, 12).forEach((n, i) => {
        const b = document.createElement('button'); b.type = 'button'; b.className = 'pick';
        b.style.animationDelay = (i * 0.06) + 's'; b.setAttribute('aria-label', 'Carta virada ' + (i + 1)); b.innerHTML = back();
        b.onclick = () => escolher(b, n); g.appendChild(b);
      });
    }, 4000);
  }
  function escolher(btn, n) {
    if (btn.classList.contains('sel') || tiragem.length >= 3) return;
    tiragem.push(n); btn.classList.add('sel');
    btn.insertAdjacentHTML('beforeend', '<span class="badge-n">' + tiragem.length + '</span>');
    $('#pickCounter').textContent = tiragem.length + ' de 3 escolhidas';
    if (tiragem.length === 3) { $$('.pick:not(.sel)').forEach(x => x.classList.add('dim')); track('CustomizeProduct'); setTimeout(revelar, 1000); }
  }
  function revelar() {
    const p = pessoa();
    $('#pickPhase').hidden = true; $('#revealPhase').hidden = false; window.scrollTo(0, 0);
    const pos = ['O que ' + p + ' guarda', 'O que não foi dito', 'O caminho à frente'];
    $('#spread').innerHTML = tiragem.map((n, i) =>
      '<div class="slot"><div class="pos">' + esc(pos[i]) + '</div><div class="flip"><div class="flip-in">' +
      '<div class="face">' + back() + '</div>' +
      '<div class="face front"><span class="num">Nº ' + (n + 1) + '</span><span class="sym">' + iconeSVG(ICONES[n + 1]) + '</span><span class="nm">' + CARTAS[n][0] + '</span></div>' +
      '</div><div class="lock"><span>🔒</span></div></div></div>').join('');
    $$('#spread .flip').forEach((f, i) => setTimeout(() => f.classList.add('open'), 600 + i * 1000));
    setTimeout(() => { $('#revealNote').style.opacity = 1; const b = $('#toOfferBtn'); b.style.opacity = 1; b.style.pointerEvents = 'auto'; }, 4100);
    $('#offerCards').innerHTML = tiragem.map(n => '<div class="mc"><span>' + iconeSVG(ICONES[n + 1]) + '</span></div>').join('');
  }
  $('#toOfferBtn').onclick = () => go(5);

  /* ─── Checkout: link externo se configurado, senão tela local ─── */
  function withData(base) {
    const qs = new URLSearchParams(location.search);
    if (lead.email) qs.set('email', lead.email);
    if (lead.nome) qs.set('name', lead.nome);
    try { const u = new URL(base); qs.forEach((v, k) => u.searchParams.set(k, v)); return u.toString(); } catch (e) { return base; }
  }
  function comprar(plano, preco, link) {
    track('InitiateCheckout', { value: num(preco), currency: 'BRL', content_name: plano });
    // guarda o que a pessoa contou e as 3 cartas, para a sala da carta (sala.html) já abrir preenchida
    try { localStorage.setItem('carta_atual', JSON.stringify({ nome: lead.nome, pessoa: lead.pessoa, rel: lead.rel, sit: lead.sit, tiragem: tiragem.slice(0, 3), data: new Date().toISOString() })); } catch (e) {}
    if (link) { location.href = withData(link); return; }
    closeModals();
    const linhas = [
      ['Plano', plano], ['Valor', 'R$ ' + preco], ['Nome', lead.nome], ['Nascimento', lead.nasc], ['Pessoa', lead.pessoa],
      ['Relação', lead.rel], ['Situação', lead.sit], ['E-mail', lead.email],
      ['Cartas', tiragem.map(n => CARTAS[n][0]).join(', ')],
    ];
    $('#summary').innerHTML = linhas.map(([k, v]) => '<div><b>' + esc(k) + '</b><span>' + esc(v || '—') + '</span></div>').join('');
    try { const k = 'carta_pedidos', arr = JSON.parse(localStorage.getItem(k) || '[]'); arr.push(Object.fromEntries(linhas)); localStorage.setItem(k, JSON.stringify(arr)); } catch (e) {}
    go(6);
  }
  const UP = C.upsell || {};
  const upLigado = () => UP.ligado && num(UP.preco) > num(C.precoSimples) && num(UP.preco) < num(C.precoCompleta);
  let upVisto = false;
  setAll('.js-uppreco', UP.preco || '');
  setAll('.js-updif', fmt(num(UP.preco) - num(C.precoSimples)));
  $$('.js-checkout').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    if (a.dataset.plan === 'simples') {
      if (upLigado() && !upVisto) { upVisto = true; $('#upsellModal').classList.add('open'); return; }
      comprar('Carta essencial', C.precoSimples, C.checkoutSimples);
    } else comprar('Carta completa', C.precoCompleta, C.checkoutCompleta);
  }));
  $('#upYes').addEventListener('click', e => { e.preventDefault(); comprar('Carta completa (upgrade)', UP.preco, UP.checkout); });
  $('#upNo').addEventListener('click', e => { e.preventDefault(); comprar('Carta essencial', C.precoSimples, C.checkoutSimples); });

  /* ─── Pop-ups de saída ─── */
  const OS = C.ofertaSaida || {};
  setAll('.js-eopreco', OS.preco || '');
  let exitShown = false, eoShown = false;
  function maybeExit() {
    if (current === 5 && OS.ligado && num(OS.preco) < num(C.precoCompleta) && !eoShown) {
      eoShown = true; $('#exitOffer').classList.add('open'); return true;
    }
    if (current === 0 && C.popupSaida && !exitShown) { exitShown = true; $('#exitModal').classList.add('open'); return true; }
    return false;
  }
  $('#eoBtn').addEventListener('click', e => { e.preventDefault(); comprar('Carta completa (oferta de saída)', OS.preco, OS.checkout); });
  document.addEventListener('mouseout', e => { if (!e.relatedTarget && e.clientY <= 0) maybeExit(); });
  $('#exitCta').onclick = () => { closeModals(); go(1); };
  function closeModals() { $$('.modal.open').forEach(m => m.classList.remove('open')); }
  $$('[data-close]').forEach(b => b.addEventListener('click', closeModals));
  $$('.modal').forEach(m => m.addEventListener('click', e => { if (e.target === m) closeModals(); }));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeModals(); $('#lb').classList.remove('open'); } });

  $('#restartBtn').onclick = () => { $$('.input').forEach(i => (i.value = '')); Object.keys(lead).forEach(k => delete lead[k]); go(1); };

  /* Cards "como funciona" aparecem ao rolar */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.2 });
  $$('.what-card').forEach((c, i) => { c.style.transitionDelay = (i * 90) + 'ms'; io.observe(c); });
})();
