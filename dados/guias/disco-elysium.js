'use strict'

// ═══════════════════════════════════════
// GUIA DESTE ARQUIVO — Disco Elysium - The Final Cut (ZA/UM, 2019; versão The Final Cut, 2021), criado a partir do modelo novo-jogo.js.
// BASE ENXUTA: só o sistema e o essencial. Seção com [] mostra "em preparo" no site. Tudo que começa com "Exemplo:" é para trocar.
// Abas escondidas (ocultas) porque o jogo não precisa delas por enquanto: modos, vozes, equipamentos, armaduras, bestiario, personagens,
// mapas, dlcs, trilha, detalhes, curiosidades, desenvolvedores. Para ligar uma, tire o nome da lista ocultas no fim do arquivo.
// ═══════════════════════════════════════
JOGOS['disco-elysium'] = {
  atualizado: '2026-12-02',
  img: '',                       // capa: 'imagens/disco-elysium.jpg'. Vazio = capa colorida com a primeira letra
  abertura: [
    { pt: '<strong>Disco Elysium</strong> (ZA/UM) é um RPG de detetive em que você é um policial sem memória investigando um assassinato. A versão <strong>The Final Cut</strong> para PlayStation tem <strong>troféus com platina</strong>, todos offline. Este guia está em <strong>base</strong>: o sistema já funciona e o conteúdo entra aos poucos.', en: '<strong>Disco Elysium</strong> (ZA/UM) is a detective RPG where you are an amnesiac cop investigating a murder. The <strong>Final Cut</strong> version on PlayStation has <strong>trophies with a platinum</strong>, all offline. This guide is a <strong>base</strong>: the system already works and the content is added little by little.' }
  ],
  visaoGeral: [
    { h: { pt: 'O jogo em poucas linhas', en: 'The game in a few lines' } },
    { p: { pt: '<strong>Disco Elysium</strong> é um RPG baseado em texto e diálogo, sem combate tradicional. Você investiga, conversa e testa <strong>perícias</strong> que opinam dentro da sua cabeça, e cada escolha muda como o caso e o seu personagem avançam.', en: '<strong>Disco Elysium</strong> is a text- and dialogue-driven RPG with no traditional combat. You investigate, talk and test <strong>skills</strong> that speak up inside your head, and every choice changes how the case and your character move forward.' } },
    { h: { pt: 'Ficha técnica', en: 'Fact sheet' } },
    { ul: [
      { pt: '<strong>Desenvolvimento:</strong> ZA/UM.', en: '<strong>Developer:</strong> ZA/UM.' },
      { pt: '<strong>Versão do guia:</strong> The Final Cut (2021), com dublagem completa nos diálogos.', en: '<strong>Guide version:</strong> The Final Cut (2021), with full voice acting in the dialogue.' },
      { pt: '<strong>Troféus:</strong> com platina, todos offline (a lista completa entra na aba Troféus).', en: '<strong>Trophies:</strong> with a platinum, all offline (the full list goes in the Trophies tab).' }
    ] },
    { h: { pt: 'O que importa para a platina', en: 'What matters for the platinum' } },
    { ul: [
      { pt: 'Exemplo: a distribuição inicial de pontos nas perícias muda o que dá para fazer, então planejar antes de começar poupa jogatina.', en: 'Example: the initial skill point distribution changes what you can do, so planning before you start saves a playthrough.' },
      { pt: 'Exemplo: muitas escolhas e testes de perícia só aparecem uma vez; vale salvar em arquivos separados nos pontos de decisão.', en: 'Example: many choices and skill checks only show up once; it pays to save in separate files at decision points.' }
    ] }
  ],
  modos: [   // aba "Modos de jogo": MESMA estrutura da jogabilidade, para TODOS os jogos. Por modo, repita o trio: título, imagem, texto leve. Troque o "Exemplo:" pelo real
    { h: { pt: 'Exemplo: nome do modo', en: 'Example: mode name' } },
    { img: '', razao: '21 / 9', alt: { pt: 'Exemplo: nome do modo', en: 'Example: mode name' }, leg: { pt: 'Exemplo: legenda da imagem do modo.', en: 'Example: caption for the mode image.' } },
    { p: { pt: 'Exemplo: um ou dois parágrafos curtos dizendo o que muda neste modo. Use <strong>negrito</strong> só no essencial.', en: 'Example: one or two short paragraphs saying what changes in this mode. Use <strong>bold</strong> only for what matters.' } }
  ],
  jogabilidade: [
    { h: { pt: 'Exemplo: perícias e testes', en: 'Example: skills and checks' } },
    { p: { pt: 'Escreva aqui como funcionam as perícias, os testes e o pensamento do personagem. Use <strong>negrito</strong> para destacar.', en: 'Write here how skills, checks and the character\'s thoughts work. Use <strong>bold</strong> to highlight.' } },
    { ul: [ { pt: 'Item de lista de exemplo.', en: 'Example list item.' } ] }
  ],
  roteiro: [                     // aba "Guia": o roteiro em etapas; status 'base' = rascunho
    { id: 'etapa-1-caso', setor: { pt: 'Etapa 1', en: 'Step 1' }, status: 'base', img: '',
      t: { pt: 'Etapa 1: montar o personagem e seguir o caso', en: 'Step 1: build the character and follow the case' },
      d: { pt: 'Exemplo: escolha das perícias e a investigação principal; é daqui que vem a maior parte dos troféus.', en: 'Example: skill choices and the main investigation; most trophies come from here.' },
      legCapa: { pt: '', en: '' },
      corpo: [ { h: { pt: 'Exemplo: o que fazer', en: 'Example: what to do' } }, { p: { pt: 'Descreva o passo aqui.', en: 'Describe the step here.' } } ] },
    { id: 'etapa-2-restante', setor: { pt: 'Etapa 2', en: 'Step 2' }, status: 'base', img: '',
      t: { pt: 'Etapa 2: o que sobrou', en: 'Step 2: what is left' },
      d: { pt: 'Exemplo: escolhas e testes que ficaram para trás e troféus restantes.', en: 'Example: choices and checks left behind and remaining trophies.' },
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
    { id: 'guia-criado', badge: 'novo', data: '2026-12-02', img: '',
      t: { pt: 'Guia criado', en: 'Guide created' }, d: { pt: 'Base do guia do Disco Elysium no ar: Visão geral, Jogabilidade, Guia, Troféus e Perdíveis.', en: 'Disco Elysium guide base is live: Overview, Gameplay, Guide, Trophies and Missables.' }, legCapa: { pt: '', en: '' },
      corpo: [ { h: { pt: 'O que já existe', en: 'What already exists' } }, { p: { pt: 'O sistema das abas está pronto. Os troféus e o roteiro completo entram nas próximas atualizações.', en: 'The tab system is ready. Trophies and the full walkthrough come in the next updates.' } } ] }
  ],
  trilha: [],
  detalhes: [],
  curiosidades: [],
  desenvolvedores: [
        { nome: 'ZA/UM', cargo: { pt: 'Desenvolvimento e publicação', en: 'Developer and publisher' } },
        { nome: 'Robert Kurvitz', cargo: { pt: 'Roteirista e designer principal', en: 'Lead writer and designer' } },
        { nome: 'Aleksander Rostov', cargo: { pt: 'Artista', en: 'Artist' } },
        { nome: 'British Sea Power', cargo: { pt: 'Compositor (banda)', en: 'Composer (band)' } },
        { nome: 'Kaur Kender', cargo: { pt: 'Produtor executivo', en: 'Executive producer' } },
      ],
  ocultas: ['modos', 'vozes', 'equipamentos', 'armaduras', 'bestiario', 'personagens', 'mapas', 'dlcs', 'trilha', 'detalhes', 'curiosidades'],   // abas escondidas do menu
  secoesExtra: ['inspiracoes'],   // abas opcionais ligadas neste jogo
  descoberto: { jogabilidade: 5, roteiro: 5, trofeus: 0 },
  notas: {
    trofeus: { pt: 'Lista de troféus em preparo.', en: 'Trophy list in progress.' }
  },
  refs: {}
}
