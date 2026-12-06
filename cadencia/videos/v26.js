const VIDEO = { id: 'domingo-21h-de-verdade', dur: 11.5, topo: 'Cadência Med', topo2: 'Tela Hoje', cenas: [
  { t0: 0, t1: 2.0, bg: ['#3b1d8f', '#0e7490'], blocos: [
    { tipo: 'relogio', t: -1, y: 250, rot: 'Domingo', texto: '21:00' },
    { tipo: 'head', t: -1.6, passo: .1, top: 720, size: 100, texto: 'POV: domingo *21h* e você descobre quanto estudou *de verdade* na semana' } ] },
  { t0: 2.0, t1: 4.2, bg: ['#7c2d12', '#1e3a8a'], blocos: [
    { tipo: 'carimbo', t: 2.0, x: 200, y: 330, texto: 'DE VERDADE', rot: -7 },
    { tipo: 'head', t: 2.4, passo: .1, top: 720, size: 104, texto: 'E você jurava que tinha estudado *a semana toda*' } ] },
  { t0: 4.2, t1: 9.1, bg: ['#3b1d8f', '#0e7490'], blocos: [
    { tipo: 'head', t: 4.22, passo: .1, texto: 'A tela Hoje do Cadência Med mostra o tempo ^do dia e da semana^' },
    { tipo: 'tela', t: 4.5, y: 760, rot: 'Tela real: Hoje no Cadência Med', img: 'prints/hoje.jpg', iw: 1440, recorte: [295, 285, 520, 110] },
    { tipo: 'head', t: 7.3, passo: .08, top: 1350, size: 72, texto: 'POV: domingo *21h* e você descobre quanto estudou *de verdade* na semana' } ] },
  { t0: 9.1, t1: 11.5, bg: ['#5b21b6', '#0e7490'], blocos: [{ tipo: 'fim', t: 9.15, a: 'Teste <span class="hl">3 dias</span> grátis', b: 'Sem cartão · tudo liberado' }] } ] };
