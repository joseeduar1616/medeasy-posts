# Viralização e plano da semana (Cadência Med)

Quem atualiza: o agente "Viralização e plano da semana" (domingo, 17:44) com o skill `insta-viralizacao`.
Os agentes diários leem este arquivo antes de criar o post.

## Padrões que os números mostraram (leitura de 20/12/2026, 17:44)

O Windsor segue recusando todas as leituras ("reads are paused": o plano grátis aceita 1 conta e há 13 conectadas,
2 facebook, 2 instagram e 9 instagram_public). É a sétima semana sem número: os posts de 06/11 a 20/12, a campanha
da Black, os anúncios e os perfis do nicho ficaram sem leitura. Os padrões abaixo continuam os da última leitura real
(números do `historico.md` até 06/11 de manhã) e nenhum número novo foi escrito aqui. De 14 a 20/12 saíram 13 dos 14
posts do plano: o meme A2 "por voz" de qua 16/12 (memes 53) não saiu e não tem registro de execução. A publicação pelo
Windsor e o histórico de ações (`get_action_history`) seguem funcionando, só a leitura de números está parada.

1. **O teto segue em uns 30 contas.** Os carrosséis de 02, 04 e 05/11 tiveram 28, 29 e 25 contas, e os A1 de 03 e
   05/11, 29 cada. Em 30 dias só passaram de 300 o Reel "Você sobreviveria a uma semana de internato?" (25/10, 665)
   e o Reel turbinado do mentor de IA (27/10, 363).
2. **Gancho no primeiro segundo: cena ganha de pergunta.** O A2 "POV: primeiro dia de internato" (02/11, cena no
   quadro 0) teve 74% de pulo e 4,6 s de média. O "Você sobreviveria a uma semana com a revisão atrasada?" (04/11,
   pergunta no quadro 0, sem cena) teve 95% de pulo e 1,9 s.
3. **Quebra de padrão até os 3 s e vídeo curto seguram mais.** Os A2 de 11 s (carimbo e tela do app antes dos 5 s)
   seguraram 4,6 a 5,1 s de média. Os de 16 a 18 s ficaram em 3,4 a 3,9 s.
4. **Recompensa antes do loop ainda não virou salvamento.** Os "pra salvar" com tabela no slide do meio (02 e 04/11)
   tiveram 0 salvamentos. O perfil teve 3 salvamentos em 30 dias até 06/11. Os de 07, 10, 12 e 15/11 (lista inteira
   num slide só) ainda não têm leitura.
5. **Tema: o social é o que mais rende no meme em foto.** "Meu amigo jurando que estudou o dia todo" (ranking,
   30/10) chegou a 49 contas, o maior A1 do mês. Os A1 de função do app sem situação (mentor de IA, 03/11) ficaram
   em 29 com 0 visitas.
6. **Tema: notícia e tabela do ENAMED sozinhas não destravaram.** O ENAMED obrigatório (02/11) teve 28 contas e 0
   visitas, o "5 áreas, 5 semanas" (04/11) 29 e 0 salvamentos. O mapa do ENAMED (31/10, 43 contas e 2 visitas) segue
   o melhor carrossel fora do lançamento. Desde 31/10 já saíram 4 carrosséis com tabela das 5 áreas.
7. **Visita ao perfil:** os carrosséis de 01 a 05/11 tiveram 0 visitas. O que mais trouxe foi o caderno de erros
   (26/10, 3 visitas), com capa de situação ("Erra sempre a mesma questão?").
8. **Anúncio:** sem leitura desde 05/11. Até ali, o geral custava R$ 0,13 por visita ao site e o nicho R$ 0,83, sem
   nenhuma conta criada. Os conjuntos de tráfego estão pausados desde 09/11 e a campanha de conversas da Black
   terminou em 30/11 sem número lido.
9. **Horário:** sem dado novo. Tudo saiu entre 09:55 e 09:58 e entre 14:54 e 15:05. Fica 09:52 e 14:52.

## Perfis do nicho no Windsor (`instagram_public`)

Trazem dados: `estrategiamed`, `medway.residenciamedica`, `memesforstressedmedstudents`. `grupomedcof` e
`mentoria.residencia` aparecem, mas sem post acima de 300 curtidas desde 20/10. Vêm vazios: `memesmedicina`,
`med.residenciamedica`, `medicalinmemes`. O campo de data é `media_timestamp` e o de seguidores é
`profile_followers_count`. Peça `account_name`, `media_timestamp`, `media_type`, `media_like_count`,
`media_comments_count`, `media_permalink` com filtro de curtidas (`gte` 1500) e depois as legendas só dos maiores.
Em 08 e 15/11 a leitura deles também veio pausada (mesmo motivo do plano grátis).

## O que mudar a partir de 21/12

- **Primeiro: ligar o Windsor de novo.** Sete semanas sem leitura. Os planos de 15/11 a 27/12 repetem o que funcionou
  em outubro sem saber se ainda funciona. Pra voltar no plano grátis precisa ficar só 1 conta conectada (sai tudo do
  instagram_public e as contas a mais de facebook e instagram, fica a do instagram 17841456884640989), ou trocar de
  plano em https://onboard.windsor.ai/app/pricing. Se der pra pagar o Basic, vale manter a conta de anúncio
  1829823838034115 junto, porque é dela que vem o custo por visita. A publicação não depende disso.
- **Segue valendo:** A2 abre na cena com "POV:", carimbo aos 2 s, tela do app até os 5 s, 8 a 12 s e o fim repetindo
  a primeira frase. A1 puxa pro social (turma, preceptor, grupo) e a legenda pede "Marca quem...". Capa de carrossel
  com cena e hora, nunca pergunta genérica.
- **Capa curta.** Em 15, 17, 18, 19 e 20/12 o título da pauta não coube e o agente teve que cortar (hora pra etiqueta).
  Nesta semana a capa já vem com até 8 palavras e a hora vai na etiqueta.
- **Volta o A2 "por voz" (memes 53),** que ficou sem sair em 16/12. Entra na terça.
- **Semana do Natal e do Ano Novo:** viagem de fim de ano (ter), plantão no dia 24 (qui), Natal (sex), turma espalhada
  no recesso (sáb) e a primeira semana de 2027, que começa numa sexta (dom). Sem data de prova, resultado nem banca,
  porque não temos a fonte aqui.
- **Funções pouco usadas que entram:** desempenho por área (seg), mentor de IA por voz (ter e qui), caderno de erros
  com as provas do internato (qua), salas com amigos sem ranking no meme (sáb).
- **Parar:** capa em pergunta genérica, A2 com "Você sobreviveria" sem cena, A1 de função do app sem situação,
  tabela das 5 áreas, a mesma tela de capa dois dias seguidos, meme de ranking, meme de parente no Natal (mãe em
  29/11, avó em 05/12) e meme de ceia com revisão (já saiu em 08/12). Capa com mais de 8 palavras.

## Sugestões de perfil (o José troca no app)

- **Bio (se ainda tiver o "manda BLACK"):** voltar pra "App de estudos pra residência, internato e ENAMED ·
  cronograma, revisão e flashcards num lugar só · 3 dias grátis, sem cartão 👇".
- **Horário:** sem dado novo desde 06/11. De 14 a 20/12 tudo saiu entre 09:52 e 09:58 e entre 14:54 e 14:57. Fica
  09:52 e 14:52 até ter leitura pra comparar. Na quinta 24 e na sexta 25 o horário fica igual, porque não há número
  que mostre que outro rende mais.
- **Fixar 3 posts:** "Cronograma na planilha..." (03/10, 660 contas, 12 seguidores), "Terminou a aula. E agora?"
  (03/10, 515 contas, 41 visitas ao perfil) e "Você sobreviveria a uma semana de internato?" (25/10, 665 contas).
  Se o Windsor voltar, trocar algum deles pelo post da Black que mais trouxe conversa.


## Plano da semana de 21/12 a 27/12

Pauta = carrosséis do `pautas.md` (58 a 64), memes = "Memes que divulgam" (53, 58 a 63). O meme alterna A1 e A2
(20/12 foi A2, então segunda é A1). Nicho internato e ENAMED: seg, qua e sáb (carrossel e meme nos três dias). Pra
salvar: ter, sex e dom, com a lista inteira no slide 2 e o "salva" só no último slide. A capa não repete a tela do dia
anterior (20/12 foi Hoje). A capa tem até 8 palavras e a hora vai na etiqueta. Todo meme leva "Cadência Med" no texto e
a tela real do app. A última linha da legenda é "Teste 3 dias grátis, sem cartão. Link na bio 👉 cadenciamed.com.br".

| Dia | 09:52 carrossel (pauta e gancho da capa) | 14:52 meme (formato e texto) |
|---|---|---|
| seg 21 | (nicho) Primeiro rodízio é Pediatria e a Pediatria do 3º ano ficou longe: o desempenho por área mostra o que está fraco e a área entra no ciclo clínico (pauta 58). Etiqueta "Segunda, 7h". Capa: "Primeiro rodízio: Pediatria. O 3º ano ficou longe" Prints: materias (capa), cronograma (ciclo clínico), cartoes_ia | A1 (nicho) · "Eu no **primeiro plantão do internato** com os **flashcards** do Cadência Med no bolso" (memes 58). Tela: cartoes_ia. Legenda: "Marca quem começa o internato em janeiro" |
| ter 22 | (pra salvar) Viagem de fim de ano: 4 coisas pra fazer no celular na estrada (pauta 59). Etiqueta "Terça, 6h". Capa: "8 horas de estrada até a família" Slide 2 com os 4 itens inteiros. Prints: cartoes_ia (capa), revisoes, assistente | A2 · "POV: voltando do hospital a pé e perguntando em voz alta o que estudar hoje" (memes 53, o que não saiu em 16/12). Cena no quadro 0, carimbo "POR VOZ" aos 2 s, mentor de IA do Cadência Med aos 4 s, fim repete a primeira frase |
| qua 23 | (nicho) As provas do internato de 2026: as erradas vão pro caderno de erros e voltam pela escada antes do ENAMED (pauta 60). Etiqueta "Quarta, 10h". Capa: "Provas do internato de 2026 ainda na pasta" Prints: revisoes (capa), materias, assistente | A1 (nicho) · "Eu guardando os **erros das provas do internato** no Cadência Med antes de **2027**" (memes 59). Tela: revisoes. Legenda: "Marca quem já fechou as provas do internato" |
| qui 24 | Plantão no dia 24: 3 pausas de 15 minutos com flashcards, revisão vencida e o mentor de IA por voz (pauta 61). Etiqueta "24/12, 19h". Capa: "Plantão no dia 24 e só 3 pausas" Prints: foco (capa), cartoes_ia, assistente | A2 · "POV: dia 24, 22h, de plantão e o hospital em silêncio" (memes 60). Cena no quadro 0, carimbo "DIA 24" aos 2 s, Foco do Cadência Med com 25 minutos aos 4 s, fim repete a primeira frase |
| sex 25 | (pra salvar) Revisão acumulada no fim de ano: 4 passos pra zerar sem virar a noite (pauta 62). Etiqueta "Sexta, Natal". Capa: "Natal e as revisões vencidas acumulando" Slide 2 com os 4 passos inteiros. Prints: revisoes (capa), cartoes_ia, assistente | A1 · "Eu abrindo o Cadência Med no **dia 25** e a **revisão de hoje** é uma só" (memes 61). Tela: revisoes. Legenda: "Marca quem abriu o app no Natal" |
| sáb 26 | (nicho) A turma do internato espalhada no recesso e a sala com os amigos mantendo o ritmo pelas horas líquidas (pauta 63). Etiqueta "Sábado, 9h". Capa: "A turma do internato, cada um numa cidade" Prints: foco (capa), hoje, rotina | A2 (nicho) · "POV: você disse 'a revisão do internato eu faço em janeiro'" (memes 62, a partir do 10). Cena no quadro 0, carimbo "JANEIRO" aos 2 s, escada de revisão do Cadência Med (1 semana, 1 mês, 2, 4 e 6 meses) aos 4 s, fim repete a primeira frase |
| dom 27 | (pra salvar) A primeira semana de 2027 começa numa sexta: 5 passos pra montar ela hoje (pauta 64). Etiqueta "Domingo, 21h". Capa: "2027 começa sexta e a semana em branco" Slide 2 com os 5 passos inteiros. Prints: rotina (capa), assistente, revisoes | A1 · "Eu montando a **primeira semana de 2027** no Cadência Med enquanto a turma decide o **réveillon**" (memes 63). Tela: rotina. Legenda: "Marca quem passa o réveillon de plantão" |

Pergunta da legenda pra cada dia (uma palavra ou número): seg "Qual o seu primeiro rodízio?", ter "Quantas horas de
viagem?", qua "Qual área você mais errou em 2026?", qui "Plantão no dia 24 ou no dia 31?", sex "Quantas revisões
venceram hoje?", sáb "De que cidade você estuda no recesso?", dom "Qual o primeiro compromisso de 2027?".

Ideias de vídeo pro José: um vídeo de texto animado (`videos/`) "Plantão no dia 24 e 3 pausas de 15 minutos", até
12 s, cena no quadro 0, carimbo "3 PAUSAS" aos 2 s, flashcards e Foco aos 4 s. E um roteiro pra gravar de cara: ele
na rodoviária ou no carro parado, abrindo os flashcards no celular, corte aos 2 s pra tela de flashcards com IA, fim
com "8 horas de estrada" repetindo a frase do começo e o "Teste 3 dias grátis".
