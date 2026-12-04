'use strict'

// ═══════════════════════════════════════
// GUIA DESTE ARQUIVO — Bully (Rockstar, 2006; versão de PS4/PS5), criado a partir do modelo novo-jogo.js.
// BASE ENXUTA: só o sistema e o essencial. Seção com [] mostra "em preparo" no site. Tudo que começa com "Exemplo:" é para trocar.
// Abas escondidas (ocultas) porque o jogo não precisa delas por enquanto: modos, vozes, equipamentos, armaduras, bestiario, personagens,
// perdiveis, dlcs, trilha, detalhes, curiosidades, desenvolvedores. Para ligar uma, tire o nome da lista ocultas no fim do arquivo.
// ═══════════════════════════════════════
JOGOS['bully'] = {
  atualizado: '2026-12-02',
  img: '',                       // capa: 'imagens/bully.jpg'. Vazio = capa colorida com a primeira letra
  abertura: [
    { pt: '<strong>Bully</strong> (Rockstar, 2006) é a aventura de <strong>Jimmy Hopkins</strong> na escola Bullworth Academy. A versão de PlayStation 4 (jogável também no PS5) tem <strong>troféus com platina</strong>, todos offline. Este guia está em <strong>base</strong>: o sistema já funciona e o conteúdo entra aos poucos.', en: '<strong>Bully</strong> (Rockstar, 2006) is <strong>Jimmy Hopkins</strong>\' adventure at Bullworth Academy. The PlayStation 4 version (also playable on PS5) has <strong>trophies with a platinum</strong>, all offline. This guide is a <strong>base</strong>: the system already works and the content is added little by little.' }
  ],
  visaoGeral: [
    { h: { pt: 'O jogo em poucas linhas', en: 'The game in a few lines' } },
    { p: { pt: '<strong>Bully</strong> é um jogo de mundo aberto da Rockstar. Você é o Jimmy, aluno novo de um internato, e divide o tempo entre as <strong>aulas</strong>, as <strong>missões da história</strong> e as <strong>tarefas livres</strong> pela cidade de Bullworth.', en: '<strong>Bully</strong> is an open-world game by Rockstar. You are Jimmy, the new student at a boarding school, and you split your time between <strong>classes</strong>, <strong>story missions</strong> and <strong>free tasks</strong> around the town of Bullworth.' } },
    { h: { pt: 'Ficha técnica', en: 'Fact sheet' } },
    { ul: [
      { pt: '<strong>Desenvolvimento e publicação:</strong> Rockstar.', en: '<strong>Developer and publisher:</strong> Rockstar.' },
      { pt: '<strong>Original:</strong> 2006, PlayStation 2. A versão de PS4 é o jogo original relançado e vale também no PS5.', en: '<strong>Original:</strong> 2006, PlayStation 2. The PS4 version is the original game re-released and also works on PS5.' },
      { pt: '<strong>Troféus:</strong> com platina, todos offline (a lista completa entra na aba Troféus).', en: '<strong>Trophies:</strong> with a platinum, all offline (the full list goes in the Trophies tab).' }
    ] },
    { h: { pt: 'O que importa para a platina', en: 'What matters for the platinum' } },
    { ul: [
      { pt: 'Exemplo: a história principal libera quase tudo; o resto é limpar tarefas livres e colecionáveis.', en: 'Example: the main story unlocks almost everything; the rest is clearing free tasks and collectibles.' },
      { pt: 'Exemplo: itens para decorar o quarto do Jimmy aparecem depois de certas missões, então vale seguir a história antes de caçar tudo.', en: 'Example: items to decorate Jimmy\'s room appear after certain missions, so it pays to follow the story before hunting everything.' }
    ] }
  ],
  jogabilidade: [
    { h: { pt: 'Exemplo: rotina do dia', en: 'Example: daily routine' } },
    { p: { pt: 'Escreva aqui como funciona o ciclo do jogo (aulas, horários, tarefas). Use <strong>negrito</strong> para destacar.', en: 'Write here how the game loop works (classes, schedule, tasks). Use <strong>bold</strong> to highlight.' } },
    { ul: [ { pt: 'Item de lista de exemplo.', en: 'Example list item.' } ] }
  ],
  roteiro: [                     // aba "Guia": o roteiro em etapas; status 'base' = rascunho
    { id: 'etapa-1-historia', setor: 'Etapa 1', status: 'base', img: '',
      t: { pt: 'Etapa 1: história principal', en: 'Step 1: main story' },
      d: { pt: 'Exemplo: termine a história seguindo as missões e as aulas; é daqui que vem a maior parte dos troféus.', en: 'Example: finish the story following the missions and classes; most trophies come from here.' },
      legCapa: { pt: '', en: '' },
      corpo: [ { h: { pt: 'Exemplo: o que fazer', en: 'Example: what to do' } }, { p: { pt: 'Descreva o passo aqui.', en: 'Describe the step here.' } } ] },
    { id: 'etapa-2-limpeza', setor: 'Etapa 2', status: 'base', img: '',
      t: { pt: 'Etapa 2: limpar o que sobrou', en: 'Step 2: clean up what is left' },
      d: { pt: 'Exemplo: colecionáveis, tarefas livres e a decoração do quarto.', en: 'Example: collectibles, free tasks and the room decoration.' },
      legCapa: { pt: '', en: '' },
      corpo: [ { h: { pt: 'Exemplo: o que fazer', en: 'Example: what to do' } }, { p: { pt: 'Descreva o passo aqui.', en: 'Describe the step here.' } } ] }
  ],
  mapas: [                       // t = nome, d = descrição, href = link do mapa
    { t: { pt: 'Exemplo: mapa de Bullworth', en: 'Example: Bullworth map' }, d: { pt: 'Descrição curta.', en: 'Short description.' }, href: '#jogo/bully/mapas' }
  ],
  bestiario: [],
  personagens: [],
  equipamentos: [],
  armaduras: [],
  trofeus: [],                   // a lista de troféus; formato nos comentários do guia do Abiotic Factor e no Silent Hill 2
  perdiveis: [],
  novidades: [
    { id: 'guia-criado', badge: 'novo', data: '2026-12-02', img: '',
      t: { pt: 'Guia criado', en: 'Guide created' }, d: { pt: 'Base do guia do Bully no ar: Visão geral, Jogabilidade, Guia, Mapas e Troféus.', en: 'Bully guide base is live: Overview, Gameplay, Guide, Maps and Trophies.' }, legCapa: { pt: '', en: '' },
      corpo: [ { h: { pt: 'O que já existe', en: 'What already exists' } }, { p: { pt: 'O sistema das abas está pronto. Os troféus e o roteiro completo entram nas próximas atualizações.', en: 'The tab system is ready. Trophies and the full walkthrough come in the next updates.' } } ] }
  ],
  trilha: [],
  detalhes: [],
  curiosidades: [],
  desenvolvedores: [
        { nome: 'Rockstar Vancouver', cargo: { pt: 'Desenvolvimento', en: 'Developer' } },
        { nome: 'Rockstar Games', cargo: { pt: 'Publicação', en: 'Publisher' } },
        { nome: 'Jeronimo Barrera', cargo: { pt: 'Produtor', en: 'Producer' } },
        { nome: 'Steve Martin', cargo: { pt: 'Produtor', en: 'Producer' } },
        { nome: 'Mike Skupa', cargo: { pt: 'Designer', en: 'Designer' } },
        { nome: 'Sergei Kuprejanov', cargo: { pt: 'Designer', en: 'Designer' } },
        { nome: 'Mike Slett', cargo: { pt: 'Programador', en: 'Programmer' } },
        { nome: 'Peter Grant', cargo: { pt: 'Programador', en: 'Programmer' } },
        { nome: 'Steven Olds', cargo: { pt: 'Artista', en: 'Artist' } },
        { nome: 'Dan Houser', cargo: { pt: 'Roteirista', en: 'Writer' } },
        { nome: 'Jacob Krarup', cargo: { pt: 'Diálogos adicionais', en: 'Additional dialogue' } },
        { nome: 'Shawn Lee', cargo: { pt: 'Compositor', en: 'Composer' } },
      ],
  ocultas: ['modos', 'vozes', 'equipamentos', 'armaduras', 'bestiario', 'personagens', 'perdiveis', 'dlcs', 'trilha', 'detalhes', 'curiosidades'],   // abas escondidas do menu
  descoberto: { jogabilidade: 5, roteiro: 5, mapas: 5, trofeus: 0 },
  notas: {
    trofeus: { pt: 'Lista de troféus em preparo.', en: 'Trophy list in progress.' }
  },
  refs: {}
}
