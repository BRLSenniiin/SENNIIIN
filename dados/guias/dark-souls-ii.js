'use strict'

// ═══════════════════════════════════════
// GUIA DESTE ARQUIVO — Dark Souls II (FromSoftware, 2014; versão Scholar of the First Sin, 2015, de PS4, jogável também no PS5), criado a partir do modelo novo-jogo.js.
// BASE ENXUTA: só o sistema e o essencial. Seção com [] mostra "em preparo" no site. Tudo que começa com "Exemplo:" é para trocar.
// Abas escondidas (ocultas) porque o jogo não precisa delas por enquanto: modos, vozes, equipamentos, armaduras, bestiario, personagens,
// perdiveis, dlcs, trilha, detalhes, curiosidades, desenvolvedores. Para ligar uma, tire o nome da lista ocultas no fim do arquivo.
// ═══════════════════════════════════════
JOGOS['dark-souls-ii'] = {
  atualizado: '2026-12-03',
  img: '',                       // capa: 'imagens/dark-souls-ii.jpg'. Vazio = capa colorida com a primeira letra
  abertura: [
    { pt: '<strong>Dark Souls II</strong> (FromSoftware, 2014) leva o <strong>Portador da Maldição</strong> ao reino decadente de <strong>Drangleic</strong>. Este guia é da versão de PlayStation 4, <strong>Scholar of the First Sin</strong> (2015, jogável também no PS5), que traz os três DLCs e tem <strong>troféus com platina</strong>. O guia está em <strong>base</strong>: o sistema já funciona e o conteúdo entra aos poucos.', en: '<strong>Dark Souls II</strong> (FromSoftware, 2014) takes the <strong>Bearer of the Curse</strong> to the decaying kingdom of <strong>Drangleic</strong>. This guide covers the PlayStation 4 version, <strong>Scholar of the First Sin</strong> (2015, also playable on PS5), which includes all three DLCs and has <strong>trophies with a platinum</strong>. The guide is a <strong>base</strong>: the system already works and the content comes in over time.' }
  ],
  visaoGeral: [
    { h: { pt: 'O jogo em poucas linhas', en: 'The game in a few lines' } },
    { p: { pt: '<strong>Dark Souls II</strong> é um RPG de ação da FromSoftware, conhecido pela dificuldade. Você cria um personagem, explora o reino de Drangleic, enfrenta <strong>chefes</strong> e usa as <strong>fogueiras</strong> para descansar e evoluir. A platina cobre o jogo inteiro: história, magias, armas e os DLCs.', en: '<strong>Dark Souls II</strong> is a FromSoftware action RPG known for its difficulty. You create a character, explore the kingdom of Drangleic, face <strong>bosses</strong> and use <strong>bonfires</strong> to rest and level up. The platinum covers the whole game: story, spells, weapons and the DLCs.' } },
    { h: { pt: 'Ficha técnica', en: 'Fact sheet' } },
    { ul: [
      { pt: '<strong>Desenvolvimento:</strong> FromSoftware. <strong>Publicação:</strong> Bandai Namco.', en: '<strong>Developer:</strong> FromSoftware. <strong>Publisher:</strong> Bandai Namco.' },
      { pt: '<strong>Lançamento:</strong> março de 2014 (versão original); <strong>Scholar of the First Sin</strong> em abril de 2015, no PS4, no Xbox One e no PC. A versão de PS4 vale também no PS5.', en: '<strong>Release:</strong> March 2014 (original version); <strong>Scholar of the First Sin</strong> in April 2015, on PS4, Xbox One and PC. The PS4 version also works on PS5.' },
      { pt: '<strong>Troféus:</strong> com platina (a lista completa entra na aba Troféus).', en: '<strong>Trophies:</strong> with a platinum (the full list goes in the Trophies tab).' }
    ] },
    { h: { pt: 'O que importa para a platina', en: 'What matters for the platinum' } },
    { ul: [
      { pt: 'Exemplo: a platina pede mais de uma jogatina (New Game, New Game+ e New Game++), então vale planejar o caminho antes de começar.', en: 'Example: the platinum asks for more than one playthrough (New Game, New Game+ and New Game++), so it pays to plan the route before you start.' },
      { pt: 'Exemplo: matar certos NPCs pode bloquear magias e itens ligados a troféus, então vale conferir os avisos antes de agir.', en: 'Example: killing certain NPCs can block spells and items tied to trophies, so it pays to check the warnings before acting.' }
    ] }
  ],
  modos: [   // aba "Modos de jogo": MESMA estrutura da jogabilidade, para TODOS os jogos. Por modo, repita o trio: título, imagem, texto leve. Troque o "Exemplo:" pelo real
    { h: { pt: 'Exemplo: nome do modo', en: 'Example: mode name' } },
    { img: '', razao: '21 / 9', alt: { pt: 'Exemplo: nome do modo', en: 'Example: mode name' }, leg: { pt: 'Exemplo: legenda da imagem do modo.', en: 'Example: caption for the mode image.' } },
    { p: { pt: 'Exemplo: um ou dois parágrafos curtos dizendo o que muda neste modo. Use <strong>negrito</strong> só no essencial.', en: 'Example: one or two short paragraphs saying what changes in this mode. Use <strong>bold</strong> only for what matters.' } }
  ],
  jogabilidade: [
    { h: { pt: 'Exemplo: ciclo de jogo', en: 'Example: game loop' } },
    { p: { pt: 'Escreva aqui como funciona o ciclo do jogo (fogueiras, almas, evolução, chefes). Use <strong>negrito</strong> para destacar.', en: 'Write here how the game loop works (bonfires, souls, leveling, bosses). Use <strong>bold</strong> to highlight.' } },
    { ul: [ { pt: 'Item de lista de exemplo.', en: 'Example list item.' } ] }
  ],
  roteiro: [                     // aba "Guia": o roteiro em etapas; status 'base' = rascunho
    { id: 'etapa-1-primeira-jogatina', setor: { pt: 'Etapa 1', en: 'Step 1' }, status: 'base', img: '',
      t: { pt: 'Etapa 1: primeira jogatina (New Game)', en: 'Step 1: first playthrough (New Game)' },
      d: { pt: 'Exemplo: termine a história pela primeira vez, atento ao que pode ser perdido.', en: 'Example: finish the story for the first time, watching out for what can be missed.' },
      legCapa: { pt: '', en: '' },
      corpo: [ { h: { pt: 'Exemplo: o que fazer', en: 'Example: what to do' } }, { p: { pt: 'Descreva o passo aqui.', en: 'Describe the step here.' } } ] },
    { id: 'etapa-2-new-game-plus', setor: { pt: 'Etapa 2', en: 'Step 2' }, status: 'base', img: '',
      t: { pt: 'Etapa 2: New Game+', en: 'Step 2: New Game+' },
      d: { pt: 'Exemplo: o que fica para a segunda jogatina.', en: 'Example: what is left for the second playthrough.' },
      legCapa: { pt: '', en: '' },
      corpo: [ { h: { pt: 'Exemplo: o que fazer', en: 'Example: what to do' } }, { p: { pt: 'Descreva o passo aqui.', en: 'Describe the step here.' } } ] },
    { id: 'etapa-3-new-game-plus-plus', setor: { pt: 'Etapa 3', en: 'Step 3' }, status: 'base', img: '',
      t: { pt: 'Etapa 3: New Game++ e o que sobrou', en: 'Step 3: New Game++ and what is left' },
      d: { pt: 'Exemplo: a terceira jogatina e a limpeza final.', en: 'Example: the third playthrough and the final cleanup.' },
      legCapa: { pt: '', en: '' },
      corpo: [ { h: { pt: 'Exemplo: o que fazer', en: 'Example: what to do' } }, { p: { pt: 'Descreva o passo aqui.', en: 'Describe the step here.' } } ] }
  ],
  mapas: [                       // t = nome, d = descrição, href = link do mapa
    { t: { pt: 'Exemplo: mapa de Drangleic', en: 'Example: Drangleic map' }, d: { pt: 'Descrição curta.', en: 'Short description.' }, href: '#jogo/dark-souls-ii/mapas' }
  ],
  bestiario: [
    { id: 'the-last-giant', tipo: 'criatura', nome: 'The Last Giant', img: '', locais: ['Forest of Fallen Giants'],
      resumo: { pt: 'Chefe: gigante com um pilar de pedra cravado no tronco e várias espadas nas costas.', en: 'Boss: a giant with a stone pillar impaled through its torso and many swords lodged in its back.' },
      info: [
        { k: 'comportamento', gif: '', itens: [ { pt: 'Quando chega à metade da vida, arranca o próprio braço e o usa como clava.', en: 'At half health it rips off its own arm and uses it as a club.' }, { pt: 'A cabeça é um ponto fraco: os golpes que acertam ali causam muito mais dano.', en: 'The head is a weak point: hits that land there deal far more damage.' } ] },
        { k: 'solta', gif: '', itens: [ { pt: 'Soul of the Last Giant, Soldier Key e 10.000 almas.', en: 'Soul of the Last Giant, Soldier Key and 10,000 souls.' } ] }
      ] }
  ],
  personagens: [],
  equipamentos: [
    { cat: 'melee', nome: 'Hand Axe', nota: { pt: 'Arma inicial da classe Bandit, que também começa com um arco curto e 25 flechas de madeira.', en: 'Starting weapon of the Bandit class, which also starts with a short bow and 25 wooden arrows.' } }
  ],
  armaduras: [],
  trofeus: [],                   // a lista de troféus; formato nos comentários do guia do Abiotic Factor e no Silent Hill 2
  perdiveis: [],
  novidades: [
    { id: 'guia-criado', badge: 'novo', data: '2026-12-03', img: '',
      t: { pt: 'Guia criado', en: 'Guide created' }, d: { pt: 'Base do guia do Dark Souls II no ar: Visão geral, Jogabilidade, Guia, Mapas e Troféus.', en: 'Dark Souls II guide base is live: Overview, Gameplay, Guide, Maps and Trophies.' }, legCapa: { pt: '', en: '' },
      corpo: [ { h: { pt: 'O que já existe', en: 'What already exists' } }, { p: { pt: 'O sistema das abas está pronto. Os troféus e o roteiro completo entram nas próximas atualizações.', en: 'The tab system is ready. Trophies and the full walkthrough come in the next updates.' } } ] }
  ],
  inspiracoes: [
    { nome: { pt: 'King\'s Field (FromSoftware, 1994)', en: 'King\'s Field (FromSoftware, 1994)' },
      tipo: { pt: 'Jogo', en: 'Game' },
      conf: 'dev',
      imgs: [],
      d: { pt: 'Yui Tanimura, um dos diretores do Dark Souls II, contou em entrevista que a série King\'s Field foi o que o levou à indústria de jogos. A série, da própria FromSoftware, é tratada como ponto de partida do estúdio.', en: 'Yui Tanimura, one of the directors of Dark Souls II, said in an interview that the King\'s Field series is what brought him to the game industry. The series, from FromSoftware itself, is treated as one of the studio\'s starting points.' },
      pontos: [ { pt: 'King\'s Field é visto como antecessor espiritual de Demon\'s Souls e Dark Souls.', en: 'King\'s Field is seen as the spiritual predecessor of Demon\'s Souls and Dark Souls.' } ],
      fonte: { pt: 'Spong, Red Bull e Destructoid', en: 'Spong, Red Bull and Destructoid' } }
  ],
  organizacoes: [
    { id: 'way-of-blue', nome: { pt: 'Way of Blue', en: 'Way of Blue' }, tipo: { pt: 'Pacto', en: 'Covenant' }, img: '',
      lider: 'Crestfallen Saulden', local: { pt: 'Majula', en: 'Majula' },
      d: { pt: 'O Way of Blue é um dos pactos do jogo e o mais cedo que dá para encontrar. Ele ajuda quem é invadido por outros jogadores, e os Blue Sentinels socorrem seus membros nessas invasões.', en: 'The Way of Blue is one of the game\'s covenants and the earliest one you can find. It helps those who are invaded by other players, and the Blue Sentinels come to the aid of its members during those invasions.' },
      fatos: [ { k: { pt: 'Como entrar', en: 'How to join' }, v: { pt: 'Falar com Crestfallen Saulden, na base da torre de Majula, sem requisito.', en: 'Speak with Crestfallen Saulden at the base of the tower in Majula, no requirement.' } } ] }
  ],
  colecionaveis: [
    { nome: { pt: 'Coração da Névoa Cinzenta (Ashen Mist Heart)', en: 'Ashen Mist Heart' }, cat: 'desafio', nota: { pt: 'Troféu Ancient Dragon: adquira o Ashen Mist Heart.', en: 'Ancient Dragon trophy: acquire the Ashen Mist Heart.' } }
  ],
  segredos: [
    { id: 'gigantes-escondidos', setor: '', img: '',
      t: { pt: 'Gigantes escondidos na Black Gulch', en: 'Hidden giants in Black Gulch' },
      d: { pt: 'Dois gigantes vivem em uma sala escondida, além do Last Giant.', en: 'Two giants live in a hidden room, besides the Last Giant.' },
      legCapa: { pt: '', en: '' },
      corpo: [
        { h: { pt: 'O detalhe', en: 'The detail' } },
        { p: { pt: 'Apesar do nome, o Last Giant não é o único: há outros dois gigantes em uma sala escondida na Black Gulch. Derrotá-los rende a Forgotten Key e a quinta Soul of a Giant.', en: 'Despite his name, the Last Giant is not the only one: two other giants live in a hidden room in Black Gulch. Defeating them yields the Forgotten Key and the fifth Soul of a Giant.' } },
        { destaque: { pt: 'Fonte: Dark Souls Wiki e GameSpot.', en: 'Source: Dark Souls Wiki and GameSpot.' } }
      ] }
  ],
  trilha: [
    { t: 'Majula', por: 'Motoi Sakuraba' }
  ],
  vozes: [
    { nome: 'Sarah Beck Mather', papel: { pt: 'Lucatiel de Mirrah', en: 'Lucatiel of Mirrah' } }
  ],
  detalhes: [],
  curiosidades: [],
  desenvolvedores: [
        { nome: 'FromSoftware', cargo: { pt: 'Desenvolvimento', en: 'Developer' } },
        { nome: 'Bandai Namco Games', cargo: { pt: 'Publicação', en: 'Publisher' } },
        { nome: 'Tomohiro Shibuya', cargo: { pt: 'Diretor', en: 'Director' } },
        { nome: 'Yui Tanimura', cargo: { pt: 'Diretor', en: 'Director' } },
        { nome: 'Hidetaka Miyazaki', cargo: { pt: 'Supervisor', en: 'Supervisor' } },
        { nome: 'Masanori Takeuchi', cargo: { pt: 'Produtor', en: 'Producer' } },
        { nome: 'Naotoshi Zin', cargo: { pt: 'Designer', en: 'Designer' } },
        { nome: 'Yoshitaka Suzuki', cargo: { pt: 'Programador', en: 'Programmer' } },
        { nome: 'Keiichiro Ogawa', cargo: { pt: 'Artista', en: 'Artist' } },
        { nome: 'Daisuke Satake', cargo: { pt: 'Artista conceitual principal', en: 'Lead concept artist' } },
        { nome: 'Toshifumi Nabeshima', cargo: { pt: 'Roteirista', en: 'Writer' } },
        { nome: 'Motoi Sakuraba', cargo: { pt: 'Compositor', en: 'Composer' } },
        { nome: 'Yuka Kitamura', cargo: { pt: 'Compositora', en: 'Composer' } },
      ],
  ocultas: ['modos', 'armaduras', 'personagens', 'perdiveis', 'dlcs', 'detalhes', 'curiosidades'],   // abas escondidas do menu
  secoesExtra: ['inspiracoes', 'organizacoes', 'colecionaveis', 'segredos'],   // abas opcionais ligadas neste jogo
  rotulos: { equipamentos: { pt: 'Armas', en: 'Weapons' } },   // a aba Equipamentos aparece como Armas
  descoberto: { jogabilidade: 5, roteiro: 5, mapas: 5, trofeus: 0 },
  notas: {
    trofeus: { pt: 'Lista de troféus em preparo.', en: 'Trophy list in progress.' }
  },
  refs: {}
}
