'use strict'

// ═══════════════════════════════════════
// GUIA DESTE ARQUIVO — Vampyr (DONTNOD Entertainment; PS4, 2018), criado a partir do modelo novo-jogo.js.
// BASE ENXUTA: só o sistema e o essencial. Seção com [] mostra "em preparo" no site. Tudo que começa com "Exemplo:" é para trocar.
// Abas escondidas (ocultas) porque o jogo não precisa delas por enquanto: modos, vozes, equipamentos, armaduras, bestiario, personagens,
// mapas, dlcs, trilha, detalhes, curiosidades. Para ligar uma, tire o nome da lista ocultas no fim do arquivo.
// ═══════════════════════════════════════
JOGOS['vampyr'] = {
  atualizado: '2026-12-10',
  img: '',                       // capa: 'imagens/vampyr.jpg'. Vazio = capa colorida com a primeira letra
  abertura: [
    { pt: '<strong>Vampyr</strong> (DONTNOD Entertainment) é o RPG de ação em que você vive o médico e vampiro <strong>Jonathan Reid</strong> na Londres de 1918, entre a gripe espanhola e a fome de sangue. No PS4 são <strong>29 troféus com platina</strong>, todos offline. Este guia está em <strong>base</strong>: o sistema das abas está pronto e o conteúdo chega nas próximas atualizações.', en: '<strong>Vampyr</strong> (DONTNOD Entertainment) is the action RPG where you play the doctor and vampire <strong>Jonathan Reid</strong> in 1918 London, caught between the Spanish flu and the thirst for blood. On PS4 there are <strong>29 trophies with a platinum</strong>, all offline. This guide is in <strong>base</strong> form: the tab system is ready and the content comes in the next updates.' }
  ],
  visaoGeral: [
    { h: { pt: 'O jogo em poucas linhas', en: 'The game in a few lines' } },
    { p: { pt: '<strong>Vampyr</strong> mistura combate, investigação e escolhas: você conversa com os moradores de cada distrito, descobre seus segredos e decide quem vive e quem serve de alimento. O estado de cada distrito muda conforme as suas decisões.', en: '<strong>Vampyr</strong> mixes combat, investigation and choices: you talk to the residents of each district, uncover their secrets and decide who lives and who becomes food. The state of each district changes with your decisions.' } },
    { h: { pt: 'Ficha técnica', en: 'Fact sheet' } },
    { ul: [
      { pt: '<strong>Desenvolvimento:</strong> DONTNOD Entertainment (publicação: Focus Home Interactive).', en: '<strong>Developer:</strong> DONTNOD Entertainment (publisher: Focus Home Interactive).' },
      { pt: '<strong>Lançamento no PS4:</strong> junho de 2018.', en: '<strong>PS4 release:</strong> June 2018.' },
      { pt: '<strong>Troféus:</strong> 29 no total (1 platina, 5 ouros, 17 pratas e 6 bronzes), todos offline.', en: '<strong>Trophies:</strong> 29 in total (1 platinum, 5 golds, 17 silvers and 6 bronzes), all offline.' },
      { pt: '<strong>Platina:</strong> pede no mínimo duas jogatinas e há troféus perdíveis, então vale conhecer a lista antes de começar.', en: '<strong>Platinum:</strong> needs at least two playthroughs and there are missable trophies, so it is worth knowing the list before you start.' }
    ] },
    { h: { pt: 'O que importa para a platina', en: 'What matters for the platinum' } },
    { ul: [
      { pt: 'Exemplo: o troféu "Not even once" (terminar sem se alimentar de cidadãos) é o mais difícil da lista e define como planejar a jogatina.', en: 'Example: the "Not even once" trophy (finishing without feeding on citizens) is the hardest on the list and shapes how you plan the run.' }
    ] }
  ],
  modos: [],
  jogabilidade: [
    { h: { pt: 'Exemplo: sangue, habilidades e distritos', en: 'Example: blood, skills and districts' } },
    { p: { pt: 'Escreva aqui como funcionam a evolução por experiência, a fome de sangue e o estado dos distritos. Use <strong>negrito</strong> para destacar.', en: 'Write here how experience-based progression, the thirst for blood and district states work. Use <strong>bold</strong> to highlight.' } },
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
      t: { pt: 'Guia criado', en: 'Guide created' }, d: { pt: 'Base do guia do Vampyr no ar.', en: 'Vampyr guide base is live.' }, legCapa: { pt: '', en: '' },
      corpo: [ { h: { pt: 'O que já existe', en: 'What already exists' } }, { p: { pt: 'O sistema das abas está pronto. Os troféus e o roteiro completo entram nas próximas atualizações.', en: 'The tab system is ready. Trophies and the full walkthrough come in the next updates.' } } ] }
  ],
  trilha: [],
  detalhes: [],
  curiosidades: [],
  desenvolvedores: [
    { nome: 'DONTNOD Entertainment', cargo: { pt: 'Desenvolvimento', en: 'Developer' } },
    { nome: 'Focus Home Interactive', cargo: { pt: 'Publicação', en: 'Publisher' } }
  ],
  ocultas: ['modos', 'vozes', 'equipamentos', 'armaduras', 'bestiario', 'personagens', 'mapas', 'dlcs', 'trilha', 'detalhes', 'curiosidades'],   // abas escondidas do menu
  descoberto: { jogabilidade: 0, roteiro: 0, trofeus: 0 },
  notas: {
    trofeus: { pt: 'Lista de troféus em preparo.', en: 'Trophy list in progress.' }
  },
  refs: {}
}
