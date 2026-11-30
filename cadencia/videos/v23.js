const VIDEO = { id: 'cronograma-dezembro', dur: 11.5, topo: 'Cadência Med', topo2: 'Cronograma pronto', cenas: [
  { t0: 0, t1: 2.0, bg: ['#3b1d8f', '#0e7490'], blocos: [
    { tipo: 'relogio', t: -1, y: 250, rot: 'Domingo', texto: '23:00' },
    { tipo: 'head', t: -1.6, passo: .1, top: 720, size: 100, texto: 'POV: domingo *23h*, montando o cronograma de *dezembro* na mão' } ] },
  { t0: 2.0, t1: 4.2, bg: ['#7c2d12', '#1e3a8a'], blocos: [
    { tipo: 'carimbo', t: 2.0, x: 230, y: 330, texto: 'DE NOVO', rot: -7 },
    { tipo: 'head', t: 2.4, passo: .1, top: 720, size: 104, texto: 'Igual em *novembro*. E em *outubro*' } ] },
  { t0: 4.2, t1: 9.1, bg: ['#3b1d8f', '#0e7490'], blocos: [
    { tipo: 'head', t: 4.22, passo: .1, texto: 'No Cadência Med o cronograma *já vem* ^pronto^' },
    { tipo: 'tela', t: 4.5, y: 760, rot: 'Tela real: cronograma no Cadência Med', img: 'prints/cronograma.jpg', iw: 1440, recorte: [298, 126, 348, 190] },
    { tipo: 'head', t: 7.3, passo: .08, top: 1350, size: 72, texto: 'POV: domingo *23h*, montando o cronograma de *dezembro* na mão' } ] },
  { t0: 9.1, t1: 11.5, bg: ['#5b21b6', '#0e7490'], blocos: [{ tipo: 'fim', t: 9.15, a: 'Teste <span class="hl">3 dias</span> grátis', b: 'Sem cartão · tudo liberado', c: 'Black Friday · manda BLACK no direct' }] } ] };
