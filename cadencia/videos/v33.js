const VIDEO = { id: 'por-voz-a-pe', dur: 11.5, topo: 'Cadência Med', topo2: 'Mentor de IA', cenas: [
  { t0: 0, t1: 2.0, bg: ['#3b1d8f', '#0e7490'], blocos: [
    { tipo: 'head', t: -1.6, passo: .1, top: 300, size: 100, texto: 'POV: voltando do hospital *a pé* e perguntando *em voz alta* o que estudar hoje' },
    { tipo: 'chips', t: -1.2, y: 1010, lista: [{ k: 'Saindo do', v: 'hospital' }, { k: 'Mãos', v: 'ocupadas' }] } ] },
  { t0: 2.0, t1: 4.2, bg: ['#7c2d12', '#1e3a8a'], blocos: [
    { tipo: 'carimbo', t: 2.0, x: 230, y: 330, texto: 'POR VOZ', rot: -7 },
    { tipo: 'head', t: 2.4, passo: .1, top: 720, size: 104, texto: 'Mochila, jaleco na mão e *nenhum dedo livre* pra digitar' } ] },
  { t0: 4.2, t1: 9.1, bg: ['#3b1d8f', '#0e7490'], blocos: [
    { tipo: 'head', t: 4.22, passo: .1, size: 94, texto: 'O mentor de IA do Cadência Med ^responde por voz^' },
    { tipo: 'tela', t: 4.5, y: 690, rot: 'Tela real: mentor de IA no Cadência Med', img: 'prints/assistente.jpg', iw: 1080, recorte: [225, 255, 830, 300], zoom: 1 },
    { tipo: 'head', t: 7.3, passo: .08, top: 1330, size: 62, texto: 'POV: voltando do hospital *a pé* e perguntando *em voz alta* o que estudar hoje' } ] },
  { t0: 9.1, t1: 11.5, bg: ['#5b21b6', '#0e7490'], blocos: [{ tipo: 'fim', t: 9.15, a: 'Teste <span class="hl">3 dias</span> grátis', b: 'Sem cartão · tudo liberado' }] } ] };
