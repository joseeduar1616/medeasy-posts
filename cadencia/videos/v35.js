const VIDEO = { id: 'revisao-internato-janeiro', dur: 11.5, topo: 'Cadência Med', topo2: 'Internato', cenas: [
  { t0: 0, t1: 2.0, bg: ['#3b1d8f', '#0e7490'], blocos: [
    { tipo: 'head', t: -1.6, passo: .1, top: 300, size: 100, texto: 'POV: você disse *“a revisão do internato eu faço em janeiro”*' },
    { tipo: 'chips', t: -1.2, y: 1000, lista: [{ k: 'Revisão do internato', v: 'em janeiro' }] } ] },
  { t0: 2.0, t1: 4.2, bg: ['#7c2d12', '#1e3a8a'], blocos: [
    { tipo: 'carimbo', t: 2.0, x: 230, y: 330, texto: 'JANEIRO', rot: -7 },
    { tipo: 'head', t: 2.4, passo: .1, top: 720, size: 104, texto: 'E janeiro chegou com *a revisão inteira acumulada*' } ] },
  { t0: 4.2, t1: 9.1, bg: ['#3b1d8f', '#0e7490'], blocos: [
    { tipo: 'head', t: 4.22, passo: .1, texto: 'No Cadência Med cada aula volta ^no dia certo^' },
    { tipo: 'tela', t: 4.5, y: 760, rot: 'Tela real: a escada de revisão no Cadência Med', img: 'prints/revisoes.jpg', iw: 1440, recorte: [295, 225, 660, 190], zoom: 1.04 },
    { tipo: 'head', t: 7.3, passo: .08, top: 1350, size: 62, texto: 'POV: você disse *“a revisão do internato eu faço em janeiro”*' } ] },
  { t0: 9.1, t1: 11.5, bg: ['#5b21b6', '#0e7490'], blocos: [{ tipo: 'fim', t: 9.15, a: 'Teste <span class="hl">3 dias</span> grátis', b: 'Sem cartão · tudo liberado' }] } ] };
