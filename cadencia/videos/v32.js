const VIDEO = { id: 'recesso-foco-20h', dur: 11.5, topo: 'Cadência Med', topo2: 'Foco', cenas: [
  { t0: 0, t1: 2.0, bg: ['#3b1d8f', '#0e7490'], blocos: [
    { tipo: 'relogio', t: -1, y: 250, rot: 'Domingo', texto: '20:00' },
    { tipo: 'head', t: -1.6, passo: .1, top: 720, size: 100, texto: 'POV: domingo *20h*, recesso, e o Foco mostra quanto você *estudou hoje*' } ] },
  { t0: 2.0, t1: 4.2, bg: ['#7c2d12', '#1e3a8a'], blocos: [
    { tipo: 'carimbo', t: 2.0, x: 270, y: 330, texto: 'RECESSO', rot: -7 },
    { tipo: 'head', t: 2.4, passo: .1, top: 720, size: 104, texto: 'E você jurava que ia *adiantar tudo*' } ] },
  { t0: 4.2, t1: 9.1, bg: ['#3b1d8f', '#0e7490'], blocos: [
    { tipo: 'head', t: 4.22, passo: .1, texto: 'O *Foco* do Cadência Med conta os ^minutos de verdade^' },
    { tipo: 'tela', t: 4.5, y: 760, rot: 'Tela real: Foco no Cadência Med', img: 'prints/foco.jpg', iw: 1440, recorte: [560, 366, 400, 158] },
    { tipo: 'head', t: 7.3, passo: .08, top: 1290, size: 72, texto: 'POV: domingo *20h*, recesso, e o Foco mostra quanto você *estudou hoje*' } ] },
  { t0: 9.1, t1: 11.5, bg: ['#5b21b6', '#0e7490'], blocos: [{ tipo: 'fim', t: 9.15, a: 'Teste <span class="hl">3 dias</span> grátis', b: 'Sem cartão · tudo liberado' }] } ] };
