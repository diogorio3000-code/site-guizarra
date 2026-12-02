/* Guizarra Seguros — interações */
(function () {
  'use strict';

  var WA = '5521999774736';        // WhatsApp dos seguros
  var WA_SAUDE = '5521999242882';  // WhatsApp do plano de saúde
  var MSG_SAUDE = 'Olá! Vim do site da Guizarra Corretora e quero saber mais sobre plano de saúde.';
  var MSG_GERAL = 'Olá! Vim do site e quero saber mais sobre seguros.';
  function msgSeguro(tipo) { return 'Olá! Vim do site e quero saber mais sobre seguro de ' + tipo + '.'; }
  function msgSobre(assunto) { return 'Olá! Vim do site e quero saber mais sobre ' + assunto + '.'; }

  // Mensagem de WhatsApp de cada produto (e da variação escolhida, se houver)
  function isSaude(p, v) { return p && p.id === 'saude' && v !== 'Odontológico'; }
  function msgFor(p, v) {
    if (!p) return MSG_GERAL;
    if (isSaude(p, v)) return MSG_SAUDE;
    if (p.id === 'saude') return msgSobre('plano odontológico');
    var extra = v ? ' (' + v + ')' : '';
    return p.s ? msgSeguro(p.s + extra) : msgSobre(p.a + extra);
  }
  function waProduto(p, v, extra) {
    return 'https://wa.me/' + (isSaude(p, v) ? WA_SAUDE : WA) + '?text=' + encodeURIComponent(msgFor(p, v) + (extra || ''));
  }
  var ICON = 'https://cdn.jsdelivr.net/gh/microsoft/fluentui-emoji@main/assets/';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('js');

  function icon(name) {
    var file = name.toLowerCase().replace(/ /g, '_');
    return ICON + encodeURIComponent(name) + '/3D/' + file + '_3d.png';
  }
  function waLink(text) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(text); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }

  /* ---------- dados ---------- */
  // g: 'pf' (para você) ou 'pj' (para sua empresa) · t: cor do card · s: "seguro de ___" · a: outro assunto
  // v: variações (perfis) que ficam dentro do produto · k: palavras extras para a busca
  var GROUPS = [
    { id: 'pf', name: 'Para você' },
    { id: 'pj', name: 'Para sua empresa' }
  ];

  var P = [
    // para você
    { id: 'auto', g: 'pf', t: 'auto', n: 'Seguro Auto', i: 'Automobile', s: 'auto', vl: 'Perfis',
      d: 'Seu carro protegido, com as coberturas certas para o seu perfil.',
      v: ['Jovem', 'Mulher', 'Sênior', 'Premium', 'Táxi', 'Carro por assinatura e seminovos'],
      k: 'carro veiculo veículo automovel automóvel taxista assinatura seminovo' },
    { id: 'residencial', g: 'pf', t: 'casa', n: 'Seguro Residencial', i: 'House with garden', s: 'residência', vl: 'Planos',
      d: 'Sua casa ou apartamento protegidos contra imprevistos.',
      v: ['Habitual', 'Apartamento', 'Veraneio (casa de praia ou de campo)', 'Premium', 'Fácil'],
      k: 'casa lar residencia moradia praia campo' },
    { id: 'vida', g: 'pf', t: 'vida', n: 'Seguro de Vida', i: 'Red heart', s: 'vida', vl: 'Planos',
      d: 'Tranquilidade para a sua família se algo acontecer com você.',
      v: ['Vida', 'Vida On', 'Individual', 'Mais Mulher'], k: 'familia família morte' },
    { id: 'ap', g: 'pf', t: 'vida', n: 'Acidentes Pessoais', i: 'Adhesive bandage', s: 'acidentes pessoais', vl: 'Planos',
      d: 'Indenização em caso de acidente, para você ou para os alunos da sua escola.',
      v: ['Prazo Curto', 'Plus', 'Escolar'], k: 'acidente ap aluno escola' },
    { id: 'viagem', g: 'pf', t: 'viagem', n: 'Seguro Viagem', i: 'Airplane', s: 'viagem',
      d: 'Viaje tranquilo, no Brasil ou no exterior.', v: [], k: 'ferias férias exterior internacional intercambio intercâmbio' },
    { id: 'portateis', g: 'pf', t: 'portateis', n: 'Equipamentos Portáteis', i: 'Mobile phone', s: 'equipamentos portáteis', vl: 'Equipamentos',
      d: 'Reposição do aparelho em caso de roubo ou dano.',
      v: ['Celular', 'Notebook', 'Tablet', 'Câmera', 'Filmadora'], k: 'smartphone iphone telefone laptop ipad camera fotografica eletronico eletrônico' },
    { id: 'saude', g: 'pf', t: 'vida', n: 'Saúde e Odonto', i: 'Stethoscope', vl: 'Planos',
      d: 'Planos de saúde e odontológicos para você e a sua família.',
      v: ['Plano de Saúde', 'Odontológico'], k: 'saude medico médico dentista dente odonto convenio convênio' },
    { id: 'pet', g: 'pf', t: 'servicos', n: 'Plano de Saúde Pet', i: 'Dog face', a: 'plano de saúde para pets',
      d: 'Consultas e cuidados para o seu cachorro ou gato.', v: [], k: 'pet cachorro cao cão gato animal veterinario veterinário' },
    { id: 'previdencia', g: 'pf', t: 'servicos', n: 'Previdência', i: 'Chart increasing', a: 'previdência', vl: 'Planos',
      d: 'Guarde dinheiro hoje para a aposentadoria ou para o futuro dos seus filhos.',
      v: ['Previdência', 'Previdência para Crianças'], k: 'aposentadoria pgbl vgbl filho criança crianca futuro' },
    { id: 'aluguel', g: 'pf', t: 'casa', n: 'Seguro Aluguel', i: 'Key', s: 'aluguel', vl: 'Opções',
      d: 'Alugue um imóvel sem precisar de fiador.',
      v: ['Fiança Locatícia', 'Título de Capitalização para Aluguel', 'Seguro Imobiliária'], k: 'fiador fianca fiança locacao locação capitalizacao imobiliaria inquilino' },
    { id: 'consorcio', g: 'pf', t: 'servicos', n: 'Consórcio', i: 'Coin', a: 'consórcio', vl: 'Tipos',
      d: 'Planeje a compra do carro ou do imóvel sem pagar juros.',
      v: ['Veículo', 'Imóvel'], k: 'carta de credito carro casa apartamento' },
    { id: 'credito', g: 'pf', t: 'servicos', n: 'Crédito e Financiamento', i: 'Money bag', a: 'crédito e financiamento', vl: 'Opções',
      d: 'Crédito para comprar o carro, reforçar o caixa ou organizar as contas.',
      v: ['Financiamento de Veículos', 'Empréstimo com Garantia de Veículo', 'Crédito Consignado', 'Capital de Giro'], k: 'emprestimo empréstimo financiar dinheiro credito' },
    // para sua empresa
    { id: 'ramos', g: 'pj', t: 'empresa', n: 'Seguro Empresarial por segmento', i: 'Briefcase', s: 'empresa', vl: 'Ramos',
      d: 'Proteção para o seu negócio, com coberturas pensadas para o seu ramo.',
      v: ['Concessionárias', 'Escolas', 'Academias', 'Bares e Restaurantes', 'Clínicas e Consultórios', 'Petshops e Veterinárias', 'Estética e Beleza', 'Hotéis e Pousadas', 'Perfumarias'],
      k: 'empresarial empresa negocio negócio loja comercio comércio escritorio' },
    { id: 'condominio', g: 'pj', t: 'casa', n: 'Seguro Condomínio', i: 'Office building', s: 'condomínio',
      d: 'Proteção para o prédio, as áreas comuns e quem trabalha no condomínio.', v: [], k: 'predio prédio sindico síndico' },
    { id: 'vidagrupo', g: 'pj', t: 'vida', n: 'Vida em Grupo e Benefícios', i: 'Handshake', a: 'vida em grupo e benefícios', vl: 'Opções',
      d: 'Seguro de vida e benefícios para quem trabalha na sua empresa.',
      v: ['Vida Empresarial', 'Vida em Grupo', 'Convenções Coletivas', 'Saúde Ocupacional'], k: 'funcionario funcionário colaborador beneficio' },
    { id: 'frota', g: 'pj', t: 'auto', n: 'Frota e Caminhão', i: 'Delivery truck', s: 'frota e caminhão', vl: 'Opções',
      d: 'Seguro para os veículos da empresa e para caminhões.',
      v: ['Auto Empresarial', 'Seguro Caminhão'], k: 'frota caminhao caminhão carro empresa veiculo' },
    { id: 'transportes', g: 'pj', t: 'viagem', n: 'Transportes', i: 'Ship', s: 'transportes', vl: 'Modalidades',
      d: 'A carga da sua empresa protegida no Brasil e no exterior.',
      v: ['Nacional', 'Embarcador', 'Internacional'], k: 'carga mercadoria importacao importação exportacao exportação frete' },
    { id: 'garantia', g: 'pj', t: 'empresa', n: 'Seguro Garantia', i: 'Classical building', s: 'garantia',
      d: 'Garante o cumprimento de contratos e licitações.', v: [], k: 'licitacao licitação contrato obra' },
    { id: 'maquinas', g: 'pj', t: 'portateis', n: 'Máquinas e Equipamentos', i: 'Gear', s: 'máquinas e equipamentos',
      d: 'Proteção para as máquinas e os equipamentos da sua operação.', v: [], k: 'maquina máquina equipamento industria indústria' },
    { id: 'eventos', g: 'pj', t: 'casa', n: 'Seguro Eventos', i: 'Party popper', s: 'eventos',
      d: 'Para o seu evento acontecer sem susto.', v: [], k: 'festa show casamento feira' },
    { id: 'agro', g: 'pj', t: 'agro', n: 'Agronegócio', i: 'Ear of corn', s: 'agronegócio', vl: 'Culturas',
      d: 'Proteção para a produção de grãos, frutas e hortaliças.',
      v: ['Grãos', 'Pomar', 'Horta'], k: 'agro lavoura fazenda milho soja trigo fruta granizo rural' }
  ];
  function byId(id) { for (var k = 0; k < P.length; k++) if (P[k].id === id) return P[k]; }
  function byName(n) { for (var k = 0; k < P.length; k++) if (P[k].n === n) return P[k]; }

  var PHONES = [
    { n: 'Porto Seguro Auto', rows: [['SAC', '0800 727 2766'], ['Sinistro', '333-PORTO', 'Grande SP e Rio'], ['Sinistro', '4004-PORTO', 'Capitais'], ['Sinistro', '0800 727 0800', 'Demais localidades']] },
    { n: 'Porto Ramos Elementares', note: 'Residência, empresa, condomínio e outros', rows: [['SAC', '0800 727 2765'], ['Sinistro', '3366-3110', 'SP'], ['Sinistro', '0800 727 8118']] },
    { n: 'Porto Aluguel', rows: [['SAC', '0800 727 2748'], ['Sinistro', '3258-4835', 'SP'], ['Sinistro', '0800 727 0901']] },
    { n: 'Porto Transportes', rows: [['SAC', '0800 727 2761'], ['Sinistro', '3366-8080', 'SP'], ['Sinistro', '0800 727 2755']] },
    { n: 'Porto Vida e Previdência', rows: [['SAC', '0800 727 2746'], ['Atendimento', '3366-3377', 'SP'], ['Atendimento', '0800 727 9393']] },
    { n: 'Portoseg Crédito e Financiamento', rows: [['SAC', '0800 727 2745'], ['Atendimento', '3366-6066', 'SP']] },
    { n: 'Porto Consórcio', rows: [['SAC', '0800 727 2743'], ['Atendimento', '3366-3006', 'SP'], ['Atendimento', '0800 721 3006']] },
    { n: 'Porto Saúde e Odonto', rows: [['SAC', '0800 727 2762'], ['Atendimento', '3366-3003', 'SP'], ['Atendimento', '0800 727 2800']] },
    { n: 'Azul Seguros', rows: [['SAC', '0800 703 1280'], ['Atendimento', '4004-3700', 'Capitais'], ['Atendimento', '0800 703 0203']] }
  ];

  /* ---------- toast ---------- */
  var toastEl = document.querySelector('[data-toast]'), toastT;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    clearTimeout(toastT);
    toastT = setTimeout(function () { toastEl.classList.remove('is-on'); }, 2200);
  }

  /* ---------- links de WhatsApp com mensagem ---------- */
  document.querySelectorAll('[data-wa]').forEach(function (a) { a.href = waLink(a.getAttribute('data-wa')); });

  /* ---------- tema: sempre abre no claro; o botão troca só durante a visita ---------- */
  var themeBtn = document.querySelector('[data-theme-toggle]');
  try { localStorage.removeItem('gz-theme'); } catch (e) {}
  function isDark() { return document.documentElement.dataset.theme === 'dark'; }
  function syncTheme() {
    var d = isDark();
    themeBtn.setAttribute('aria-pressed', String(d));
    themeBtn.setAttribute('aria-label', d ? 'Ativar modo claro' : 'Ativar modo escuro');
  }
  syncTheme();
  themeBtn.addEventListener('click', function () {
    document.documentElement.dataset.theme = isDark() ? 'light' : 'dark';
    syncTheme();
  });

  /* ---------- menu mobile ---------- */
  var menuBtn = document.querySelector('[data-menu]'), menu = document.getElementById('menu');
  function closeMenu() { menu.hidden = true; menuBtn.setAttribute('aria-expanded', 'false'); menuBtn.setAttribute('aria-label', 'Abrir menu'); }
  menuBtn.addEventListener('click', function () {
    var open = menu.hidden;
    menu.hidden = !open;
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) closeMenu(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !menu.hidden) { closeMenu(); menuBtn.focus(); } });

  /* ---------- contadores ---------- */
  document.querySelectorAll('[data-count-products]').forEach(function (el) { el.setAttribute('data-count', P.length); el.textContent = P.length; });
  function countUp(el) {
    var end = +el.getAttribute('data-count'); if (!end || reduce) { el.textContent = end || el.textContent; return; }
    var t0 = null, dur = 1100;
    function step(t) {
      if (!t0) t0 = t;
      var p = Math.min((t - t0) / dur, 1), e = 1 - Math.pow(1 - p, 4);
      el.textContent = Math.round(end * e);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* ---------- produtos: abas + busca + cards ---------- */
  var bento = document.querySelector('[data-bento]'), chipsEl = document.querySelector('[data-chips]');
  var searchIn = document.querySelector('[data-product-search]'), searchInfo = document.querySelector('[data-product-info]');
  var current = 'pf';
  var arrowSVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13m-5-6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  function norm(s) { return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }

  chipsEl.innerHTML = GROUPS.map(function (g) {
    var n = P.filter(function (p) { return p.g === g.id; }).length;
    return '<button type="button" class="chip" data-filter="' + g.id + '" aria-pressed="' + (g.id === current) + '">' + esc(g.name) + ' <span class="chip__n">' + n + '</span></button>';
  }).join('');

  // busca: todas as palavras precisam aparecer no produto; uma variação que case é destacada
  function search(q) {
    var words = norm(q).split(/\s+/).filter(Boolean), out = [];
    P.forEach(function (p) {
      var hay = norm([p.n, p.d, p.k || '', GROUPS[p.g === 'pf' ? 0 : 1].name].concat(p.v).join(' '));
      if (!words.every(function (w) { return hay.indexOf(w) > -1; })) return;
      var hit = null, best = 0;
      p.v.forEach(function (v) {
        var nv = norm(v), score = words.filter(function (w) { return nv.indexOf(w) > -1; }).length;
        if (score > best) { best = score; hit = v; }
      });
      out.push({ p: p, hit: hit });
    });
    return out;
  }

  function cardHTML(p, hit, idx) {
    var big = p.big && !hit;
    var opts = p.v.length
      ? '<p class="card__vars">' + (hit ? 'Inclui <mark>' + esc(hit) + '</mark>' : p.v.length + ' ' + esc((p.vl || 'opções').toLowerCase())) + '</p>'
      : '';
    return '<article class="card' + (big ? ' card--big' : '') + '" data-cat="' + p.t + '" style="--i:' + Math.min(idx, 16) + '">' +
      '<img class="card__icon" src="' + icon(p.i) + '" alt="" width="96" height="96" loading="lazy" decoding="async">' +
      '<h3>' + esc(p.n) + '</h3>' +
      '<p>' + esc(p.d) + '</p>' + opts +
      '<div class="card__cta">' +
      '<a href="' + waProduto(p, hit) + '" target="_blank" rel="noopener">Solicite uma cotação ' + arrowSVG + '</a>' +
      (p.v.length ? '<button type="button" class="card__more" data-open="' + p.id + '"' + (hit ? ' data-pick="' + esc(hit) + '"' : '') + '>Ver ' + esc((p.vl || 'opções').toLowerCase()) + '</button>' : '') +
      '</div></article>';
  }

  function renderProducts() {
    var q = searchIn.value.trim(), list;
    if (q) {
      list = search(q);
      searchInfo.textContent = list.length
        ? list.length + (list.length === 1 ? ' produto encontrado' : ' produtos encontrados') + ' para “' + q + '”.'
        : 'Nada encontrado para “' + q + '”. Tente “auto”, “celular” ou “condomínio”, ou fale com a gente no WhatsApp.';
      searchInfo.hidden = false;
    } else {
      list = P.filter(function (p) { return p.g === current; }).map(function (p) { return { p: p, hit: null }; });
      searchInfo.hidden = true;
    }
    chipsEl.querySelectorAll('.chip').forEach(function (b) { b.setAttribute('aria-pressed', String(!q && b.getAttribute('data-filter') === current)); });
    bento.innerHTML = list.map(function (r, idx) { return cardHTML(r.p, r.hit, idx); }).join('');
  }
  function setFilter(id) {
    current = id;
    searchIn.value = '';
    renderProducts();
  }
  chipsEl.addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (b) setFilter(b.getAttribute('data-filter')); });
  var searchT;
  searchIn.addEventListener('input', function () { clearTimeout(searchT); searchT = setTimeout(renderProducts, 120); });
  renderProducts();

  /* ---------- página do produto (janela com as variações) ---------- */
  var dlg = document.querySelector('[data-product-dialog]');
  var dlgBody = dlg.querySelector('[data-dialog-body]');
  var lastOpener = null;
  function openProduct(id, pick) {
    var p = byId(id); if (!p) return;
    var chosen = pick || null;
    function draw() {
      dlgBody.innerHTML =
        '<img class="pd__icon" src="' + icon(p.i) + '" alt="" width="96" height="96">' +
        '<p class="pd__group">' + esc(p.g === 'pf' ? 'Para você' : 'Para sua empresa') + '</p>' +
        '<h2 class="pd__title" id="pd-title">' + esc(p.n) + '</h2>' +
        '<p class="pd__desc">' + esc(p.d) + '</p>' +
        '<h3 class="pd__label" id="pd-vars">' + esc(p.vl || 'Opções') + '</h3>' +
        '<p class="pd__hint">Toque numa opção para incluir na cotação.</p>' +
        '<div class="pd__vars" role="group" aria-labelledby="pd-vars">' + p.v.map(function (v) {
          return '<button type="button" class="pd__var" aria-pressed="' + (v === chosen) + '" data-var="' + esc(v) + '">' + esc(v) + '</button>';
        }).join('') + '</div>' +
        '<a class="btn btn--primary btn--lg mag pd__cta" href="' + waProduto(p, chosen) + '" target="_blank" rel="noopener"><span>Solicite uma cotação' + (chosen ? ': ' + esc(chosen) : '') + '</span>' + arrowSVG.replace('<svg', '<svg class="arrow"') + '</a>';
      bindMagnet(dlgBody.querySelectorAll('.mag'));
    }
    draw();
    dlgBody.onclick = function (e) {
      var b = e.target.closest('[data-var]'); if (!b) return;
      var v = b.getAttribute('data-var');
      chosen = chosen === v ? null : v;
      draw();
      var again = dlgBody.querySelector('[data-var="' + v.replace(/"/g, '\\"') + '"]'); if (again) again.focus();
    };
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
    document.documentElement.classList.add('has-dialog');
  }
  function closeProduct() {
    if (dlg.open) { if (typeof dlg.close === 'function') dlg.close(); else dlg.removeAttribute('open'); }
  }
  dlg.addEventListener('close', function () {
    document.documentElement.classList.remove('has-dialog');
    if (lastOpener) lastOpener.focus();
  });
  dlg.querySelector('[data-dialog-close]').addEventListener('click', closeProduct);
  dlg.addEventListener('click', function (e) { if (e.target === dlg) closeProduct(); });
  bento.addEventListener('click', function (e) {
    var b = e.target.closest('[data-open]'); if (!b) return;
    lastOpener = b;
    openProduct(b.getAttribute('data-open'), b.getAttribute('data-pick'));
  });

  /* ---------- quiz ---------- */
  var quizRes = document.querySelector('[data-quiz-result]');
  var QUIZ = {
    auto: { what: 'o seu carro', main: 'auto', more: ['credito', 'consorcio'] },
    casa: { what: 'a sua casa', main: 'residencial', more: ['aluguel', 'consorcio'] },
    vida: { what: 'você e a sua família', main: 'vida', more: ['ap', 'saude', 'previdencia'] },
    viagem: { what: 'a sua viagem', main: 'viagem', more: ['ap'] },
    portateis: { what: 'o seu celular e eletrônicos', main: 'portateis', more: [] },
    empresa: { what: 'a sua empresa', main: 'ramos', more: ['vidagrupo', 'frota', 'condominio'] }
  };
  document.querySelectorAll('.opt').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var q = QUIZ[btn.getAttribute('data-cat')], p = byId(q.main);
      document.querySelectorAll('.opt').forEach(function (o) { o.setAttribute('aria-pressed', String(o === btn)); });
      var tags = p.v.length ? p.v : [];
      quizRes.hidden = false;
      quizRes.innerHTML =
        '<h3>Para proteger ' + esc(q.what) + ', indicamos: ' + esc(p.n) + '.</h3>' +
        (tags.length ? '<ul class="quiz__list">' + tags.slice(0, 6).map(function (v) { return '<li>' + esc(v) + '</li>'; }).join('') + (tags.length > 6 ? '<li>+' + (tags.length - 6) + '</li>' : '') + '</ul>' : '') +
        (q.more.length ? '<p class="quiz__more">Também combina: ' + q.more.map(function (id) { return esc(byId(id).n); }).join(', ') + '.</p>' : '') +
        '<div class="quiz__actions">' +
        '<a class="btn btn--primary mag" href="' + waProduto(p) + '" target="_blank" rel="noopener"><span>Solicite uma cotação</span>' + arrowSVG.replace('<svg', '<svg class="arrow"') + '</a>' +
        '<button type="button" class="link" data-see="' + p.g + '">Ver produtos ' + (p.g === 'pf' ? 'para você' : 'para sua empresa') + '</button>' +
        '</div>';
      bindMagnet(quizRes.querySelectorAll('.mag'));
    });
  });
  quizRes.addEventListener('click', function (e) {
    var b = e.target.closest('[data-see]'); if (!b) return;
    setFilter(b.getAttribute('data-see'));
    document.getElementById('produtos').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  });

  /* ---------- abas da previdência ---------- */
  var tabs = document.querySelector('[data-tabs]');
  var tabBtns = Array.prototype.slice.call(tabs.querySelectorAll('[role="tab"]'));
  function selectTab(i, focus) {
    tabBtns.forEach(function (b, k) {
      var on = k === i;
      b.setAttribute('aria-selected', String(on));
      b.tabIndex = on ? 0 : -1;
      document.getElementById(b.getAttribute('aria-controls')).hidden = !on;
    });
    tabs.style.setProperty('--tab', i);
    if (focus) tabBtns[i].focus();
  }
  tabBtns.forEach(function (b, i) {
    b.addEventListener('click', function () { selectTab(i); });
    b.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); selectTab((i + 1) % tabBtns.length, true); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); selectTab((i - 1 + tabBtns.length) % tabBtns.length, true); }
    });
  });

  /* ---------- telefones ---------- */
  var phonesEl = document.querySelector('[data-phones]'), phonesEmpty = document.querySelector('[data-phones-empty]');
  var copySVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
  var okSVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 5 5 9-10" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var letters = { P: 7, O: 6, R: 7, T: 8 };
  function telHref(num, where) {
    var digits = num.replace(/[A-Z]/g, function (c) { return letters[c]; }).replace(/\D/g, '');
    if (where === 'SP' && digits.length === 8 && !/^400/.test(digits)) digits = '+5511' + digits;
    return 'tel:' + digits;
  }
  function norm(s) { return s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); }
  function renderPhones(q) {
    var nq = norm(q || '');
    var list = PHONES.filter(function (p) { return !nq || norm(p.n + ' ' + (p.note || '')).indexOf(nq) > -1; });
    phonesEmpty.hidden = list.length > 0;
    phonesEl.innerHTML = list.map(function (p) {
      return '<article class="phone"><h3>' + esc(p.n) + '</h3>' + (p.note ? '<p class="phone__note">' + esc(p.note) + '</p>' : '') +
        '<ul class="phone__rows">' + p.rows.map(function (r) {
          return '<li class="phone__row"><span class="phone__kind' + (r[0] === 'Sinistro' ? ' phone__kind--sin' : '') + '">' + r[0] + '</span>' +
            '<span class="phone__main"><a class="phone__num" href="' + telHref(r[1], r[2]) + '">' + r[1] + '</a>' +
            (r[2] ? '<span class="phone__where">' + esc(r[2]) + '</span>' : '') + '</span>' +
            '<button type="button" class="copy" data-copy="' + r[1] + '" aria-label="Copiar ' + r[1] + '">' + copySVG + '</button></li>';
        }).join('') + '</ul></article>';
    }).join('');
  }
  renderPhones('');
  document.querySelector('[data-phone-search]').addEventListener('input', function (e) { renderPhones(e.target.value); });
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (res, rej) {
      var ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy') ? res() : rej(); } catch (err) { rej(err); }
      ta.remove();
    });
  }
  phonesEl.addEventListener('click', function (e) {
    var b = e.target.closest('[data-copy]'); if (!b) return;
    var num = b.getAttribute('data-copy');
    copyText(num).then(function () {
      b.classList.add('is-done'); b.innerHTML = okSVG; toast('Número ' + num + ' copiado');
      setTimeout(function () { b.classList.remove('is-done'); b.innerHTML = copySVG; }, 1800);
    }, function () { toast('Não deu para copiar. Segure o número para copiar.'); });
  });

  /* ---------- formulário ---------- */
  var form = document.querySelector('[data-form]');
  var sel = form.querySelector('[data-product-select]');
  sel.innerHTML += GROUPS.map(function (g) {
    return '<optgroup label="' + esc(g.name) + '">' + P.filter(function (p) { return p.g === g.id; }).map(function (p) {
      return '<option>' + esc(p.n) + '</option>';
    }).join('') + '</optgroup>';
  }).join('');

  var docIn = form.querySelector('#doc'), telIn = form.querySelector('#tel');
  docIn.addEventListener('input', function () {
    var d = docIn.value.replace(/\D/g, '').slice(0, 14), v;
    if (d.length <= 11) v = d.replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d{1,2})$/, '$1-$2');
    else v = d.replace(/^(\d{2})(\d)/, '$1.$2').replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3').replace(/\.(\d{3})(\d)/, '.$1/$2').replace(/(\d{4})(\d)/, '$1-$2');
    docIn.value = v;
  });
  telIn.addEventListener('input', function () {
    var d = telIn.value.replace(/\D/g, '').slice(0, 11), v = d;
    if (d.length > 2) v = '(' + d.slice(0, 2) + ') ' + d.slice(2);
    if (d.length > 6) v = '(' + d.slice(0, 2) + ') ' + d.slice(2, d.length - 4) + '-' + d.slice(-4);
    telIn.value = v;
  });

  function cpfOk(c) {
    if (c.length !== 11 || /^(\d)\1+$/.test(c)) return false;
    for (var t = 9; t < 11; t++) {
      var s = 0; for (var i = 0; i < t; i++) s += +c[i] * (t + 1 - i);
      if (+c[t] !== ((s * 10) % 11) % 10) return false;
    }
    return true;
  }
  function cnpjOk(c) {
    if (c.length !== 14 || /^(\d)\1+$/.test(c)) return false;
    function dv(len) {
      var w = len === 12 ? [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2] : [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2], s = 0;
      for (var i = 0; i < len; i++) s += +c[i] * w[i];
      var r = s % 11; return r < 2 ? 0 : 11 - r;
    }
    return dv(12) === +c[12] && dv(13) === +c[13];
  }
  var rules = {
    nome: function (v) { return v.trim().length >= 3 ? '' : 'Escreva o seu nome completo.'; },
    doc: function (v) { var d = v.replace(/\D/g, ''); return (d.length === 11 ? cpfOk(d) : cnpjOk(d)) ? '' : 'Confira o CPF (11 números) ou o CNPJ (14 números).'; },
    email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Escreva um e-mail válido, com @ e domínio.'; },
    tel: function (v) { var d = v.replace(/\D/g, ''); return d.length >= 10 ? '' : 'Escreva o telefone com DDD, ex.: (21) 99999-9999.'; },
    produto: function (v) { return v ? '' : 'Escolha o produto que você quer cotar.'; }
  };
  function check(name, show) {
    var input = form.elements[name], field = input.closest('.field'), msg = rules[name](input.value);
    var err = document.getElementById(name + '-err');
    if (show || field.classList.contains('is-bad') || field.classList.contains('is-ok')) {
      field.classList.toggle('is-bad', !!msg);
      field.classList.toggle('is-ok', !msg);
      input.setAttribute('aria-invalid', String(!!msg));
      err.textContent = msg;
    }
    return !msg;
  }
  Object.keys(rules).forEach(function (name) {
    var input = form.elements[name];
    input.addEventListener('blur', function () { if (input.value) check(name, true); });
    input.addEventListener('input', function () { check(name, false); });
    input.addEventListener('change', function () { check(name, false); });
  });
  function validate() {
    var bad = Object.keys(rules).filter(function (n) { return !check(n, true); });
    var status = form.querySelector('[data-form-status]');
    if (bad.length) {
      status.textContent = bad.length === 1 ? 'Falta corrigir 1 campo.' : 'Faltam corrigir ' + bad.length + ' campos.';
      form.elements[bad[0]].focus();
      return false;
    }
    status.textContent = '';
    return true;
  }
  function summary() {
    var f = form.elements;
    return 'Nome: ' + f.nome.value.trim() + '\nCPF/CNPJ: ' + f.doc.value + '\nE-mail: ' + f.email.value.trim() + '\nTelefone: ' + f.tel.value +
      '\nProduto: ' + f.produto.value + (f.mensagem.value.trim() ? '\nMensagem: ' + f.mensagem.value.trim() : '') +
      '\nAceita e-mails promocionais: ' + (f.promo.checked ? 'sim' : 'não');
  }
  var okBox = form.querySelector('[data-form-ok]'), okText = form.querySelector('[data-form-ok-text]');
  function showOk(text) { okText.textContent = text; okBox.hidden = false; okBox.querySelector('[data-form-reset]').focus(); }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (form.elements.website.value) return; // honeypot: robô preencheu
    if (!validate()) return;
    var subject = 'Pedido de proposta: ' + form.elements.produto.value;
    // TODO quando houver um serviço de formulário (Formspree, Netlify Forms etc.), trocar o mailto por um envio real
    window.location.href = 'mailto:guizarra@guizarraseguros.com.br?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(summary());
    showOk('Abrimos o seu aplicativo de e-mail com a proposta preenchida. É só clicar em enviar.');
  });
  form.querySelector('[data-form-wa]').addEventListener('click', function () {
    if (form.elements.website.value) return;
    if (!validate()) return;
    window.open(waProduto(byName(form.elements.produto.value), null, '\n\n' + summary()), '_blank', 'noopener');
    showOk('Abrimos o WhatsApp com a sua proposta. É só enviar a mensagem.');
  });
  form.querySelector('[data-form-reset]').addEventListener('click', function () {
    form.reset();
    form.querySelectorAll('.field').forEach(function (f) { f.classList.remove('is-ok', 'is-bad'); });
    form.querySelectorAll('[aria-invalid]').forEach(function (i) { i.removeAttribute('aria-invalid'); });
    form.querySelectorAll('.field__err').forEach(function (p) { p.textContent = ''; });
    okBox.hidden = true;
    form.elements.nome.focus();
  });

  /* ---------- botões magnéticos ---------- */
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  function bindMagnet(list) {
    if (!fine || reduce) return;
    Array.prototype.forEach.call(list, function (el) {
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        var x = (e.clientX - r.left - r.width / 2) / (r.width / 2), y = (e.clientY - r.top - r.height / 2) / (r.height / 2);
        el.style.setProperty('--mx', (x * 7).toFixed(1) + 'px');
        el.style.setProperty('--my', (y * 6).toFixed(1) + 'px');
      });
      el.addEventListener('pointerleave', function () { el.style.setProperty('--mx', '0px'); el.style.setProperty('--my', '0px'); });
    });
  }
  bindMagnet(document.querySelectorAll('.mag'));

  /* ---------- entrada ao rolar + contadores ---------- */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('in');
        io.unobserve(en.target);
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
    var io2 = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { countUp(en.target); io2.unobserve(en.target); } });
    });
    document.querySelectorAll('[data-count]').forEach(function (el) { io2.observe(el); });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- ano ---------- */
  var y = document.querySelector('[data-year]'); if (y) y.textContent = new Date().getFullYear();
})();
