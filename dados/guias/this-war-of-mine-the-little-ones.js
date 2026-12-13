'use strict'

// ═══════════════════════════════════════
// GUIA DESTE ARQUIVO — This War of Mine: The Little Ones (11 bit studios; PS4, 2016), criado a partir do modelo novo-jogo.js.
// BASE ENXUTA: só o sistema e o essencial. Seção com [] mostra "em preparo" no site. Tudo que começa com "Exemplo:" é para trocar.
// Abas escondidas (ocultas) porque o jogo não precisa delas por enquanto: modos, vozes, equipamentos, armaduras, bestiario, personagens,
// mapas, dlcs, trilha, detalhes, curiosidades, desenvolvedores. Para ligar uma, tire o nome da lista ocultas no fim do arquivo.
// ═══════════════════════════════════════
JOGOS['this-war-of-mine-the-little-ones'] = {
  atualizado: '2026-12-03',
  img: '',                       // capa: 'imagens/this-war-of-mine-the-little-ones.jpg'. Vazio = capa colorida com a primeira letra
  abertura: [
    { pt: '<strong>This War of Mine: The Little Ones</strong> (11 bit studios) é o jogo de sobrevivência em que você comanda civis escondidos numa cidade sitiada, agora com <strong>crianças</strong> entre os sobreviventes. No PS4 são <strong>29 troféus com platina</strong>, todos offline. Este guia está em <strong>base</strong>: o sistema das abas está pronto e o conteúdo chega nas próximas atualizações.', en: '<strong>This War of Mine: The Little Ones</strong> (11 bit studios) is the survival game where you lead civilians hiding in a besieged city, now with <strong>children</strong> among the survivors. On PS4 there are <strong>29 trophies with a platinum</strong>, all offline. This guide is in <strong>base</strong> form: the tab system is ready and the content comes in the next updates.' }
  ],
  visaoGeral: [
    { h: { pt: 'O jogo em poucas linhas', en: 'The game in a few lines' } },
    { p: { pt: '<strong>This War of Mine</strong> mostra a guerra do lado de quem não é soldado: de dia você cuida do abrigo, e à noite manda alguém sair para buscar comida, remédios e materiais. A edição <strong>The Little Ones</strong> acrescenta <strong>crianças</strong> como sobreviventes.', en: '<strong>This War of Mine</strong> shows war from the side of those who are not soldiers: by day you look after the shelter, and at night you send someone out to look for food, medicine and materials. The <strong>The Little Ones</strong> edition adds <strong>children</strong> as survivors.' } },
    { h: { pt: 'Ficha técnica', en: 'Fact sheet' } },
    { ul: [
      { pt: '<strong>Desenvolvimento:</strong> 11 bit studios (publicação no PS4: Deep Silver).', en: '<strong>Developer:</strong> 11 bit studios (PS4 publisher: Deep Silver).' },
      { pt: '<strong>Lançamento no PS4:</strong> janeiro de 2016.', en: '<strong>PS4 release:</strong> January 2016.' },
      { pt: '<strong>Troféus:</strong> 29 no total (1 platina, 5 ouros, 12 pratas e 11 bronzes), todos offline. Quase todos são ocultos.', en: '<strong>Trophies:</strong> 29 in total (1 platinum, 5 golds, 12 silvers and 11 bronzes), all offline. Almost all are hidden.' },
      { pt: '<strong>Exclusivo do PS4:</strong> um abrigo extra, a grande mansão, na fase do dia.', en: '<strong>PS4 exclusive:</strong> an extra shelter, the large mansion, for the daytime phase.' }
    ] },
    { h: { pt: 'O que importa para a platina', en: 'What matters for the platinum' } },
    { ul: [
      { pt: 'Exemplo: a platina vem de terminar a guerra por diferentes caminhos, então conhecer os troféus antes de começar economiza partidas.', en: 'Example: the platinum comes from ending the war in different ways, so knowing the trophies before you start saves runs.' }
    ] }
  ],
  modos: [   // aba "Modos de jogo": MESMA estrutura da jogabilidade, para TODOS os jogos. Por modo, repita o trio: título, imagem, texto leve. Troque o "Exemplo:" pelo real
    { h: { pt: 'Exemplo: nome do modo', en: 'Example: mode name' } },
    { img: '', razao: '21 / 9', alt: { pt: 'Exemplo: nome do modo', en: 'Example: mode name' }, leg: { pt: 'Exemplo: legenda da imagem do modo.', en: 'Example: caption for the mode image.' } },
    { p: { pt: 'Exemplo: um ou dois parágrafos curtos dizendo o que muda neste modo. Use <strong>negrito</strong> só no essencial.', en: 'Example: one or two short paragraphs saying what changes in this mode. Use <strong>bold</strong> only for what matters.' } }
  ],
  jogabilidade: [
    { h: { pt: 'Exemplo: dia e noite', en: 'Example: day and night' } },
    { p: { pt: 'Escreva aqui como funciona o ciclo de dia e noite, o abrigo e as saídas. Use <strong>negrito</strong> para destacar.', en: 'Write here how the day and night cycle, the shelter and the scavenging runs work. Use <strong>bold</strong> to highlight.' } },
    { ul: [ { pt: 'Item de lista de exemplo.', en: 'Example list item.' } ] }
  ],
  roteiro: [                     // aba "Guia": o roteiro em etapas; status 'base' = rascunho
    { id: 'etapa-1-sobreviver', setor: { pt: 'Etapa 1', en: 'Step 1' }, status: 'base', img: '',
      t: { pt: 'Etapa 1: sobreviver até o fim da guerra', en: 'Step 1: survive until the war ends' },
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
    { id: 'guia-criado', badge: 'novo', data: '2026-12-03', img: '',
      t: { pt: 'Guia criado', en: 'Guide created' }, d: { pt: 'Base do guia do This War of Mine: The Little Ones no ar.', en: 'This War of Mine: The Little Ones guide base is live.' }, legCapa: { pt: '', en: '' },
      corpo: [ { h: { pt: 'O que já existe', en: 'What already exists' } }, { p: { pt: 'O sistema das abas está pronto. Os troféus e o roteiro completo entram nas próximas atualizações.', en: 'The tab system is ready. Trophies and the full walkthrough come in the next updates.' } } ] }
  ],
  trilha: [],
  detalhes: [],
  curiosidades: [],
  desenvolvedores: [
        { nome: '11 bit studios', cargo: { pt: 'Desenvolvimento e publicação', en: 'Developer and publisher' } },
        { nome: 'Michał Drozdowski', cargo: { pt: 'Diretor de design e líder do projeto', en: 'Design director and project lead' } },
        { nome: 'Przemysław Marszał', cargo: { pt: 'Diretor de arte e líder do projeto', en: 'Art director and project lead' } },
        { nome: 'Rafał Włosek', cargo: { pt: 'Designer', en: 'Designer' } },
        { nome: 'Grzegorz Mazur', cargo: { pt: 'Programador principal', en: 'Lead programmer' } },
        { nome: 'Bartosz Brzostek', cargo: { pt: 'Diretor técnico', en: 'Tech director' } },
        { nome: 'Dominik Zieliński', cargo: { pt: 'Artista principal e de personagens', en: 'Lead and character artist' } },
        { nome: 'Olaf Pożoga', cargo: { pt: 'Artista de personagens', en: 'Character artist' } },
        { nome: 'Piotr Musiał', cargo: { pt: 'Compositor', en: 'Composer' } },
        { nome: 'Grzegorz Miechowski', cargo: { pt: 'Ideia original e CEO do estúdio', en: 'Original idea and studio CEO' } },
      ],
  ocultas: ['modos', 'vozes', 'equipamentos', 'armaduras', 'bestiario', 'personagens', 'mapas', 'dlcs', 'trilha', 'detalhes', 'curiosidades'],   // abas escondidas do menu
  descoberto: { jogabilidade: 0, roteiro: 0, trofeus: 0 },
  notas: {
    trofeus: { pt: 'Lista de troféus em preparo.', en: 'Trophy list in progress.' }
  },
  refs: {}
}
