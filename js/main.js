/* Site CBPE — interações (sem dependências) */
{
  const doc = document.documentElement;
  doc.classList.add('js');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();

  /* ---------- Dados (exemplo; substituir pelo conteúdo oficial) ---------- */
  const EVENTOS = [
    { dia: '13', mes: 'dez 2026', titulo: 'Dia da Bíblia', info: 'Celebração nas igrejas · domingo', tag: 'Igrejas' },
    { dia: '25', mes: 'dez 2026', titulo: 'Natal', info: 'Cultos de Natal nas igrejas filiadas', tag: 'Igrejas' },
    { dia: 'mai', mes: '2027', titulo: '127ª Assembleia Anual da CBPE', info: 'Data e local a confirmar', tag: 'Assembleia' },
  ];

  const NOTICIAS = [
    { data: '4 ago 2026', iso: '2026-08-04', img: 'https://i.pinimg.com/originals/99/1c/6b/991c6b73b507224bc5f092deff5fbd53.jpg', titulo: 'Inauguração do templo da Primeira Igreja Batista em Ponta de Pedras marca novo tempo para a obra missionária' },
    { data: '20 mar 2026', iso: '2026-03-20', img: 'https://i.pinimg.com/originals/cb/6d/74/cb6d74efd64327c8d80fa7470fdcb706.jpg', titulo: 'SEC avançando na formação de vocacionados' },
    { data: '20 mar 2026', iso: '2026-03-20', img: 'https://i.pinimg.com/originals/21/98/cf/2198cf68677e99c466665f4a2ae911d8.jpg', titulo: 'Batistas de Pernambuco se mobilizam em solidariedade aos municípios de Calçado e Jucati' },
  ];

  // Mocks do Pinterest (só para apresentação): trocar pelas fotos da CBPE antes de publicar
  const GALERIA = [
    ['Plenária', 'https://i.pinimg.com/originals/43/ad/30/43ad3049c86e7ad22225db25cd8329f9.jpg'],
    ['Culto de abertura', 'https://i.pinimg.com/736x/b1/51/90/b151907fbbdf4a980d018393b0cce80a.jpg'],
    ['Louvor', 'https://i.pinimg.com/originals/ac/b4/ea/acb4ea435209a534f4dd37a86be0256f.jpg'],
    ['Estudo bíblico', 'https://i.pinimg.com/originals/4f/87/fc/4f87fcbb35ade4889bde212441e0b94a.jpg'],
    ['Ação social', 'https://i.pinimg.com/originals/58/ed/f2/58edf29fbf65d9e7ff3df2418bb213ea.jpg'],
    ['Adoração', 'https://i.pinimg.com/originals/3a/f3/f1/3af3f1f25daed93f6d1edb94fdb0dfb2.jpg'],
    ['Acervo histórico', 'https://i.pinimg.com/originals/20/f9/ee/20f9ee74e4fded6e5c28757481efe5ae.jpg'],
    ['Culto de encerramento', 'https://i.pinimg.com/originals/62/50/e8/6250e876fb1b5d0773ea3883da372c49.jpg'],
  ];

  const REGIOES = ['Todas', 'Metropolitana', 'Zona da Mata', 'Agreste', 'Sertão', 'São Francisco'];
  const IGREJAS = [
    ['Igreja Batista em Boa Viagem', 'Recife', 'Boa Viagem', 'Metropolitana'],
    ['Igreja Batista em Casa Amarela', 'Recife', 'Casa Amarela', 'Metropolitana'],
    ['Igreja Batista em Candeias', 'Jaboatão dos Guararapes', 'Candeias', 'Metropolitana'],
    ['Igreja Batista em Olinda', 'Olinda', 'Bairro Novo', 'Metropolitana'],
    ['Igreja Batista no Janga', 'Paulista', 'Janga', 'Metropolitana'],
    ['Primeira Igreja Batista em Ponta de Pedras', 'Goiana', 'Ponta de Pedras', 'Zona da Mata'],
    ['Igreja Batista em Vitória de Santo Antão', 'Vitória de Santo Antão', 'Centro', 'Zona da Mata'],
    ['Igreja Batista em Palmares', 'Palmares', 'Centro', 'Zona da Mata'],
    ['Igreja Batista em Caruaru', 'Caruaru', 'Maurício de Nassau', 'Agreste'],
    ['Igreja Batista em Garanhuns', 'Garanhuns', 'Heliópolis', 'Agreste'],
    ['Igreja Batista em Gravatá', 'Gravatá', 'Centro', 'Agreste'],
    ['Igreja Batista em Arcoverde', 'Arcoverde', 'São Cristóvão', 'Sertão'],
    ['Igreja Batista em Serra Talhada', 'Serra Talhada', 'Centro', 'Sertão'],
    ['Igreja Batista em Salgueiro', 'Salgueiro', 'Centro', 'Sertão'],
    ['Igreja Batista em Petrolina', 'Petrolina', 'Centro', 'São Francisco'],
    ['Igreja Batista em Santa Maria da Boa Vista', 'Santa Maria da Boa Vista', 'Centro', 'São Francisco'],
  ].map(([nome, cidade, bairro, regiao]) => ({ nome, cidade, bairro, regiao }));

  /* ---------- Render de listas ---------- */
  $('#eventos').innerHTML = EVENTOS.map((e) => `
    <li class="event">
      <div class="event__date"><b>${esc(e.dia)}</b><span>${esc(e.mes)}</span></div>
      <div><h3>${esc(e.titulo)}</h3><p>${esc(e.info)}</p><span class="event__tag">${esc(e.tag)}</span></div>
    </li>`).join('');

  $('#noticias').innerHTML = NOTICIAS.map((n) => `
    <a class="news-card" href="#agenda">
      <span class="media"><img src="${esc(n.img)}" alt="" loading="lazy" referrerpolicy="no-referrer"></span>
      <span><time datetime="${esc(n.iso)}">${esc(n.data)}</time><h3>${esc(n.titulo)}</h3></span>
    </a>`).join('');

  $('#galeria').innerHTML = GALERIA.map(([g, src]) => `
    <figure class="g-item media" data-label="${esc(g)}"><img src="${esc(src)}" alt="${esc(g)}" loading="lazy" referrerpolicy="no-referrer"></figure>`).join('');

  /* ---------- Imagens: mostra a foto quando existir; senão fica o azulejo ---------- */
  const watchImg = (img) => {
    const box = img.closest('.media');
    if (!box) return;
    const ok = () => box.classList.add('is-loaded');
    if (img.complete && img.naturalWidth > 0) ok();
    else img.addEventListener('load', ok, { once: true });
  };
  $$('.media img').forEach(watchImg);

  /* ---------- Header: sombra ao rolar ---------- */
  const header = $('.header');
  const wa = $('.wa');
  const onScrollHeader = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 8);
    wa.classList.toggle('is-on', window.scrollY > window.innerHeight * 0.6);
  };
  onScrollHeader();

  /* ---------- Menus suspensos (desktop) ---------- */
  const items = $$('.nav__item.has-menu');
  const closeAll = (except) => items.forEach((it) => {
    if (it === except) return;
    it.classList.remove('open');
    $('.nav__link', it).setAttribute('aria-expanded', 'false');
  });
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)');
  items.forEach((it) => {
    const btn = $('.nav__link', it);
    let t;
    const open = () => { clearTimeout(t); closeAll(it); it.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); };
    const close = () => { it.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); };
    btn.addEventListener('click', () => (it.classList.contains('open') ? close() : open()));
    it.addEventListener('mouseenter', () => { if (canHover.matches) open(); });
    it.addEventListener('mouseleave', () => { if (canHover.matches) t = setTimeout(close, 120); });
    it.addEventListener('focusout', (e) => { if (!it.contains(e.relatedTarget)) close(); });
    $$('.menu a', it).forEach((a) => a.addEventListener('click', close));
  });
  document.addEventListener('click', (e) => { if (!e.target.closest('.nav__item')) closeAll(); });

  /* ---------- Gaveta mobile (gerada a partir do menu desktop) ---------- */
  const drawer = $('#gaveta');
  const burger = $('#abrir-menu');
  const dnav = $('#drawer-nav');
  dnav.innerHTML = $$('.nav__item').map((it, i) => {
    const link = $('.nav__link', it);
    const label = esc(link.childNodes[0].textContent.trim());
    if (!it.classList.contains('has-menu')) return `<div class="d-group"><a class="d-link" href="${esc(link.getAttribute('href'))}">${label}</a></div>`;
    const sub = $$('.menu > *', it).map((el) => el.outerHTML).join('');
    return `<div class="d-group"><button class="d-toggle" aria-expanded="false" aria-controls="dsub-${i}">${label}<svg class="chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5 6 7.5 9 4.5"/></svg></button><div class="d-sub" id="dsub-${i}"><div>${sub}</div></div></div>`;
  }).join('') + `<div class="d-group"><a class="d-link" href="#rodape">Acessar / Participar</a></div>`;
  $$('.d-toggle', dnav).forEach((b) => b.addEventListener('click', () => b.setAttribute('aria-expanded', String(b.getAttribute('aria-expanded') !== 'true'))));

  let lastFocus = null;
  const openDrawer = () => {
    lastFocus = document.activeElement;
    drawer.hidden = false;
    drawer.classList.remove('is-closing');
    requestAnimationFrame(() => requestAnimationFrame(() => drawer.classList.add('is-open')));
    burger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    setTimeout(() => $('#fechar-menu').focus(), 50);
  };
  const closeDrawer = () => {
    if (drawer.hidden) return;
    drawer.classList.add('is-closing');
    drawer.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    setTimeout(() => { drawer.hidden = true; drawer.classList.remove('is-closing'); }, reduce.matches ? 0 : 220);
    if (lastFocus) lastFocus.focus();
  };
  burger.addEventListener('click', openDrawer);
  $('#fechar-menu').addEventListener('click', closeDrawer);
  drawer.addEventListener('click', (e) => { if (e.target === drawer || e.target.closest('.drawer a')) closeDrawer(); });

  /* ---------- Busca ---------- */
  const PAGINAS = [
    ['Quem somos', '#sobre', 'convencao sobre historia visao missao valores diretoria'],
    ['Plano Cooperativo e contribuições', '#plano', 'doacao doacoes contribuir oferta dizimo'],
    ['Encontre uma igreja', '#igrejas', 'igreja perto cidade bairro filiacao'],
    ['Agenda', '#agenda', 'eventos datas calendario assembleia dia da biblia natal'],
    ['Notícias', '#agenda', 'noticias novidades'],
    ['Fotos da 126ª Assembleia', '#fotos', 'fotos galeria assembleia'],
    ['Organizações', '#organizacoes', 'ufmbpe jubape opbb embaixadores mensageiras ambepe aepbpe umhbpe diaconos'],
    ['Instituições', '#instituicoes', 'seminario colegio americano batista sec cblt silvania'],
    ['Cursos e capacitações', '#cursos', 'capacitare academia de lideres ebd curso'],
    ['Portal da Transparência', '#rodape', 'orcamento despesas receitas transparencia'],
    ['Fale conosco', '#rodape', 'contato telefone email endereco whatsapp'],
  ];
  const busca = $('#busca'), bInput = $('#busca-input'), bRes = $('#busca-res');
  let bAtivo = 0;
  const renderBusca = () => {
    const q = norm(bInput.value);
    const res = PAGINAS.filter(([t, , k]) => !q || norm(t + ' ' + k).includes(q));
    bAtivo = Math.min(bAtivo, Math.max(res.length - 1, 0));
    bRes.innerHTML = res.length
      ? res.map(([t, h], i) => `<li><a href="${h}" class="${i === bAtivo ? 'is-active' : ''}">${esc(t)}<span>Ir para a seção</span></a></li>`).join('')
      : `<li class="search__empty">Nada encontrado para “${esc(bInput.value)}”.</li>`;
  };
  const openBusca = () => {
    lastFocus = document.activeElement;
    busca.hidden = false; bInput.value = ''; bAtivo = 0; renderBusca();
    requestAnimationFrame(() => requestAnimationFrame(() => busca.classList.add('is-open')));
    setTimeout(() => bInput.focus(), 30);
  };
  const closeBusca = () => {
    if (busca.hidden) return;
    busca.classList.remove('is-open');
    setTimeout(() => { busca.hidden = true; }, reduce.matches ? 0 : 160);
    if (lastFocus) lastFocus.focus();
  };
  $('#abrir-busca').addEventListener('click', openBusca);
  bInput.addEventListener('input', () => { bAtivo = 0; renderBusca(); });
  bInput.addEventListener('keydown', (e) => {
    const links = $$('a', bRes);
    if (e.key === 'ArrowDown') { e.preventDefault(); bAtivo = Math.min(bAtivo + 1, links.length - 1); renderBusca(); }
    if (e.key === 'ArrowUp') { e.preventDefault(); bAtivo = Math.max(bAtivo - 1, 0); renderBusca(); }
    if (e.key === 'Enter' && links[bAtivo]) { e.preventDefault(); links[bAtivo].click(); }
  });
  busca.addEventListener('click', (e) => { if (e.target === busca || e.target.closest('a')) closeBusca(); });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeAll(); closeDrawer(); closeBusca(); }
    if (e.key === '/' && !/input|textarea/i.test(document.activeElement.tagName)) { e.preventDefault(); openBusca(); }
  });

  /* ---------- Abas com clip-path reveal ---------- */
  const tabs = $$('.tab');
  const ink = $('.tabs__ink');
  const moveInk = (tab) => { ink.style.width = tab.offsetWidth + 'px'; ink.style.transform = `translateX(${tab.offsetLeft}px)`; };
  let tabAtual = 1;
  const selectTab = (tab, focus) => {
    const n = Number(tab.id.split('-')[1]);
    if (n === tabAtual) return;
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      $('#' + t.getAttribute('aria-controls')).hidden = !on;
    });
    moveInk(tab);
    $$('[data-tab-img]').forEach((f) => {
      const k = Number(f.dataset.tabImg);
      f.classList.remove('is-prev');
      if (k === tabAtual) { f.classList.remove('is-active'); f.classList.add('is-prev'); }
      else if (k !== n) f.classList.remove('is-active');
    });
    const nova = $(`[data-tab-img="${n}"]`);
    void nova.offsetWidth;
    nova.classList.add('is-active');
    const anterior = $(`[data-tab-img="${tabAtual}"]`);
    setTimeout(() => anterior.classList.remove('is-prev'), reduce.matches ? 0 : 820);
    tabAtual = n;
    if (focus) tab.focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => selectTab(t));
    t.addEventListener('keydown', (e) => {
      const dir = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (dir) { e.preventDefault(); selectTab(tabs[(i + dir + tabs.length) % tabs.length], true); }
    });
  });
  const ioTabs = new IntersectionObserver((ents) => ents.forEach((en) => {
    if (en.isIntersecting) { $('[data-tab-img="1"]').classList.add('is-active'); ioTabs.disconnect(); }
  }), { threshold: 0.35 });
  ioTabs.observe($('.tabs__media'));
  const inkRO = new ResizeObserver(() => moveInk($('.tab[aria-selected="true"]')));
  inkRO.observe($('.tabs__list'));

  /* ---------- Clip-path reveal ligado ao scroll ---------- */
  const unveil = $('.unveil');
  let ticking = false;
  const updateUnveil = () => {
    ticking = false;
    if (reduce.matches) { unveil.style.setProperty('--p', 1); return; }
    const r = unveil.getBoundingClientRect();
    const range = unveil.offsetHeight - window.innerHeight;
    // começa a abrir quando a linha chega ao meio da tela e termina em ~75% do percurso fixo
    const start = window.innerHeight * 0.5;
    const p = Math.min(1, Math.max(0, (start - r.top) / (range * 0.75 + start)));
    const eased = 1 - Math.pow(1 - p, 3);
    unveil.style.setProperty('--p', eased.toFixed(4));
  };
  window.addEventListener('scroll', () => {
    onScrollHeader();
    if (!ticking) { ticking = true; requestAnimationFrame(updateUnveil); }
  }, { passive: true });
  window.addEventListener('resize', updateUnveil);
  updateUnveil();

  /* ---------- Galeria ---------- */
  const track = $('#galeria');
  const [prevBtn, nextBtn] = $$('[data-gal]');
  const step = () => (track.firstElementChild?.offsetWidth || 300) + 14;
  $$('[data-gal]').forEach((b) => b.addEventListener('click', () => track.scrollBy({ left: Number(b.dataset.gal) * step(), behavior: reduce.matches ? 'auto' : 'smooth' })));
  track.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); nextBtn.click(); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); prevBtn.click(); }
  });
  const galState = () => {
    prevBtn.disabled = track.scrollLeft < 4;
    nextBtn.disabled = track.scrollLeft + track.clientWidth > track.scrollWidth - 4;
  };
  track.addEventListener('scroll', galState, { passive: true });
  const galRO = new ResizeObserver(galState);
  galRO.observe(track);

  /* ---------- Encontre uma igreja ---------- */
  const chipsEl = $('#regioes'), lista = $('#igreja-lista'), total = $('#igreja-total'), campo = $('#igreja-busca');
  let regiao = 'Todas';
  let verTodas = false;
  const compacto = window.matchMedia('(max-width: 900px)');
  chipsEl.innerHTML = REGIOES.map((r) => `<button class="chip" type="button" aria-pressed="${r === regiao}">${esc(r)}</button>`).join('');
  const maps = (c) => 'https://www.google.com/maps/search/' + encodeURIComponent(`${c.nome} ${c.cidade} PE`);
  const renderIgrejas = () => {
    const q = norm(campo.value);
    const res = IGREJAS.filter((c) => (regiao === 'Todas' || c.regiao === regiao) && (!q || norm(`${c.nome} ${c.cidade} ${c.bairro}`).includes(q)));
    total.textContent = res.length === 1 ? '1 igreja encontrada' : `${res.length} igrejas encontradas`;
    const mostrar = compacto.matches && !verTodas ? res.slice(0, 6) : res;
    lista.innerHTML = res.length
      ? mostrar.map((c, i) => `
        <li class="church" style="--i:${Math.min(i, 8)}">
          <span class="church__ico"><img src="assets/logo/cbpe-simbolo.png" alt=""></span>
          <div><h3>${esc(c.nome)}</h3><p>${esc(c.bairro)} · ${esc(c.cidade)} · ${esc(c.regiao)}</p></div>
          <a class="church__go" href="${maps(c)}" target="_blank" rel="noopener">Como chegar</a>
        </li>`).join('') + (mostrar.length < res.length ? `<li class="church-more"><button class="pill pill--ghost" type="button" id="igreja-mais">Mostrar todas (${res.length})</button></li>` : '')
      : `<li class="church-empty">Nenhuma igreja para “${esc(campo.value)}”${regiao !== 'Todas' ? ` em ${esc(regiao)}` : ''}. Tente outra cidade ou fale com a secretaria da CBPE.</li>`;
  };
  chipsEl.addEventListener('click', (e) => {
    const b = e.target.closest('.chip');
    if (!b) return;
    regiao = b.textContent;
    $$('.chip', chipsEl).forEach((c) => c.setAttribute('aria-pressed', String(c === b)));
    renderIgrejas();
  });
  campo.addEventListener('input', renderIgrejas);
  lista.addEventListener('click', (e) => { if (e.target.closest('#igreja-mais')) { verTodas = true; renderIgrejas(); } });
  compacto.addEventListener('change', renderIgrejas);
  renderIgrejas();

  /* ---------- Contadores ---------- */
  const countUp = (el) => {
    const alvo = Number(el.dataset.count);
    if (reduce.matches) { el.textContent = alvo; return; }
    const t0 = performance.now(), dur = 1200;
    const tick = (t) => {
      const k = Math.min(1, (t - t0) / dur);
      el.textContent = Math.round(alvo * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  /* ---------- Revelação ao rolar ---------- */
  const groups = new Map();
  $$('[data-reveal]').forEach((el) => {
    const key = el.parentElement;
    const i = groups.get(key) || 0;
    el.style.setProperty('--i', Math.min(i, 6));
    groups.set(key, i + 1);
  });
  const ioReveal = new IntersectionObserver((ents) => ents.forEach((en) => {
    if (!en.isIntersecting) return;
    en.target.classList.add('is-in');
    const n = $('[data-count]', en.target);
    if (n) countUp(n);
    ioReveal.unobserve(en.target);
  }), { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
  $$('[data-reveal]').forEach((el) => ioReveal.observe(el));

  /* ---------- Entrada do hero ---------- */
  const ready = () => requestAnimationFrame(() => document.body.classList.add('is-ready'));
  if (document.fonts && document.fonts.ready) Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 600))]).then(ready);
  else ready();
}
