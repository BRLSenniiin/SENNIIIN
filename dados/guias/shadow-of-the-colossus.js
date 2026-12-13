'use strict'

// ═══════════════════════════════════════
// GUIA DESTE ARQUIVO — Shadow of the Colossus (remake de 2018 da Bluepoint Games; PS4), criado a partir do modelo novo-jogo.js.
// BASE ENXUTA: só o sistema e o essencial. Seção com [] mostra "em preparo" no site. Tudo que começa com "Exemplo:" é para trocar.
// Abas escondidas (ocultas) porque o jogo não precisa delas por enquanto: modos, vozes, equipamentos, armaduras, bestiario, personagens,
// mapas, dlcs, trilha, detalhes, curiosidades. Para ligar uma, tire o nome da lista ocultas no fim do arquivo.
// ═══════════════════════════════════════
JOGOS['shadow-of-the-colossus'] = {
  atualizado: '2026-12-10',
  img: '',                       // capa: 'imagens/shadow-of-the-colossus.jpg'. Vazio = capa colorida com a primeira letra
  abertura: [
    { pt: '<strong>Shadow of the Colossus</strong> é o remake de 2018, feito pela Bluepoint Games, do clássico de 2005 da Team Ico: você é <strong>Wander</strong>, e precisa derrubar 16 colossos para tentar salvar uma garota. No PS4 são <strong>38 troféus com platina</strong>, todos offline. Este guia está em <strong>base</strong>: o sistema das abas está pronto e o conteúdo chega nas próximas atualizações.', en: '<strong>Shadow of the Colossus</strong> is the 2018 remake, made by Bluepoint Games, of Team Ico\'s 2005 classic: you are <strong>Wander</strong>, and you must bring down 16 colossi to try to save a girl. On PS4 there are <strong>38 trophies with a platinum</strong>, all offline. This guide is in <strong>base</strong> form: the tab system is ready and the content comes in the next updates.' }
  ],
  visaoGeral: [
    { h: { pt: 'O jogo em poucas linhas', en: 'The game in a few lines' } },
    { p: { pt: '<strong>Shadow of the Colossus</strong> é uma aventura de mundo aberto quase sem inimigos comuns: o desafio está em cada colosso, um chefe gigante que se escala e se derruba. A versão de PS4 é um <strong>remake</strong>, refeito do zero em gráficos e controles, com a mesma estrutura do original.', en: '<strong>Shadow of the Colossus</strong> is an open-world adventure with almost no regular enemies: the challenge is each colossus, a giant boss you climb and bring down. The PS4 version is a <strong>remake</strong>, rebuilt from scratch in graphics and controls, with the same structure as the original.' } },
    { h: { pt: 'Ficha técnica', en: 'Fact sheet' } },
    { ul: [
      { pt: '<strong>Desenvolvimento:</strong> Bluepoint Games, com a SIE Japan Studio. O jogo original é da Team Ico (PS2, 2005).', en: '<strong>Developer:</strong> Bluepoint Games, with SIE Japan Studio. The original game is by Team Ico (PS2, 2005).' },
      { pt: '<strong>Lançamento no PS4:</strong> 6 de fevereiro de 2018.', en: '<strong>PS4 release:</strong> February 6, 2018.' },
      { pt: '<strong>Troféus:</strong> 38 no total (1 platina, 5 ouros, 7 pratas e 25 bronzes), todos offline.', en: '<strong>Trophies:</strong> 38 in total (1 platinum, 5 golds, 7 silvers and 25 bronzes), all offline.' },
      { pt: '<strong>Platina:</strong> pede várias jogatinas, incluindo o Ataque ao Tempo nas duas dificuldades, e tem 2 troféus perdíveis.', en: '<strong>Platinum:</strong> needs several playthroughs, including Time Attack on both difficulties, and has 2 missable trophies.' }
    ] },
    { h: { pt: 'O que importa para a platina', en: 'What matters for the platinum' } },
    { ul: [
      { pt: 'Exemplo: o troféu Speed King (todos os itens do Ataque ao Tempo juntos) é o que mais pesa na platina e define como planejar as jogatinas.', en: 'Example: the Speed King trophy (all Time Attack items together) weighs the most on the platinum and shapes how you plan the runs.' }
    ] }
  ],
  modos: [],
  jogabilidade: [
    { h: { pt: 'Exemplo: escalada, cavalo e arco', en: 'Example: climbing, horse and bow' } },
    { p: { pt: 'Escreva aqui como funcionam a escalada nos colossos, a estamina, o cavalo Agro e o arco. Use <strong>negrito</strong> para destacar.', en: 'Write here how climbing the colossi, stamina, the horse Agro and the bow work. Use <strong>bold</strong> to highlight.' } },
    { ul: [ { pt: 'Item de lista de exemplo.', en: 'Example list item.' } ] }
  ],
  roteiro: [                     // aba "Guia": o roteiro em etapas; status 'base' = rascunho
    { id: 'etapa-1-primeira-jogatina', setor: { pt: 'Etapa 1', en: 'Step 1' }, status: 'base', img: '',
      t: { pt: 'Etapa 1: primeira jogatina', en: 'Step 1: first playthrough' },
      d: { pt: 'Exemplo: a primeira partida completa, de onde sai a base dos troféus.', en: 'Example: the first full run, where the base of the trophies comes from.' },
      legCapa: { pt: '', en: '' },
      corpo: [ { h: { pt: 'Exemplo: o que fazer', en: 'Example: what to do' } }, { p: { pt: 'Descreva o passo aqui.', en: 'Describe the step here.' } } ] }
  ],
  mapas: [],
  bestiario: [],
  personagens: [],
  equipamentos: [],
  armaduras: [],
  trofeus: [],                   // a lista de troféus; formato nos comentários do guia do Abiotic Factor e no Silent Hill 2
  perdiveis: [],
  novidades: [
    { id: 'guia-criado', badge: 'novo', data: '2026-12-10', img: '',
      t: { pt: 'Guia criado', en: 'Guide created' }, d: { pt: 'Base do guia do Shadow of the Colossus no ar.', en: 'Shadow of the Colossus guide base is live.' }, legCapa: { pt: '', en: '' },
      corpo: [ { h: { pt: 'O que já existe', en: 'What already exists' } }, { p: { pt: 'O sistema das abas está pronto. Os troféus e o roteiro completo entram nas próximas atualizações.', en: 'The tab system is ready. Trophies and the full walkthrough come in the next updates.' } } ] }
  ],
  trilha: [],
  detalhes: [],
  curiosidades: [],
  desenvolvedores: [
    { nome: 'Bluepoint Games', cargo: { pt: 'Desenvolvimento do remake', en: 'Remake developer' } },
    { nome: 'SIE Japan Studio', cargo: { pt: 'Desenvolvimento em parceria', en: 'Co-developer' } },
    { nome: 'Team Ico', cargo: { pt: 'Criação do jogo original (2005)', en: 'Creator of the original game (2005)' } }
  ],
  ocultas: ['modos', 'vozes', 'equipamentos', 'armaduras', 'bestiario', 'personagens', 'mapas', 'dlcs', 'trilha', 'detalhes', 'curiosidades'],   // abas escondidas do menu
  descoberto: { jogabilidade: 0, roteiro: 0, trofeus: 0 },
  notas: {
    trofeus: { pt: 'Lista de troféus em preparo.', en: 'Trophy list in progress.' }
  },
  refs: {}
}
