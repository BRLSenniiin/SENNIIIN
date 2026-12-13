'use strict'

// ═══════════════════════════════════════
// GUIA DESTE ARQUIVO — Red Dead Redemption 2 (Rockstar, 2018; versão de PS4, jogável também no PS5), criado a partir do modelo novo-jogo.js.
// BASE ENXUTA: só o sistema e o essencial. Seção com [] mostra "em preparo" no site. Tudo que começa com "Exemplo:" é para trocar.
// Abas escondidas (ocultas) porque o jogo não precisa delas por enquanto: modos, vozes, equipamentos, armaduras, bestiario, personagens,
// perdiveis, dlcs, trilha, detalhes, curiosidades, desenvolvedores. Para ligar uma, tire o nome da lista ocultas no fim do arquivo.
// ═══════════════════════════════════════
JOGOS['red-dead-redemption-2'] = {
  atualizado: '2026-12-03',
  img: '',                       // capa: 'imagens/red-dead-redemption-2.jpg'. Vazio = capa colorida com a primeira letra
  abertura: [
    { pt: '<strong>Red Dead Redemption 2</strong> (Rockstar, 2018) é a história de <strong>Arthur Morgan</strong> e da gangue Van der Linde, em 1899, no fim do Velho Oeste. A versão de PlayStation 4 (jogável também no PS5) tem <strong>52 troféus com platina</strong>. Este guia está em <strong>base</strong>: o sistema já funciona e o conteúdo entra aos poucos.', en: '<strong>Red Dead Redemption 2</strong> (Rockstar, 2018) is the story of <strong>Arthur Morgan</strong> and the Van der Linde gang, in 1899, at the end of the Wild West. The PlayStation 4 version (also playable on PS5) has <strong>52 trophies with a platinum</strong>. This guide is a <strong>base</strong>: the system already works and the content comes in over time.' }
  ],
  visaoGeral: [
    { h: { pt: 'O jogo em poucas linhas', en: 'The game in a few lines' } },
    { p: { pt: '<strong>Red Dead Redemption 2</strong> é um jogo de mundo aberto da Rockstar. Você é o Arthur, braço direito do líder de uma gangue em fuga, e divide o tempo entre as <strong>missões da história</strong>, o <strong>acampamento</strong> e as <strong>atividades livres</strong> pelo mapa.', en: '<strong>Red Dead Redemption 2</strong> is a Rockstar open-world game. You are Arthur, right hand of the leader of a gang on the run, and you split your time between <strong>story missions</strong>, the <strong>camp</strong> and <strong>free activities</strong> across the map.' } },
    { h: { pt: 'Ficha técnica', en: 'Fact sheet' } },
    { ul: [
      { pt: '<strong>Desenvolvimento e publicação:</strong> Rockstar.', en: '<strong>Developer and publisher:</strong> Rockstar.' },
      { pt: '<strong>Lançamento:</strong> outubro de 2018 no PS4 e no Xbox One; novembro de 2019 no PC. A versão de PS4 vale também no PS5.', en: '<strong>Release:</strong> October 2018 on PS4 and Xbox One; November 2019 on PC. The PS4 version also works on PS5.' },
      { pt: '<strong>Troféus:</strong> 52, com platina (a lista completa entra na aba Troféus).', en: '<strong>Trophies:</strong> 52, with a platinum (the full list goes in the Trophies tab).' }
    ] },
    { h: { pt: 'O que importa para a platina', en: 'What matters for the platinum' } },
    { ul: [
      { pt: 'Exemplo: a história principal libera boa parte dos troféus; o resto vem de atividades livres, caça e colecionáveis.', en: 'Example: the main story unlocks a good part of the trophies; the rest comes from free activities, hunting and collectibles.' },
      { pt: 'Exemplo: algumas coisas só podem ser feitas em certos momentos da história, então vale conferir os avisos antes de avançar.', en: 'Example: some things can only be done at certain points in the story, so it pays to check the warnings before moving on.' }
    ] }
  ],
  modos: [   // aba "Modos de jogo": MESMA estrutura da jogabilidade, para TODOS os jogos. Por modo, repita o trio: título, imagem, texto leve. Troque o "Exemplo:" pelo real
    { h: { pt: 'Exemplo: nome do modo', en: 'Example: mode name' } },
    { img: '', razao: '21 / 9', alt: { pt: 'Exemplo: nome do modo', en: 'Example: mode name' }, leg: { pt: 'Exemplo: legenda da imagem do modo.', en: 'Example: caption for the mode image.' } },
    { p: { pt: 'Exemplo: um ou dois parágrafos curtos dizendo o que muda neste modo. Use <strong>negrito</strong> só no essencial.', en: 'Example: one or two short paragraphs saying what changes in this mode. Use <strong>bold</strong> only for what matters.' } }
  ],
  jogabilidade: [
    { h: { pt: 'Exemplo: rotina de jogo', en: 'Example: game routine' } },
    { p: { pt: 'Escreva aqui como funciona o ciclo do jogo (missões, acampamento, atividades livres). Use <strong>negrito</strong> para destacar.', en: 'Write here how the game loop works (missions, camp, free activities). Use <strong>bold</strong> to highlight.' } },
    { ul: [ { pt: 'Item de lista de exemplo.', en: 'Example list item.' } ] }
  ],
  roteiro: [                     // aba "Guia": o roteiro em etapas; status 'base' = rascunho
    { id: 'etapa-1-historia', setor: { pt: 'Etapa 1', en: 'Step 1' }, status: 'base', img: '',
      t: { pt: 'Etapa 1: história principal', en: 'Step 1: main story' },
      d: { pt: 'Exemplo: siga a história até o fim; é daqui que vem a maior parte dos troféus.', en: 'Example: follow the story to the end; most trophies come from here.' },
      legCapa: { pt: '', en: '' },
      corpo: [ { h: { pt: 'Exemplo: o que fazer', en: 'Example: what to do' } }, { p: { pt: 'Descreva o passo aqui.', en: 'Describe the step here.' } } ] },
    { id: 'etapa-2-limpeza', setor: { pt: 'Etapa 2', en: 'Step 2' }, status: 'base', img: '',
      t: { pt: 'Etapa 2: limpar o que sobrou', en: 'Step 2: clean up what is left' },
      d: { pt: 'Exemplo: atividades livres, caça e colecionáveis que ficaram para trás.', en: 'Example: free activities, hunting and collectibles left behind.' },
      legCapa: { pt: '', en: '' },
      corpo: [ { h: { pt: 'Exemplo: o que fazer', en: 'Example: what to do' } }, { p: { pt: 'Descreva o passo aqui.', en: 'Describe the step here.' } } ] }
  ],
  mapas: [                       // t = nome, d = descrição, href = link do mapa
    { t: { pt: 'Exemplo: mapa do jogo', en: 'Example: game map' }, d: { pt: 'Descrição curta.', en: 'Short description.' }, href: '#jogo/red-dead-redemption-2/mapas' }
  ],
  bestiario: [],
  personagens: [],
  equipamentos: [],
  armaduras: [],
  trofeus: [],                   // a lista de troféus; formato nos comentários do guia do Abiotic Factor e no Silent Hill 2
  perdiveis: [],
  novidades: [
    { id: 'guia-criado', badge: 'novo', data: '2026-12-03', img: '',
      t: { pt: 'Guia criado', en: 'Guide created' }, d: { pt: 'Base do guia do Red Dead Redemption 2 no ar: Visão geral, Jogabilidade, Guia, Mapas e Troféus.', en: 'Red Dead Redemption 2 guide base is live: Overview, Gameplay, Guide, Maps and Trophies.' }, legCapa: { pt: '', en: '' },
      corpo: [ { h: { pt: 'O que já existe', en: 'What already exists' } }, { p: { pt: 'O sistema das abas está pronto. Os troféus e o roteiro completo entram nas próximas atualizações.', en: 'The tab system is ready. Trophies and the full walkthrough come in the next updates.' } } ] }
  ],
  trilha: [],
  detalhes: [],
  curiosidades: [],
  desenvolvedores: [
        { nome: 'Rockstar Games', cargo: { pt: 'Desenvolvimento e publicação', en: 'Developer and publisher' } },
        { nome: 'Rob Nelson', cargo: { pt: 'Produtor', en: 'Producer' } },
        { nome: 'Imran Sarwar', cargo: { pt: 'Designer', en: 'Designer' } },
        { nome: 'Phil Hooker', cargo: { pt: 'Programador', en: 'Programmer' } },
        { nome: 'Aaron Garbut', cargo: { pt: 'Artista', en: 'Artist' } },
        { nome: 'Dan Houser', cargo: { pt: 'Roteirista', en: 'Writer' } },
        { nome: 'Michael Unsworth', cargo: { pt: 'Roteirista', en: 'Writer' } },
        { nome: 'Rupert Humphries', cargo: { pt: 'Roteirista', en: 'Writer' } },
        { nome: 'Woody Jackson', cargo: { pt: 'Compositor', en: 'Composer' } },
        { nome: 'Ivan Pavlovich', cargo: { pt: 'Diretor de música e áudio', en: 'Director of music and audio' } },
        { nome: 'Rod Edge', cargo: { pt: 'Diretor de captura de movimento', en: 'Motion capture director' } },
      ],
  ocultas: ['modos', 'vozes', 'equipamentos', 'armaduras', 'bestiario', 'personagens', 'perdiveis', 'dlcs', 'trilha', 'detalhes', 'curiosidades'],   // abas escondidas do menu
  secoesExtra: ['inspiracoes'],   // abas opcionais ligadas neste jogo
  descoberto: { jogabilidade: 5, roteiro: 5, mapas: 5, trofeus: 0 },
  notas: {
    trofeus: { pt: 'Lista de troféus em preparo.', en: 'Trophy list in progress.' }
  },
  refs: {}
}
