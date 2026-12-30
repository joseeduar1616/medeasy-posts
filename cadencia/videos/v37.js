const VIDEO = { id: 'escala-janeiro', dur: 11.5, topo: 'Cadência Med', topo2: 'Internato', cenas: [
  { t0: 0, t1: 2.0, bg: ['#3b1d8f', '#0e7490'], blocos: [
    { tipo: 'head', t: -1.6, passo: .1, top: 300, size: 100, texto: 'POV: 23h e a *escala de janeiro* do internato chegou no grupo' },
    { tipo: 'chips', t: -1.2, y: 1060, lista: [{ k: 'Grupo da turma', v: '23:00' }] } ] },
  { t0: 2.0, t1: 4.2, bg: ['#7c2d12', '#1e3a8a'], blocos: [
    { tipo: 'carimbo', t: 2.0, x: 250, y: 330, texto: 'ESCALA', rot: -7 },
    { tipo: 'head', t: 2.4, passo: .1, top: 720, size: 104, texto: 'Estágio, plantão e a *revisão* tentando caber' } ] },
  { t0: 4.2, t1: 9.1, bg: ['#3b1d8f', '#0e7490'], blocos: [
    { tipo: 'head', t: 4.22, passo: .1, texto: 'No Cadência Med a escala vai pra ^agenda da semana^' },
    { tipo: 'tela', t: 4.5, y: 760, rot: 'Tela real: a agenda da semana no Cadência Med', img: 'prints/rotina.jpg', iw: 1080, recorte: [205, 378, 620, 297] },
    { tipo: 'head', t: 7.3, passo: .08, top: 1350, size: 66, texto: 'POV: 23h e a *escala de janeiro* do internato chegou no grupo' } ] },
  { t0: 9.1, t1: 11.5, bg: ['#5b21b6', '#0e7490'], blocos: [{ tipo: 'fim', t: 9.15, a: 'Teste <span class="hl">3 dias</span> grátis', b: 'Sem cartão · tudo liberado' }] } ] };
