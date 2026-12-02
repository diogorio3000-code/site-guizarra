/* Guizarra Seguros — interações */
(function () {
  'use strict';

  var WA = '5521999774736';        // WhatsApp dos seguros
  var WA_SAUDE = '5521999242882';  // WhatsApp do plano de saúde
  var MSG_SAUDE = 'Olá! Vim do site da Guizarra Corretora e quero saber mais sobre plano de saúde.';
  var MSG_GERAL = 'Olá! Vim do site e quero saber mais sobre seguros.';
  function msgSeguro(tipo) { return 'Olá! Vim do site e quero saber mais sobre seguro de ' + tipo + '.'; }
  function msgSobre(assunto) { return 'Olá! Vim do site e quero saber mais sobre ' + assunto + '.'; }

  // Mensagem de WhatsApp de cada produto: s = "seguro de ___", a = outro assunto, saude = plano de saúde
  var MSG = {
    'Seguro Auto': { s: 'auto' }, 'Seguro Auto Jovem': { s: 'auto jovem' }, 'Seguro Auto Mulher': { s: 'auto mulher' },
    'Seguro Auto Sênior': { s: 'auto sênior' }, 'Seguro Auto Premium': { s: 'auto premium' },
    'Seguro Auto Empresarial': { s: 'auto empresarial (frota)' }, 'Seguro Táxi': { s: 'táxi' }, 'Seguro para Caminhão': { s: 'caminhão' },
    'Carro Fácil (seminovos)': { a: 'o Carro Fácil (seminovos)' }, 'Centro Automotivo Porto': { a: 'o Centro Automotivo Porto' },
    'Financiamento e Auto Crédito': { a: 'financiamento e Auto Crédito' }, 'Consórcio de Veículo': { a: 'consórcio de veículo' },
    'Seguro Residencial': { s: 'residência' }, 'Residencial Premium': { s: 'residência premium' }, 'Seguro Condomínio': { s: 'condomínio' },
    'Seguro Imobiliária': { s: 'imobiliária' }, 'Seguro Fiança Locatícia': { s: 'fiança locatícia (seguro aluguel)' },
    'Capitalização para Aluguel': { a: 'título de capitalização para aluguel' }, 'Consórcio de Imóvel': { a: 'consórcio de imóvel' },
    'Seguro de Vida': { s: 'vida' }, 'Vida em Grupo e Empresarial': { s: 'vida em grupo e empresarial' },
    'Acidentes Pessoais': { s: 'acidentes pessoais' }, 'Acidentes Pessoais Escolar': { s: 'acidentes pessoais escolar' },
    'Seguro Saúde': { saude: true }, 'Seguro Odontológico': { a: 'plano odontológico' }, 'Saúde Ocupacional': { a: 'saúde ocupacional' },
    'Petlove Saúde': { a: 'o plano de saúde para pets (Petlove Saúde)' }, 'Previdência': { a: 'previdência' },
    'Previdência para Crianças': { a: 'previdência para crianças' },
    'Seguro Viagem': { s: 'viagem' },
    'Seguro Celular': { s: 'celular' }, 'Seguro Notebook': { s: 'notebook' }, 'Seguro Tablet': { s: 'tablet' },
    'Câmera Fotográfica': { s: 'câmera fotográfica' }, 'Filmadora': { s: 'filmadora' },
    'Seguros Empresariais': { s: 'empresa' }, 'Seguro por ramo': { s: 'empresa para o meu ramo de atividade' }, 'Seguro Eventos': { s: 'eventos' },
    'Seguro Garantia': { s: 'garantia' }, 'Máquinas e Equipamentos': { s: 'máquinas e equipamentos' }, 'Seguro Transportes': { s: 'transportes' },
    'Crédito Consignado': { a: 'crédito consignado' }, 'Capital de Giro (PJ)': { a: 'capital de giro para empresas' },
    'Seguro Grãos': { s: 'grãos' }, 'Seguro Pomar': { s: 'pomar' }, 'Seguro Horta': { s: 'horta' },
    'Cartão Porto Seguro': { a: 'o Cartão Porto Seguro' }, 'Porto Faz': { a: 'o Porto Faz' }, 'Consórcio': { a: 'consórcio' }
  };
  function isSaude(nome) { return !!(MSG[nome] && MSG[nome].saude); }
  function msgFor(nome) {
    var m = MSG[nome];
    if (!m) return MSG_GERAL;
    if (m.saude) return MSG_SAUDE;
    return m.s ? msgSeguro(m.s) : msgSobre(m.a);
  }
  function waProduto(nome, extra) {
    return 'https://wa.me/' + (isSaude(nome) ? WA_SAUDE : WA) + '?text=' + encodeURIComponent(msgFor(nome) + (extra || ''));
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
  var CATS = [
    { id: 'auto', name: 'Auto', long: 'Auto e veículos', quiz: 'o seu carro' },
    { id: 'casa', name: 'Casa', long: 'Residência e imóveis', quiz: 'a sua casa' },
    { id: 'vida', name: 'Vida e saúde', long: 'Vida, pessoas e saúde', quiz: 'você e a sua família' },
    { id: 'viagem', name: 'Viagem', long: 'Viagem', quiz: 'a sua viagem' },
    { id: 'portateis', name: 'Portáteis', long: 'Equipamentos portáteis', quiz: 'o seu celular e eletrônicos' },
    { id: 'empresa', name: 'Empresa', long: 'Empresas e negócios', quiz: 'a sua empresa' },
    { id: 'agro', name: 'Agro', long: 'Agronegócio', quiz: 'a sua lavoura' },
    { id: 'servicos', name: 'Serviços', long: 'Outros serviços', quiz: 'o seu dia a dia' }
  ];

  var P = [
    // auto
    { c: 'auto', n: 'Seguro Auto', d: 'O seguro do seu carro, com as coberturas que fazem sentido pra você.', i: 'Automobile', big: true },
    { c: 'auto', n: 'Seguro Auto Jovem', d: 'Proteção do carro com vantagens para motoristas jovens.', i: 'Racing car' },
    { c: 'auto', n: 'Seguro Auto Mulher', d: 'Protege o carro e também a motorista.', i: 'Rose' },
    { c: 'auto', n: 'Seguro Auto Sênior', d: 'Vantagens para quem tem 60 anos ou mais.', i: 'Hot beverage' },
    { c: 'auto', n: 'Seguro Auto Premium', d: 'Rede de oficinas premium, assistência 24h e concierge.', i: 'Glowing star' },
    { c: 'auto', n: 'Seguro Auto Empresarial', d: 'A frota da sua empresa protegida, com benefícios.', i: 'Bus' },
    { c: 'auto', n: 'Seguro Táxi', d: 'Serviços gratuitos, assistência e descontos para taxistas.', i: 'Taxi' },
    { c: 'auto', n: 'Seguro para Caminhão', d: 'Proteção para quem vive na estrada.', i: 'Delivery truck' },
    { c: 'auto', n: 'Carro Fácil (seminovos)', d: 'Você escolhe o carro e paga uma mensalidade.', i: 'Key' },
    { c: 'auto', n: 'Centro Automotivo Porto', d: 'Manutenção do seu carro.', i: 'Wrench' },
    { c: 'auto', n: 'Financiamento e Auto Crédito', d: 'Financiamento de veículos e empréstimo com o carro como garantia.', i: 'Money bag' },
    { c: 'auto', n: 'Consórcio de Veículo', d: 'Planeje a compra do próximo carro.', i: 'Motorcycle' },
    // casa
    { c: 'casa', n: 'Seguro Residencial', d: 'Planos Fácil, Habitual, Apartamentos e Veraneio, para a casa de praia ou de campo.', i: 'House with garden', big: true },
    { c: 'casa', n: 'Residencial Premium', d: 'Cobre obras de arte, joias, relógios, jardim e empregados.', i: 'Sparkles' },
    { c: 'casa', n: 'Seguro Condomínio', d: 'Proteção para o prédio e as áreas comuns.', i: 'Office building' },
    { c: 'casa', n: 'Seguro Imobiliária', d: 'Feito para imobiliárias e os imóveis que elas administram.', i: 'Round pushpin' },
    { c: 'casa', n: 'Seguro Fiança Locatícia', d: 'O seguro aluguel: alugue sem precisar de fiador.', i: 'Locked' },
    { c: 'casa', n: 'Capitalização para Aluguel', d: 'Título que substitui o fiador ou a caução.', i: 'Page facing up' },
    { c: 'casa', n: 'Consórcio de Imóvel', d: 'Comprar, construir, reformar ou comprar um terreno, sem juros.', i: 'Building construction' },
    // vida
    { c: 'vida', n: 'Seguro de Vida', d: 'Vida Individual, Vida On e Vida Mais Mulher: indenização por morte e acidentes.', i: 'Red heart', big: true },
    { c: 'vida', n: 'Vida em Grupo e Empresarial', d: 'Para os funcionários de PMEs e convenções coletivas.', i: 'Handshake' },
    { c: 'vida', n: 'Acidentes Pessoais', d: 'Planos Plus e Individual Prazo Curto.', i: 'Umbrella with rain drops' },
    { c: 'vida', n: 'Acidentes Pessoais Escolar', d: 'Proteção para alunos.', i: 'Backpack' },
    { c: 'vida', n: 'Seguro Saúde', d: 'Plano de saúde para você, a família ou a empresa.', i: 'Stethoscope' },
    { c: 'vida', n: 'Seguro Odontológico', d: 'Cuidado com o sorriso.', i: 'Tooth' },
    { c: 'vida', n: 'Saúde Ocupacional', d: 'Saúde e segurança para quem trabalha na sua empresa.', i: 'Hospital' },
    { c: 'vida', n: 'Petlove Saúde', d: 'Plano de saúde para o seu pet.', i: 'Dog face' },
    { c: 'vida', n: 'Previdência', d: 'Complementa a sua aposentadoria.', i: 'Chart increasing' },
    { c: 'vida', n: 'Previdência para Crianças', d: 'Por exemplo, para pagar a escola do seu filho.', i: 'Teddy bear' },
    // viagem
    { c: 'viagem', n: 'Seguro Viagem', d: 'Viaje tranquilo, no Brasil ou no exterior.', i: 'Airplane', big: true },
    // portáteis
    { c: 'portateis', n: 'Seguro Celular', d: 'Reposição em caso de dano ou roubo.', i: 'Mobile phone', big: true },
    { c: 'portateis', n: 'Seguro Notebook', d: 'Reposição em caso de dano ou roubo.', i: 'Laptop' },
    { c: 'portateis', n: 'Seguro Tablet', d: 'Reposição em caso de dano ou roubo.', i: 'Mobile phone with arrow' },
    { c: 'portateis', n: 'Câmera Fotográfica', d: 'Reposição em caso de dano ou roubo.', i: 'Camera' },
    { c: 'portateis', n: 'Filmadora', d: 'Reposição em caso de dano ou roubo.', i: 'Video camera' },
    // empresa
    { c: 'empresa', n: 'Seguros Empresariais', d: 'Porto Seguro Empresa: proteção para o seu negócio.', i: 'Briefcase', big: true },
    { c: 'empresa', n: 'Seguro por ramo', d: 'Academias, bares e restaurantes, clínicas, escolas, estética, hotéis, perfumarias, petshops e concessionárias.', i: 'Fork and knife with plate' },
    { c: 'empresa', n: 'Seguro Eventos', d: 'Para o seu evento acontecer sem susto.', i: 'Party popper' },
    { c: 'empresa', n: 'Seguro Garantia', d: 'Para contratos e a Lei de Licitações.', i: 'Classical building' },
    { c: 'empresa', n: 'Máquinas e Equipamentos', d: 'Proteção para os equipamentos da sua operação.', i: 'Gear' },
    { c: 'empresa', n: 'Seguro Transportes', d: 'Mais Simples, Embarcador e Internacional, para importação e exportação.', i: 'Ship' },
    { c: 'empresa', n: 'Crédito Consignado', d: 'Crédito para os funcionários da sua empresa.', i: 'Bank' },
    { c: 'empresa', n: 'Capital de Giro (PJ)', d: 'Empréstimo para o caixa da empresa.', i: 'Dollar banknote' },
    // agro
    { c: 'agro', n: 'Seguro Grãos', d: 'Para milho, soja e trigo.', i: 'Ear of corn' },
    { c: 'agro', n: 'Seguro Pomar', d: 'Ameixa, atemóia, caqui e outras frutas.', i: 'Cherries' },
    { c: 'agro', n: 'Seguro Horta', d: 'Cobre danos causados por granizo.', i: 'Seedling' },
    // serviços
    { c: 'servicos', n: 'Cartão Porto Seguro', d: 'Cartão de crédito Visa e Mastercard.', i: 'Credit card' },
    { c: 'servicos', n: 'Porto Faz', d: 'Mais de 200 serviços para a casa, o carro e o dia a dia.', i: 'Hammer and wrench' },
    { c: 'servicos', n: 'Consórcio', d: 'Para planejar a próxima conquista.', i: 'Coin' }
  ];

  var PHONES = [
    { n: 'Porto Seguro Auto', rows: [['SAC', '0800 727 2766'], ['Sinistro', '333-PORTO', 'Grande SP e Rio'], ['Sinistro', '4004-PORTO', 'Capitais'], ['Sinistro', '0800 727 0800', 'Demais localidades']] },
    { n: 'Porto Ramos Elementares', note: 'Residência, empresa, condomínio e outros', rows: [['SAC', '0800 727 2765'], ['Sinistro', '3366-3110', 'SP'], ['Sinistro', '0800 727 8118']] },
    { n: 'Porto Aluguel', rows: [['SAC', '0800 727 2748'], ['Sinistro', '3258-4835', 'SP'], ['Sinistro', '0800 727 0901']] },
    { n: 'Porto Transportes', rows: [['SAC', '0800 727 2761'], ['Sinistro', '3366-8080', 'SP'], ['Sinistro', '0800 727 2755']] },
    { n: 'Porto Vida e Previdência', rows: [['SAC', '0800 727 2746'], ['Atendimento', '3366-3377', 'SP'], ['Atendimento', '0800 727 9393']] },
    { n: 'Portoseg Crédito e Financiamento', rows: [['SAC', '0800 727 2745'], ['Atendimento', '3366-6066', 'SP']] },
    { n: 'Porto Consórcio', rows: [['SAC', '0800 727 2743'], ['Atendimento', '3366-3006', 'SP'], ['Atendimento', '0800 721 3006']] },
    { n: 'Porto Saúde e Odonto', rows: [['SAC', '0800 727 2762'], ['Atendimento', '3366-3003', 'SP'], ['Atendimento', '0800 727 2800']] },
    { n: 'Cartão Porto Seguro Visa', rows: [['SAC', '0800 727 2769'], ['Atendimento', '4004-3600', 'SP'], ['Atendimento', '0800 727 7477']] },
    { n: 'Azul Seguros', rows: [['SAC', '0800 703 1280'], ['Atendimento', '4004-3700', 'Capitais'], ['Atendimento', '0800 703 0203']] }
  ];

  function catById(id) { for (var k = 0; k < CATS.length; k++) if (CATS[k].id === id) return CATS[k]; }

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

  /* ---------- tema ---------- */
  var themeBtn = document.querySelector('[data-theme-toggle]');
  function isDark() {
    var t = document.documentElement.dataset.theme;
    if (t) return t === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
  function syncTheme() {
    var d = isDark();
    themeBtn.setAttribute('aria-pressed', String(d));
    themeBtn.setAttribute('aria-label', d ? 'Ativar modo claro' : 'Ativar modo escuro');
  }
  if (isDark() && !document.documentElement.dataset.theme) document.documentElement.dataset.theme = 'dark';
  syncTheme();
  themeBtn.addEventListener('click', function () {
    var next = isDark() ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('gz-theme', next); } catch (e) {}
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

  /* ---------- produtos: chips + bento ---------- */
  var bento = document.querySelector('[data-bento]'), chipsEl = document.querySelector('[data-chips]');
  var current = 'todos';
  function chipHTML(id, label, n) {
    return '<button type="button" class="chip" data-filter="' + id + '" aria-pressed="' + (id === current) + '">' + esc(label) + ' <span class="chip__n">' + n + '</span></button>';
  }
  chipsEl.innerHTML = chipHTML('todos', 'Todos', P.length) + CATS.map(function (c) {
    return chipHTML(c.id, c.name, P.filter(function (p) { return p.c === c.id; }).length);
  }).join('');

  var arrowSVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13m-5-6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  function renderProducts() {
    var list = current === 'todos' ? P : P.filter(function (p) { return p.c === current; });
    bento.innerHTML = list.map(function (p, idx) {
      var cat = catById(p.c);
      var big = p.big && (current === 'todos' || list.length > 2);
      return '<article class="card' + (big ? ' card--big' : '') + '" data-cat="' + p.c + '" style="--i:' + Math.min(idx, 16) + '">' +
        '<img class="card__icon" src="' + icon(p.i) + '" alt="" width="96" height="96" loading="lazy" decoding="async">' +
        '<span class="card__tag">' + esc(cat.long) + '</span>' +
        '<h3>' + esc(p.n) + '</h3>' +
        '<p>' + esc(p.d) + '</p>' +
        '<div class="card__cta"><a href="' + waProduto(p.n) + '" target="_blank" rel="noopener" aria-label="Cotar ' + esc(p.n) + ' no WhatsApp">Cotar ' + arrowSVG + '</a></div>' +
        '</article>';
    }).join('');
  }
  function setFilter(id) {
    current = id;
    chipsEl.querySelectorAll('.chip').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-filter') === id)); });
    renderProducts();
  }
  chipsEl.addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (b) setFilter(b.getAttribute('data-filter')); });
  renderProducts();

  /* ---------- quiz ---------- */
  var quizRes = document.querySelector('[data-quiz-result]');
  var quizMsg = { auto: 'Seguro Auto', casa: 'Seguro Residencial', vida: 'Seguro de Vida', viagem: 'Seguro Viagem', portateis: 'Seguro Celular', empresa: 'Seguros Empresariais' };
  document.querySelectorAll('.opt').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var id = btn.getAttribute('data-cat'), cat = catById(id);
      document.querySelectorAll('.opt').forEach(function (o) { o.setAttribute('aria-pressed', String(o === btn)); });
      var items = P.filter(function (p) { return p.c === id; });
      quizRes.hidden = false;
      quizRes.innerHTML =
        '<h3>Para proteger ' + esc(cat.quiz) + ', temos ' + items.length + (items.length === 1 ? ' opção' : ' opções') + ':</h3>' +
        '<ul class="quiz__list">' + items.slice(0, 6).map(function (p) { return '<li>' + esc(p.n) + '</li>'; }).join('') +
        (items.length > 6 ? '<li>+' + (items.length - 6) + '</li>' : '') + '</ul>' +
        '<div class="quiz__actions">' +
        '<a class="btn btn--primary mag" href="' + waProduto(quizMsg[id]) + '" target="_blank" rel="noopener"><span>Cotar ' + esc(quizMsg[id]) + ' no WhatsApp</span>' + arrowSVG.replace('<svg', '<svg class="arrow"') + '</a>' +
        '<button type="button" class="link" data-see="' + id + '">Ver todos de ' + esc(cat.name) + '</button>' +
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
  sel.innerHTML += CATS.map(function (c) {
    return '<optgroup label="' + esc(c.long) + '">' + P.filter(function (p) { return p.c === c.id; }).map(function (p) {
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
    window.open(waProduto(form.elements.produto.value, '\n\n' + summary()), '_blank', 'noopener');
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
