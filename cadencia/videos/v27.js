const VIDEO = { id: 'ceia-dia-24', dur: 11.5, topo: 'Cadência Med', topo2: 'Revisão', cenas: [
  { t0: 0, t1: 2.0, bg: ['#3b1d8f', '#0e7490'], blocos: [
    { tipo: 'head', t: -1.6, passo: .1, top: 300, size: 100, texto: 'POV: a ceia é *dia 24* e a revisão de Cardio vence *dia 24*' },
    { tipo: 'chips', t: -1.2, y: 820, lista: [{ k: 'Ceia de Natal', v: '24/12' }, { k: 'Revisão de Cardio', v: 'vence 24/12' }] } ] },
  { t0: 2.0, t1: 4.2, bg: ['#7c2d12', '#1e3a8a'], blocos: [
    { tipo: 'carimbo', t: 2.0, x: 250, y: 330, texto: 'DIA 24', rot: -7 },
    { tipo: 'head', t: 2.4, passo: .1, top: 720, size: 104, texto: 'E você só lembrou *na hora do amigo secreto*' } ] },
  { t0: 4.2, t1: 9.1, bg: ['#3b1d8f', '#0e7490'], blocos: [
    { tipo: 'head', t: 4.22, passo: .1, texto: 'No Cadência Med cada revisão tem a ^data na tela^' },
    { tipo: 'tela', t: 4.5, y: 760, rot: 'Tela real: a escada de revisão no Cadência Med', img: 'prints/revisoes.jpg', iw: 1440, recorte: [295, 225, 660, 190], zoom: 1.04 },
    { tipo: 'head', t: 7.3, passo: .08, top: 1350, size: 72, texto: 'POV: a ceia é *dia 24* e a revisão de Cardio vence *dia 24*' } ] },
  { t0: 9.1, t1: 11.5, bg: ['#5b21b6', '#0e7490'], blocos: [{ tipo: 'fim', t: 9.15, a: 'Teste <span class="hl">3 dias</span> grátis', b: 'Sem cartão · tudo liberado' }] } ] };
