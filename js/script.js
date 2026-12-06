/* =========================================================
   Sol Produções Aéreas — interações do site
   Desenvolvido por MLP Studio
   ========================================================= */
(() => {
  'use strict';

  const WHATSAPP = '5511990104196';
  const reduzMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const temMouse = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  const topo = document.getElementById('topo');
  const progresso = topo ? topo.querySelector('.topo__progresso') : null;
  const hero = document.getElementById('inicio');
  const heroMidia = hero ? hero.querySelector('.hero__midia') : null;
  const heroCamadas = hero ? Array.from(hero.querySelectorAll('.hero__titulo, .hero__texto, .busca')) : [];
  const botaoWhats = document.querySelector('.flutuante-whats');
  const botaoTopo = document.querySelector('.voltar-topo');

  /* ---------- Mensagem do WhatsApp (usada pela barra do topo e pelo formulário) ---------- */
  const linkWhats = (texto) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;
  function comporMensagem({ nome = '', servico = '', cidade = '', detalhes = '' } = {}) {
    let texto = 'Olá! Vim pelo site da Sol Produções Aéreas.';
    if (nome) texto += ` Meu nome é ${nome}.`;
    if (servico === 'orientacao') texto += ' Gostaria de ajuda para escolher o serviço';
    else if (servico) texto += ` Gostaria de um orçamento de ${servico}`;
    else texto += ' Gostaria de um orçamento';
    if (cidade === 'outra') texto += ' em outra cidade';
    else if (cidade) texto += ` em ${cidade}`;
    texto += '.';
    if (detalhes) texto += `\n\nDetalhes: ${detalhes}`;
    return texto;
  }

  /* ---------- Ano no rodapé ---------- */
  const ano = document.getElementById('ano');
  if (ano) ano.textContent = String(new Date().getFullYear());

  /* ---------- Parallax suave ---------- */
  const elementosParallax = reduzMovimento ? [] : Array.from(document.querySelectorAll('[data-parallax]'));
  function aplicarParallax() {
    const alturaTela = window.innerHeight;
    elementosParallax.forEach((el) => {
      const caixa = el.getBoundingClientRect();
      if (caixa.bottom < -200 || caixa.top > alturaTela + 200) return;
      const velocidade = parseFloat(el.dataset.parallax) || 0;
      const distancia = caixa.top + caixa.height / 2 - alturaTela / 2;
      el.style.setProperty('--desloca', `${(distancia * velocidade).toFixed(1)}px`);
    });
  }

  /* ---------- Abertura: ao rolar, a foto desce devagar e o texto sai de cena ---------- */
  function sairDoHero(y) {
    if (!hero || !heroMidia || reduzMovimento) return;
    const altura = hero.offsetHeight || 1;
    if (y > altura * 1.1) return;
    const h = Math.min(Math.max(y / altura, 0), 1);
    heroMidia.style.transform = `translate3d(0, ${(h * 16).toFixed(2)}%, 0) scale(${(1 + h * 0.06).toFixed(4)})`;
    const opacidade = Math.min(1, Math.max(0, 1 - (h - 0.1) * 1.8));
    heroCamadas.forEach((camada, i) => {
      camada.style.opacity = opacidade.toFixed(3);
      camada.style.translate = `0 ${(-h * (80 - i * 22)).toFixed(1)}px`;
    });
  }

  /* ---------- Frase que acende palavra por palavra ---------- */
  const frases = [];
  if (!reduzMovimento) {
    document.querySelectorAll('[data-acender]').forEach((el) => {
      const palavras = [];
      const andador = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      const nos = [];
      while (andador.nextNode()) nos.push(andador.currentNode);
      nos.forEach((no) => {
        const fragmento = document.createDocumentFragment();
        no.textContent.split(/(\s+)/).forEach((parte) => {
          if (!parte) return;
          if (/^\s+$/.test(parte)) { fragmento.appendChild(document.createTextNode(parte)); return; }
          const span = document.createElement('span');
          span.className = 'palavra';
          span.textContent = parte;
          fragmento.appendChild(span);
          palavras.push(span);
        });
        no.parentNode.replaceChild(fragmento, no);
      });
      el.classList.add('acender');
      frases.push({ el, palavras });
    });
  }
  function acenderFrases() {
    const alturaTela = window.innerHeight;
    const inicio = alturaTela * 0.9;
    const fim = alturaTela * 0.6; // a frase termina de acender ainda no meio da tela
    frases.forEach(({ el, palavras }) => {
      const caixa = el.getBoundingClientRect();
      const percurso = caixa.height + (inicio - fim);
      const p = Math.min(Math.max((inicio - caixa.top) / percurso, 0), 1);
      const acesas = Math.round(p * palavras.length);
      palavras.forEach((palavra, i) => palavra.classList.toggle('acesa', i < acesas));
    });
  }

  /* ---------- Trabalhos: a foto fica presa na tela e vai do dia à noite ---------- */
  const palco = document.getElementById('palco');
  let moverPalco = () => {};
  if (palco && !reduzMovimento) {
    const fotos = Array.from(palco.querySelectorAll('.foto'));
    const numero = palco.querySelector('.palco__numero');
    const segmentos = Array.from(palco.querySelectorAll('.palco__segmento i'));
    if (fotos.length) {
      palco.classList.add('palco--ativo');
      // agora as fotos ocupam a tela inteira: o navegador escolhe o arquivo maior
      fotos.forEach((foto) => {
        const img = foto.querySelector('img');
        if (img) img.sizes = '100vw';
      });
      let atual = 0;
      fotos[0].classList.add('ativa');
      moverPalco = () => {
        const percurso = palco.offsetHeight - window.innerHeight;
        if (percurso <= 0) return;
        const p = Math.min(Math.max(-palco.getBoundingClientRect().top / percurso, 0), 0.9999);
        const posicao = p * fotos.length;
        const indice = Math.floor(posicao);
        if (indice !== atual) {
          fotos[atual].classList.remove('ativa');
          fotos[indice].classList.add('ativa');
          atual = indice;
          if (numero) numero.textContent = String(indice + 1).padStart(2, '0');
        }
        segmentos.forEach((segmento, i) => {
          segmento.style.transform = `scaleX(${Math.min(Math.max(posicao - i, 0), 1).toFixed(3)})`;
        });
      };
    }
  }

  /* ---------- Menu, barra de progresso e botões flutuantes ---------- */
  let agendado = false;
  function aoRolar() {
    const y = window.scrollY;
    const maximo = document.documentElement.scrollHeight - window.innerHeight;
    if (topo) topo.classList.toggle('is-rolado', y > 24);
    if (progresso) progresso.style.transform = `scaleX(${maximo > 0 ? Math.min(y / maximo, 1) : 0})`;
    const alturaHero = hero ? hero.offsetHeight : 600;
    if (botaoWhats) botaoWhats.classList.toggle('is-visivel', y > alturaHero * 0.55);
    if (botaoTopo) botaoTopo.classList.toggle('is-visivel', y > window.innerHeight * 1.4);
    aplicarParallax();
    sairDoHero(y);
    acenderFrases();
    moverPalco();
    agendado = false;
  }
  window.addEventListener('scroll', () => {
    if (!agendado) { agendado = true; window.requestAnimationFrame(aoRolar); }
  }, { passive: true });
  window.addEventListener('resize', aoRolar, { passive: true });
  aoRolar();

  /* ---------- Entrada progressiva dos elementos ---------- */
  const revelaveis = document.querySelectorAll('.revela, .revela-img');
  if (reduzMovimento || !('IntersectionObserver' in window)) {
    revelaveis.forEach((el) => el.classList.add('is-visivel'));
  } else {
    const observadorRevela = new IntersectionObserver((entradas) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add('is-visivel');
          observadorRevela.unobserve(entrada.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    revelaveis.forEach((el) => observadorRevela.observe(el));
  }

  /* ---------- Link ativo no menu ---------- */
  const linksMenu = Array.from(document.querySelectorAll('.topo__nav a[href^="#"]'));
  const secoes = linksMenu
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);
  if ('IntersectionObserver' in window && secoes.length) {
    const observadorSecao = new IntersectionObserver((entradas) => {
      entradas.forEach((entrada) => {
        if (!entrada.isIntersecting) return;
        const id = `#${entrada.target.id}`;
        linksMenu.forEach((link) => {
          const ativo = link.getAttribute('href') === id;
          link.classList.toggle('ativo', ativo);
          if (ativo) link.setAttribute('aria-current', 'true');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    secoes.forEach((secao) => observadorSecao.observe(secao));
  }

  /* ---------- Menu do celular: fecha e depois rola até a seção ---------- */
  const menuCelular = document.getElementById('menu-celular');
  if (menuCelular && window.bootstrap) {
    const offcanvas = bootstrap.Offcanvas.getOrCreateInstance(menuCelular);
    let destino = null;
    menuCelular.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener('click', (evento) => {
        evento.preventDefault();
        destino = document.querySelector(link.getAttribute('href'));
        offcanvas.hide();
      });
    });
    menuCelular.addEventListener('hidden.bs.offcanvas', () => {
      if (destino) {
        destino.scrollIntoView({ behavior: reduzMovimento ? 'auto' : 'smooth' });
        history.replaceState(null, '', `#${destino.id}`);
        destino = null;
      }
    });
    // Se a tela crescer com o menu aberto, fecha o menu
    window.addEventListener('resize', () => {
      if (window.innerWidth >= 1200) offcanvas.hide();
    }, { passive: true });
  }

  /* ---------- Galeria ampliada ---------- */
  const modalGaleria = document.getElementById('galeria');
  const carrosselEl = document.getElementById('galeria-carrossel');
  const contador = document.getElementById('galeria-contador');
  if (modalGaleria && carrosselEl && window.bootstrap) {
    const itens = carrosselEl.querySelectorAll('.carousel-item');
    const carrossel = bootstrap.Carousel.getOrCreateInstance(carrosselEl, { interval: false, touch: true, keyboard: false, wrap: true });
    const modal = bootstrap.Modal.getOrCreateInstance(modalGaleria);
    const atualizarContador = (indice) => {
      if (contador) contador.textContent = `${indice + 1} / ${itens.length}`;
    };

    let origem = null;
    document.querySelectorAll('[data-foto]').forEach((botao) => {
      botao.addEventListener('click', () => {
        const indice = Number(botao.dataset.foto) || 0;
        itens.forEach((item, i) => item.classList.toggle('active', i === indice));
        atualizarContador(indice);
        origem = botao;
        modal.show(botao);
      });
    });
    modalGaleria.addEventListener('hidden.bs.modal', () => {
      if (origem && origem.offsetParent !== null) origem.focus({ preventScroll: true });
      origem = null;
    });
    carrosselEl.addEventListener('slid.bs.carousel', (evento) => atualizarContador(evento.to));
    modalGaleria.addEventListener('keydown', (evento) => {
      if (evento.target.matches('input')) return; // a régua do zoom usa as setas
      if (evento.key === 'ArrowLeft') { evento.preventDefault(); carrossel.prev(); }
      if (evento.key === 'ArrowRight') { evento.preventDefault(); carrossel.next(); }
    });

    /* Zoom de 100% a 300%: botões − e +, régua, rodinha do mouse, pinça com dois dedos,
       teclas + e −, ou clique/toque na foto (liga em 200% e desliga). Com zoom, a foto
       acompanha o mouse; no toque, arrastar o dedo passeia pela foto sem trocar de foto. */
    const regua = modalGaleria.querySelector('.galeria__zoom-regua');
    const valor = modalGaleria.querySelector('.galeria__zoom-valor');
    const botaoMenos = modalGaleria.querySelector('[data-zoom="menos"]');
    const botaoMais = modalGaleria.querySelector('[data-zoom="mais"]');
    const caixa = carrosselEl.querySelector('.carousel-inner');
    const ZOOM_MIN = 1;
    const ZOOM_MAX = 3;
    const limitar = (v, min = 0, max = 100) => Math.min(Math.max(v, min), max);
    let nivel = 1;
    let arraste = null;
    let pinca = null;
    const toques = new Map();
    const fotoAtiva = () => carrosselEl.querySelector('.carousel-item.active img');
    const pontoNaCaixa = (x, y) => {
      const r = caixa.getBoundingClientRect();
      return [(x - r.left) / r.width * 100, (y - r.top) / r.height * 100];
    };
    const definirZoom = (novo, x, y) => {
      nivel = Math.round(limitar(novo, ZOOM_MIN, ZOOM_MAX) * 100) / 100;
      const img = fotoAtiva();
      if (img) {
        if (x !== undefined) img.style.transformOrigin = `${limitar(x)}% ${limitar(y)}%`;
        img.style.transform = nivel > 1 ? `scale(${nivel})` : '';
      }
      modalGaleria.classList.toggle('galeria--zoom', nivel > 1);
      const porcento = Math.round(nivel * 100);
      if (regua) regua.value = porcento;
      if (valor) valor.textContent = `${porcento}%`;
      if (botaoMenos) botaoMenos.disabled = nivel <= ZOOM_MIN;
      if (botaoMais) botaoMais.disabled = nivel >= ZOOM_MAX;
    };
    if (botaoMenos) botaoMenos.addEventListener('click', () => definirZoom(nivel - 0.25));
    if (botaoMais) botaoMais.addEventListener('click', () => definirZoom(nivel + 0.25));
    if (regua) regua.addEventListener('input', () => definirZoom(Number(regua.value) / 100));
    caixa.addEventListener('wheel', (evento) => {
      evento.preventDefault();
      definirZoom(nivel * (evento.deltaY < 0 ? 1.12 : 1 / 1.12), ...pontoNaCaixa(evento.clientX, evento.clientY));
    }, { passive: false });
    modalGaleria.addEventListener('keydown', (evento) => {
      if (evento.key === '+' || evento.key === '=') { evento.preventDefault(); definirZoom(nivel + 0.25); }
      if (evento.key === '-') { evento.preventDefault(); definirZoom(nivel - 0.25); }
    });
    carrosselEl.querySelectorAll('.carousel-item img').forEach((img) => {
      img.addEventListener('pointerdown', (evento) => {
        toques.set(evento.pointerId, [evento.clientX, evento.clientY]);
        if (toques.size === 2) {
          const [a, b] = [...toques.values()];
          pinca = { distancia: Math.hypot(a[0] - b[0], a[1] - b[1]) || 1, nivel };
          arraste = null;
          modalGaleria.classList.add('galeria--gesto');
        } else {
          const origem = (img.style.transformOrigin || '50% 50%').split(' ').map(parseFloat);
          arraste = { x: evento.clientX, y: evento.clientY, origem, moveu: false };
        }
        if (nivel > 1 || pinca) evento.stopPropagation();
      });
      img.addEventListener('pointermove', (evento) => {
        if (toques.has(evento.pointerId)) toques.set(evento.pointerId, [evento.clientX, evento.clientY]);
        if (pinca && toques.size === 2) {
          evento.stopPropagation();
          const [a, b] = [...toques.values()];
          definirZoom(pinca.nivel * Math.hypot(a[0] - b[0], a[1] - b[1]) / pinca.distancia, ...pontoNaCaixa((a[0] + b[0]) / 2, (a[1] + b[1]) / 2));
          return;
        }
        if (nivel <= 1) return;
        evento.stopPropagation();
        if (evento.pointerType === 'mouse') {
          const [x, y] = pontoNaCaixa(evento.clientX, evento.clientY);
          img.style.transformOrigin = `${limitar(x)}% ${limitar(y)}%`;
        } else if (arraste) {
          const dx = evento.clientX - arraste.x;
          const dy = evento.clientY - arraste.y;
          if (Math.abs(dx) + Math.abs(dy) > 8) arraste.moveu = true;
          const fator = 100 / (nivel - 1);
          img.style.transformOrigin = `${limitar(arraste.origem[0] - dx / img.offsetWidth * fator)}% ${limitar(arraste.origem[1] - dy / img.offsetHeight * fator)}%`;
        }
      });
      const soltar = (evento) => {
        toques.delete(evento.pointerId);
        if (nivel > 1 || pinca) evento.stopPropagation();
        if (pinca && toques.size < 2) {
          modalGaleria.classList.remove('galeria--gesto');
          arraste = null;
          if (toques.size === 0) window.setTimeout(() => { pinca = null; }, 80);
        }
      };
      img.addEventListener('pointerup', soltar);
      img.addEventListener('pointercancel', soltar);
      img.addEventListener('click', (evento) => {
        const moveu = arraste && arraste.moveu;
        arraste = null;
        if (moveu || pinca) return;
        if (nivel > 1) { definirZoom(1); return; }
        const r = img.getBoundingClientRect();
        definirZoom(2, (evento.clientX - r.left) / r.width * 100, (evento.clientY - r.top) / r.height * 100);
      });
    });
    carrosselEl.addEventListener('slide.bs.carousel', () => definirZoom(1));
    modalGaleria.addEventListener('hidden.bs.modal', () => definirZoom(1));
  }

  /* ---------- Pedido em 3 passos (contato) ---------- */
  const formulario = document.getElementById('form-orcamento');
  const botaoEnviar = document.getElementById('enviar-whatsapp');
  let sincronizarFormulario = () => {};
  if (formulario && botaoEnviar) {
    const campos = formulario.elements;
    const etapas = Array.from(formulario.querySelectorAll('.etapa'));
    const barra = formulario.querySelector('.trilha__barra i');
    const textoTrilha = document.getElementById('trilha-texto');
    const previa = document.getElementById('previa-texto');
    const botaoVoltar = formulario.querySelector('[data-voltar]');
    const botaoAvancar = formulario.querySelector('[data-avancar]');
    let atual = 0;

    const valorDe = (nome) => (campos[nome] ? String(campos[nome].value || '').trim() : '');
    const montarMensagem = () => {
      const texto = comporMensagem({
        nome: valorDe('nome'),
        servico: valorDe('servico'),
        cidade: valorDe('cidade'),
        detalhes: valorDe('detalhes'),
      });
      botaoEnviar.href = linkWhats(texto);
      if (previa) previa.textContent = texto;
    };

    const mostrarEtapa = (indice, { focar = true, voltando = false } = {}) => {
      atual = Math.min(Math.max(indice, 0), etapas.length - 1);
      etapas.forEach((etapa, i) => {
        etapa.classList.toggle('is-atual', i === atual);
        etapa.classList.toggle('is-voltando', i === atual && voltando);
      });
      if (barra) barra.style.width = `${((atual + 1) / etapas.length) * 100}%`;
      if (textoTrilha) textoTrilha.textContent = `Passo ${atual + 1} de ${etapas.length}`;
      if (botaoVoltar) botaoVoltar.hidden = atual === 0;
      if (botaoAvancar) botaoAvancar.hidden = atual === etapas.length - 1;
      if (focar) {
        etapas[atual].focus({ preventScroll: true });
        const alturaTopo = topo ? topo.offsetHeight : 0;
        if (formulario.getBoundingClientRect().top < alturaTopo) {
          formulario.scrollIntoView({ behavior: reduzMovimento ? 'auto' : 'smooth', block: 'start' });
        }
      }
    };

    if (etapas.length > 1) {
      formulario.classList.add('orcamento--etapas');
      mostrarEtapa(0, { focar: false });

      if (botaoVoltar) botaoVoltar.addEventListener('click', () => mostrarEtapa(atual - 1, { voltando: true }));

      // Com toque ou clique, a escolha já leva ao próximo passo; no teclado, a pessoa usa "Continuar"
      formulario.querySelectorAll('.opcao').forEach((opcao) => {
        opcao.addEventListener('click', (evento) => {
          if (evento.detail === 0) return;
          const entrada = opcao.querySelector('.opcao__input');
          const daEtapa = etapas.indexOf(opcao.closest('.etapa'));
          window.setTimeout(() => {
            if (entrada.checked && atual === daEtapa && atual < etapas.length - 1) mostrarEtapa(atual + 1);
          }, reduzMovimento ? 80 : 420);
        });
      });
      formulario.addEventListener('keydown', (evento) => {
        if (evento.key === 'Enter' && evento.target.matches('.opcao__input')) {
          evento.preventDefault();
          mostrarEtapa(atual + 1);
        }
      });
    }

    formulario.addEventListener('input', montarMensagem);
    formulario.addEventListener('change', montarMensagem);
    formulario.addEventListener('submit', (evento) => {
      evento.preventDefault();
      if (formulario.classList.contains('orcamento--etapas') && atual < etapas.length - 1) {
        mostrarEtapa(atual + 1);
        return;
      }
      montarMensagem();
      botaoEnviar.click();
    });
    montarMensagem();

    // O que a pessoa escolheu na barra do topo já aparece marcado aqui
    sincronizarFormulario = (servico, cidade) => {
      [['servico', servico], ['cidade', cidade]].forEach(([nome, valor]) => {
        if (!valor) return;
        formulario.querySelectorAll(`input[name="${nome}"]`).forEach((entrada) => {
          if (entrada.value === valor) entrada.checked = true;
        });
      });
      montarMensagem();
    };
  }

  /* ---------- Barra de pedido rápido (abertura) ---------- */
  const busca = document.querySelector('.busca');
  if (busca) {
    const seletorServico = busca.querySelector('#busca-servico');
    const seletorCidade = busca.querySelector('#busca-cidade');
    const botaoBusca = busca.querySelector('#busca-enviar');
    const valores = new Map();
    busca.querySelectorAll('.busca__select').forEach((seletor) => {
      const valor = document.createElement('span');
      valor.className = 'busca__valor';
      valor.setAttribute('aria-hidden', 'true');
      seletor.after(valor);
      valores.set(seletor, valor);
    });
    busca.classList.add('busca--js');
    const atualizarBusca = () => {
      valores.forEach((valor, seletor) => {
        const opcao = seletor.options[seletor.selectedIndex];
        valor.textContent = opcao ? opcao.text : '';
        valor.classList.toggle('is-vazio', !seletor.value);
      });
      if (botaoBusca && seletorServico && seletorCidade) {
        botaoBusca.href = linkWhats(comporMensagem({ servico: seletorServico.value, cidade: seletorCidade.value }));
        sincronizarFormulario(seletorServico.value, seletorCidade.value);
      }
    };
    busca.addEventListener('change', atualizarBusca);
    atualizarBusca();
  }

  /* ---------- Microinterações (só com mouse e sem movimento reduzido) ---------- */
  if (temMouse && !reduzMovimento) {
    // Texto do botão que rola para cima no hover
    document.querySelectorAll('.btn-sol, .btn-linha').forEach((botao) => {
      const no = Array.from(botao.childNodes).find((n) => n.nodeType === Node.TEXT_NODE && n.textContent.trim());
      if (!no) return;
      const texto = no.textContent.trim();
      const rolo = document.createElement('span');
      rolo.className = 'rolo';
      const a = document.createElement('span');
      a.className = 'rolo__a';
      a.textContent = texto;
      const b = document.createElement('span');
      b.className = 'rolo__b';
      b.setAttribute('aria-hidden', 'true');
      b.textContent = texto;
      rolo.append(a, b);
      botao.replaceChild(rolo, no);
    });

    // Luz que segue o cursor em painéis e linhas de serviço
    document.querySelectorAll('[data-brilho]').forEach((el) => {
      el.addEventListener('pointermove', (evento) => {
        const caixa = el.getBoundingClientRect();
        el.style.setProperty('--mx', `${Math.round(evento.clientX - caixa.left)}px`);
        el.style.setProperty('--my', `${Math.round(evento.clientY - caixa.top)}px`);
      }, { passive: true });
    });
  }
})();

/* Proteção das fotos: bloqueia o "Salvar imagem" (botão direito e toque longo) e o arrastar das fotos.
   Dificulta a cópia, mas não impede print da tela nem quem baixa pelas ferramentas do navegador. */
document.addEventListener('contextmenu', (evento) => { if (evento.target.closest('img, picture, .foto, .acervo__foto, .galeria')) evento.preventDefault(); });
document.addEventListener('dragstart', (evento) => { if (evento.target.closest('img')) evento.preventDefault(); });
