const VIDEO = { id: 'plantao-sabado-flashcards', dur: 11.5, topo: 'Cadência Med', topo2: 'Internato', cenas: [
  { t0: 0, t1: 2.0, bg: ['#3b1d8f', '#0e7490'], blocos: [
    { tipo: 'head', t: -1.6, passo: .1, top: 300, size: 100, texto: 'POV: plantão de *sábado* no internato e a revisão de hoje são só os *flashcards*' },
    { tipo: 'chips', t: -1.2, y: 960, lista: [{ k: 'Sábado', v: 'plantão' }, { k: 'Revisão de hoje', v: 'flashcards' }] } ] },
  { t0: 2.0, t1: 4.2, bg: ['#7c2d12', '#1e3a8a'], blocos: [
    { tipo: 'carimbo', t: 2.0, x: 260, y: 330, texto: 'SÓ ISSO', rot: -7 },
    { tipo: 'head', t: 2.4, passo: .1, top: 720, size: 104, texto: 'E dá pra fazer *entre um paciente e outro*' } ] },
  { t0: 4.2, t1: 9.1, bg: ['#3b1d8f', '#0e7490'], blocos: [
    { tipo: 'head', t: 4.22, passo: .1, size: 94, texto: 'No Cadência Med os ^flashcards^ saem prontos do PDF da aula' },
    { tipo: 'tela', t: 4.5, y: 690, rot: 'Tela real: flashcards com IA no Cadência Med', img: 'prints/cartoes_ia.jpg', iw: 1080, recorte: [210, 0, 840, 450], zoom: 1 },
    { tipo: 'head', t: 7.3, passo: .08, top: 1330, size: 62, texto: 'POV: plantão de *sábado* no internato e a revisão de hoje são só os *flashcards*' } ] },
  { t0: 9.1, t1: 11.5, bg: ['#5b21b6', '#0e7490'], blocos: [{ tipo: 'fim', t: 9.15, a: 'Teste <span class="hl">3 dias</span> grátis', b: 'Sem cartão · tudo liberado' }] } ] };
