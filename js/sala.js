/* Cartas de Selene — Sala da carta (página entregue depois da compra)
   Acesso: sala.html?k=CHAVE  → a chave decide se é a leitura essencial ou a completa.
   No config.js ficam só os "hashes" das chaves, então quem olhar o código não descobre o link. */
(async function () {
  const C = window.CONFIG || {}, S = C.sala || {};
  const CARTAS = window.SALA_CARTAS, PERG = window.SALA_PERGUNTAS, TX = window.SALA_CARTA;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const cap = s => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);
  const primeiro = s => cap(String(s || '').trim().split(/\s+/)[0] || '');
  const load = k => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const K_LEIT = 'cs_sala_leitura', K_ATUAL = 'carta_atual';
  const MAX_REFAZER = typeof S.refazer === 'number' ? S.refazer : 1;

  /* ─── Marca e suporte ─── */
  $$('.js-logo').forEach(el => (el.innerHTML = iconeSVG(LOGO)));
  $$('.js-brand').forEach(el => (el.textContent = C.marca || ''));
  if (S.emailSuporte) {
    $$('.js-suporte').forEach(a => { a.textContent = S.emailSuporte; a.href = 'mailto:' + S.emailSuporte; });
    $$('.js-suporte-wrap').forEach(e => (e.hidden = false));
  }
  if (C.pixelId) {
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', C.pixelId); fbq('track', 'PageView');
  }

  /* ─── Telas ─── */
  let atualTela = null;
  function go(id) {
    if (atualTela) $('#' + atualTela).classList.remove('active');
    atualTela = id; $('#' + id).classList.add('active'); window.scrollTo(0, 0);
  }
  function toast(msg) {
    const t = $('#toast'); t.textContent = msg; t.hidden = false;
    clearTimeout(toast._t); toast._t = setTimeout(() => (t.hidden = true), 2600);
  }

  /* Só no seu computador: ?reset=1 apaga a leitura salva para testar de novo do zero */
  if (['localhost', '127.0.0.1'].includes(location.hostname) && new URLSearchParams(location.search).has('reset')) {
    try { localStorage.removeItem(K_LEIT); } catch (e) {}
  }

  /* ─── Acesso pela chave do link ─── */
  async function sha256(t) {
    const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t));
    return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
  }
  async function nivelDoLink() {
    const k = (new URLSearchParams(location.search).get('k') || '').trim();
    if (!k || !window.crypto || !crypto.subtle) return null;
    const h = await sha256(k);
    if (h === S.hashCompleta) return 'completa';
    if (h === S.hashEssencial) return 'essencial';
    return null;
  }
  let L = load(K_LEIT) || {};
  const doLink = await nivelDoLink();
  if (doLink && !(L.nivel === 'completa' && doLink === 'essencial')) L.nivel = doLink; // completa vale mais
  if (!L.nivel) { go('s-acesso'); return; }
  save(K_LEIT, L);

  /* ─── Textos com nomes e gênero ─── */
  const gen = d => (d.g === 'f' ? { ele: 'ela', dele: 'dela', o: 'a' } : { ele: 'ele', dele: 'dele', o: 'o' });
  function fill(str, d) {
    const g = gen(d);
    return String(str)
      .replace(/\{P\}/g, d.p).replace(/\{U\}/g, d.u)
      .replace(/\{ele\}/g, g.ele).replace(/\{dele\}/g, g.dele).replace(/\{o\}/g, g.o);
  }
  function categoria(rel) {
    const r = String(rel || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
    if (/(^|\W)ex(\W|$)|ex-/.test(r)) return 'ex';
    if (/marid|espos|namorad|noiv|companheir|mulher|conjuge/.test(r)) return 'casal';
    if (/ficant|crush|rolo|peguet|contatinho|caso|affair|paquera/.test(r)) return 'rolo';
    if (/amig/.test(r)) return 'amizade';
    if (/mae|pai|irma|irmao|filh|tia|tio|prim|avo|famil|sogr/.test(r)) return 'familia';
    return 'outro';
  }
  function trechoSit(s) {
    s = String(s || '').replace(/\s+/g, ' ').replace(/["“”]/g, '').trim();
    if (s.length > 140) s = s.slice(0, 140).replace(/\s+\S*$/, '') + '…';
    return s;
  }
  const pick = (arr, seed, salto = 0) => arr[(seed + salto) % arr.length];

  /* Tendência da tiragem: 0 (energia fechada) a 4 (energia aberta) */
  function tendencia(t) {
    const sc = CARTAS[t[0]].a * 1.2 + CARTAS[t[1]].a + CARTAS[t[2]].a * 0.8;
    const nivel = sc <= -2.4 ? 0 : sc <= -0.8 ? 1 : sc < 0.8 ? 2 : sc < 3 ? 3 : 4;
    const pct = Math.max(6, Math.min(94, ((sc + 4.8) / 9.6) * 100));
    return { nivel, pct };
  }

  /* ─── Carta em 1ª pessoa (completa) ─── */
  function cartaCompleta(Lt) {
    const d = Lt.d, [c1, c2, c3] = Lt.t.map(i => CARTAS[i]), s = Lt.seed, f = x => esc(fill(x, d));
    const sit = trechoSit(d.sit);
    const ps = [
      f(pick(TX.aberturas, s)),
      f(c1.eu) + ' ' + f(c1.cala),
      sit ? esc(TX.situacao.replace('{SIT}', sit)) : '',
      f(TX.relacao[categoria(d.rel)]) + ' ' + f(c2.cala),
      f(c3.eu),
      esc(TX.pedido.replace('{CONS}', fill(c3.cons, d))),
      f(pick(TX.fechamentos, s, 1)),
    ].filter(Boolean);
    return '<p class="saud">Para ' + esc(d.u) + ',</p>' + ps.map(p => '<p>' + p + '</p>').join('') +
      '<p class="assina"><span>' + esc(pick(TX.assinaturas, s)) + '</span><b>' + esc(d.p) + '</b></p>' +
      '<p class="ps">' + f(pick(TX.ps, s, 1)) + '</p>';
  }
  /* ─── Carta da tiragem (essencial) ─── */
  function cartaEssencial(Lt) {
    const d = Lt.d, [c1, c2, c3] = Lt.t.map(i => CARTAS[i]), f = x => esc(fill(x, d));
    const sit = trechoSit(d.sit);
    return '<p class="saud">' + esc(d.u) + ',</p>' +
      '<p>A sua tiragem para ' + esc(d.p) + ' trouxe as cartas <b>' + c1.n + '</b>, <b>' + c2.n + '</b> e <b>' + c3.n + '</b>.</p>' +
      '<p>' + f(c1.s1) + '</p><p>' + f(c2.s2) + '</p>' +
      '<p>' + (sit ? 'Sobre o que você contou (“' + esc(sit) + '”), as cartas deixam um recado: ' : 'As cartas deixam um recado para você: ') +
      '“' + f(c3.cons) + '”</p>' +
      '<p>Que esta mensagem traga clareza para o seu coração.</p>' +
      '<p class="assina"><b>✦ ' + esc(C.marca || '') + '</b></p>';
  }

  const POS = p => ['O que ' + p + ' guarda', 'O que não foi dito', 'O caminho à frente'];
  const miniCarta = i => '<div class="mini"><span class="num">Nº ' + (i + 1) + '</span>' + iconeSVG(ICONES[i + 1]) + '<span class="nm">' + CARTAS[i].n + '</span></div>';
  const CAMINHO = {
    ex: 'Quando existe um passado entre duas pessoas, qualquer reaproximação precisa ser diferente do que foi.',
    casal: 'Em relações longas, pequenos gestos repetidos todos os dias dizem mais do que grandes promessas.',
    rolo: 'Em histórias que ainda não têm nome, deixar claro o que cada um quer evita muita dor.',
    amizade: 'Amizade se cuida com presença: uma mensagem simples pode reabrir o caminho.',
    familia: 'Em família, o primeiro passo raramente é sobre quem errou, e sim sobre quem quer paz.',
    outro: 'Seja qual for o nome dessa ligação, ela pede verdade e respeito ao seu tempo.',
  };
  const JUNTAS = [
    'uma energia mais fechada neste momento.',
    'uma energia que ainda se protege.',
    'uma energia em equilíbrio, entre sentir e se proteger.',
    'uma energia que está se abrindo.',
    'uma energia aberta e favorável.',
  ];
  const NA_PRATICA = [
    'Cuide de você primeiro e não se diminua esperando sinais.',
    'Dê tempo ao tempo e repare nas atitudes, não só nas palavras.',
    'Mantenha a porta aberta, mas continue vivendo a sua vida.',
    'Uma conversa sincera e sem cobrança pode fazer bem aos dois.',
    'Mostre o que sente com calma. O momento é favorável.',
  ];

  function extrasCompleta(Lt) {
    const d = Lt.d, t = Lt.t, f = x => esc(fill(x, d)), cs = t.map(i => CARTAS[i]);
    const tend = tendencia(t), perg = PERG[d.q] || PERG[0], pos = POS(d.p);
    const txtPos = [cs[0].s1, cs[1].s2, cs[2].s3];
    const g = CARTAS[Lt.g];
    return '' +
      '<section class="bloco"><p class="eyebrow">A resposta para a sua pergunta</p>' +
        '<p class="perg">' + esc(perg.q) + '</p>' +
        '<div class="tend"><p class="eyebrow">Tendência das cartas</p><p class="tend-r">' + esc(perg.r[tend.nivel]) + '</p>' +
        '<div class="barra"><i style="width:' + tend.pct.toFixed(0) + '%"></i></div><div class="barra-leg"><span>Energia fechada</span><span>Energia aberta</span></div></div>' +
        '<p>A carta <b>' + cs[0].n + '</b>, no lugar do que ' + esc(d.p) + ' guarda, fala de ' + cs[0].k + '. Já <b>' + cs[1].n + '</b>, no que não foi dito, fala de ' + cs[1].k + '. Juntas, elas mostram ' + JUNTAS[tend.nivel] + '</p>' +
        '<p><b class="ouro">Na prática:</b> ' + esc(NA_PRATICA[tend.nivel]) + '</p></section>' +
      '<section class="bloco"><p class="eyebrow">A sua tiragem</p><h3>As cartas que você escolheu</h3>' +
        t.map((i, k) => '<div class="carta-linha">' + miniCarta(i) + '<div><p class="eyebrow">' + esc(pos[k]) + '</p><h4>' + cs[k].n + '</h4>' +
          '<p>A carta ' + cs[k].n + ' fala de ' + cs[k].k + '. ' + f(txtPos[k]) + '</p></div></div>').join('') +
      '</section>' +
      '<section class="bloco"><p class="eyebrow">Direcionamento final</p><h3>O caminho que as cartas mostram</h3>' +
        '<p>' + esc(CAMINHO[categoria(d.rel)]) + ' A carta ' + cs[2].n + ' fecha a sua tiragem pedindo atenção a ' + cs[2].k + '.</p>' +
        '<p><b class="ouro">Conselho da tiragem:</b> ' + f(cs[2].cons) + '</p></section>' +
      '<section class="bloco"><p class="eyebrow">Bônus 1</p><h3>Ritual da vela e da água</h3><ol class="ritual">' +
        window.SALA_RITUAL.map(x => '<li>' + f(x) + '</li>').join('') + '</ol></section>' +
      '<section class="bloco"><p class="eyebrow">Bônus 2</p><h3>Sua frase para os próximos dias</h3>' +
        '<blockquote>' + esc(pick(window.SALA_AFIRMACOES, Lt.seed)) + '</blockquote>' +
        '<p class="muted small">Leia ao acordar, de preferência em voz alta.</p></section>' +
      '<section class="bloco"><p class="eyebrow">Bônus 3</p><h3>Sua carta guardiã</h3>' +
        '<div class="carta-linha">' + miniCarta(Lt.g) + '<div><h4>' + g.n + '</h4><p>Nos próximos 7 dias, a carta ' + g.n + ' caminha com você, trazendo ' + g.k + '. ' + f(g.cons) + '</p></div></div></section>';
  }
  function extrasEssencial(Lt) {
    const d = Lt.d, pos = POS(d.p);
    const link = S.upgradeCheckout || C.checkoutCompleta || '';
    const preco = S.upgradeCheckout ? S.upgradePreco : C.precoCompleta;
    let h = '<section class="bloco aviso-essencial"><p class="eyebrow">Leitura essencial</p>' +
      '<h3>Esta é a sua leitura essencial</h3>' +
      '<p>Ela traz a mensagem da sua tiragem em forma de carta. A <b>interpretação de cada uma das 3 cartas</b>, a resposta para a pergunta do seu coração e o conselho prático da tiragem fazem parte da <b>leitura completa</b>.</p>' +
      (link ? '<a class="btn full" href="' + esc(link) + '">✦ Quero a leitura completa' + (preco ? ' · R$ ' + esc(preco) : '') + ' ✦</a>' : '') +
      '</section>';
    h += '<section class="bloco"><p class="eyebrow">A sua tiragem</p><h3>As cartas que você escolheu</h3><div class="trio">' +
      Lt.t.map((i, k) => '<div><p class="eyebrow">' + esc(pos[k]) + '</p>' + miniCarta(i) + '<p class="kw">' + CARTAS[i].k + '</p></div>').join('') + '</div></section>';
    return h;
  }

  /* ─── Mostrar a leitura pronta ─── */
  function mostrarLeitura() {
    const d = L.d;
    $$('.js-u').forEach(e => (e.textContent = d.u));
    try { $$('.js-data').forEach(e => (e.textContent = new Date(L.data).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' }))); } catch (e) {}
    $('#papel').innerHTML = L.nivel === 'completa' ? cartaCompleta(L) : cartaEssencial(L);
    $('#extras').innerHTML = L.nivel === 'completa' ? extrasCompleta(L) : extrasEssencial(L);
    const feitas = L.refeitas || 0, restam = MAX_REFAZER - feitas;
    $('#refazerBox').hidden = restam <= 0;
    $('#refazerTxt').textContent = 'Leitura ' + (feitas + 1) + ' de ' + (MAX_REFAZER + 1) + '. Digitou alguma informação errada? Você pode refazer a leitura mais ' + restam + (restam === 1 ? ' vez.' : ' vezes.');
    go('s-leitura');
  }

  /* ─── Formulário ─── */
  $('#f-perg').hidden = L.nivel !== 'completa'; // a pergunta só é respondida na leitura completa
  $('#perg').innerHTML = '<option value="">Escolha uma pergunta</option>' + PERG.map((p, i) => '<option value="' + i + '">' + esc(p.q) + '</option>').join('');
  let genero = '';
  $$('#genero button').forEach(b => b.addEventListener('click', () => {
    genero = b.dataset.v; $$('#genero button').forEach(x => x.classList.toggle('on', x === b)); $('#f-genero').classList.remove('bad');
  }));
  $$('.input').forEach(i => i.addEventListener('input', () => i.closest('.field').classList.remove('bad')));

  const prev = load(K_ATUAL) || {};
  let usarCartasDoSite = false;
  function preencher(base, deSite) {
    if (base.u || base.nome) $('#nome').value = base.u || base.nome || '';
    if (base.p || base.pessoa) $('#pessoa').value = base.p || base.pessoa || '';
    if (base.rel) $('#rel').value = base.rel;
    if (base.sit) $('#sit').value = base.sit;
    if (base.q != null && base.q !== '') $('#perg').value = String(base.q);
    if (base.g) { genero = base.g; $$('#genero button').forEach(x => x.classList.toggle('on', x.dataset.v === base.g)); }
    $('.js-prefill-note').hidden = !deSite;
  }

  let tiragem = [];
  function iniciar(refazendo) {
    if (refazendo) { preencher(L.d || {}, false); usarCartasDoSite = false; }
    else {
      const temSite = !!(prev.nome || prev.pessoa);
      preencher(prev, temSite);
      usarCartasDoSite = Array.isArray(prev.tiragem) && prev.tiragem.length === 3 && prev.tiragem.every(n => n >= 0 && n < 36);
    }
    go(refazendo ? 's-dados' : 's-boas');
  }
  $('#goDados').onclick = () => { go('s-dados'); setTimeout(() => { const v = $$('#s-dados .input').find(i => !i.value); v && v.focus({ preventScroll: true }); }, 300); };

  $('#goRespira').onclick = () => {
    const regras = [
      ['f-nome', () => $('#nome').value.trim().length >= 2],
      ['f-pessoa', () => $('#pessoa').value.trim().length >= 2],
      ['f-genero', () => !!genero],
      ['f-rel', () => $('#rel').value.trim().length >= 2],
      ['f-perg', () => L.nivel !== 'completa' || $('#perg').value !== ''],
      ['f-sit', () => $('#sit').value.trim().length >= 5],
    ];
    let ok = true, primeiroRuim = null;
    regras.forEach(([id, fn]) => { const bom = fn(); $('#' + id).classList.toggle('bad', !bom); if (!bom && !primeiroRuim) primeiroRuim = $('#' + id); ok = ok && bom; });
    if (!ok) { primeiroRuim.scrollIntoView({ block: 'center', behavior: 'smooth' }); return; }
    L.d = { u: primeiro($('#nome').value), p: primeiro($('#pessoa').value), g: genero, rel: $('#rel').value.trim(), q: $('#perg').value === '' ? 0 : +$('#perg').value, sit: $('#sit').value.trim() };
    respirar();
  };

  /* ─── Respiração ─── */
  function respirar() {
    $$('.js-p').forEach(e => (e.textContent = L.d.p));
    go('s-respira');
    const btn = $('#goCartas'), ball = $('.breath'), txt = $('#breathTxt'), dots = $$('.breath-dots i');
    btn.disabled = true; dots.forEach(x => x.classList.remove('on'));
    let ciclo = 0;
    const passo = () => {
      ball.classList.add('in'); txt.textContent = 'Inspire…';
      setTimeout(() => {
        ball.classList.remove('in'); txt.textContent = 'Solte…';
        setTimeout(() => { dots[ciclo].classList.add('on'); ciclo++; if (ciclo < 3) passo(); else { txt.textContent = 'Pronto'; btn.disabled = false; } }, 3000);
      }, 3000);
    };
    clearTimeout(respirar._t); respirar._t = setTimeout(passo, 400);
  }
  $('#goCartas').onclick = () => { go('s-cartas'); usarCartasDoSite ? revelar(prev.tiragem, true) : embaralhar(); };

  /* ─── Embaralhar, escolher e revelar ─── */
  const back = () => '<svg viewBox="0 0 60 96" preserveAspectRatio="none" aria-hidden="true"><use href="#cardBack"/></svg>';
  const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  function embaralhar() {
    tiragem = [];
    $('#pickPhase').hidden = false; $('#revealPhase').hidden = true;
    const deck = $('#deck'); deck.hidden = false; deck.innerHTML = '';
    for (let i = 0; i < 5; i++) { const c = document.createElement('div'); c.className = 'dc'; c.style.animationDelay = (i * 0.09) + 's'; c.innerHTML = back(); deck.appendChild(c); }
    $('#pickGrid').hidden = true; $('#pickCounter').hidden = true;
    $('#pickEyebrow').textContent = 'Misturando as 36 cartas';
    $('#pickTitle').innerHTML = 'As cartas estão se movendo com a sua <em>energia</em>';
    const m = $('#shuffleMsg'); m.hidden = false; m.textContent = 'Mantenha ' + L.d.p + ' no pensamento…';
    setTimeout(() => {
      deck.hidden = true; m.hidden = true;
      $('#pickEyebrow').textContent = 'Hora de escolher';
      $('#pickTitle').innerHTML = 'Toque nas <em>3 cartas</em> que chamarem por você';
      const g = $('#pickGrid'); g.innerHTML = ''; g.hidden = false;
      const c = $('#pickCounter'); c.hidden = false; c.textContent = '0 de 3 escolhidas';
      shuffle(CARTAS.map((_, i) => i)).slice(0, 12).forEach((n, i) => {
        const b = document.createElement('button'); b.type = 'button'; b.className = 'pick';
        b.style.animationDelay = (i * 0.06) + 's'; b.setAttribute('aria-label', 'Carta virada ' + (i + 1)); b.innerHTML = back();
        b.onclick = () => {
          if (b.classList.contains('sel') || tiragem.length >= 3) return;
          tiragem.push(n); b.classList.add('sel');
          b.insertAdjacentHTML('beforeend', '<span class="badge-n">' + tiragem.length + '</span>');
          c.textContent = tiragem.length + ' de 3 escolhidas';
          if (tiragem.length === 3) { $$('.pick:not(.sel)').forEach(x => x.classList.add('dim')); setTimeout(() => revelar(tiragem, false), 900); }
        };
        g.appendChild(b);
      });
    }, 3600);
  }
  function revelar(t, jaEscolhidas) {
    tiragem = t.slice(0, 3);
    $('#pickPhase').hidden = true; $('#revealPhase').hidden = false;
    $('#revealEyebrow').textContent = jaEscolhidas ? 'As 3 cartas que você escolheu estavam guardadas' : 'As cartas falaram';
    const pos = POS(L.d.p);
    $('#spread').innerHTML = tiragem.map((n, i) =>
      '<div class="slot"><div class="pos">' + esc(pos[i]) + '</div><div class="flip"><div class="flip-in">' +
      '<div class="face">' + back() + '</div>' +
      '<div class="face front"><span class="num">Nº ' + (n + 1) + '</span><span class="sym">' + iconeSVG(ICONES[n + 1]) + '</span><span class="nm">' + CARTAS[n].n + '</span></div>' +
      '</div></div><p class="kw">' + CARTAS[n].k + '</p></div>').join('');
    $$('#spread .flip').forEach((f, i) => setTimeout(() => f.classList.add('open'), 500 + i * 900));
    const b = $('#goLeitura'); b.style.opacity = 0; b.style.pointerEvents = 'none';
    setTimeout(() => { b.style.opacity = 1; b.style.pointerEvents = 'auto'; }, 3400);
  }
  $('#goLeitura').onclick = () => {
    const resto = CARTAS.map((_, i) => i).filter(i => !tiragem.includes(i));
    const refazendo = !!L.t;
    L.t = tiragem.slice(); L.g = resto[Math.floor(Math.random() * resto.length)];
    L.seed = Math.floor(Math.random() * 1000); L.data = new Date().toISOString();
    if (refazendo) L.refeitas = (L.refeitas || 0) + 1;
    save(K_LEIT, L);
    try { if (window.fbq) fbq('track', 'ViewContent', { content_name: 'Carta lida (' + L.nivel + ')' }); } catch (e) {}
    mostrarLeitura();
  };

  /* ─── Ações da leitura ─── */
  $('#btnCopiar').onclick = async () => {
    const txt = $('#papel').innerText.trim();
    try { await navigator.clipboard.writeText(txt); toast('Carta copiada ✓'); }
    catch (e) {
      const ta = document.createElement('textarea'); ta.value = txt; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); toast('Carta copiada ✓'); } catch (e2) { toast('Não foi possível copiar'); }
      ta.remove();
    }
  };
  $('#btnPdf').onclick = () => window.print();
  $('#btnRefazer').onclick = () => {
    if ((L.refeitas || 0) >= MAX_REFAZER) return;
    const b = $('#btnRefazer');
    if (!b.dataset.confirma) { // pede um segundo toque para confirmar
      b.dataset.confirma = '1'; b.textContent = 'Toque de novo para refazer (a carta atual será trocada)';
      setTimeout(() => { delete b.dataset.confirma; b.textContent = 'Refazer minha leitura'; }, 5000);
      return;
    }
    delete b.dataset.confirma; b.textContent = 'Refazer minha leitura';
    iniciar(true); go('s-dados');
  };

  /* ─── Começo ─── */
  if (L.d && L.t) mostrarLeitura();
  else iniciar(false);
})();
