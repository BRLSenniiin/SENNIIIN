'use strict'

// ═══════════════════════════════════════
// GUIA DESTE ARQUIVO — Virginia (Variable State, 2016), criado a partir do modelo novo-jogo.js.
// BASE ENXUTA: só o essencial já conferido (visão geral, ficha técnica e desenvolvedores). Seção com [] mostra "em preparo" no site.
// Troféus: 18 (1 platina, 9 ouros, 6 pratas e 2 bronzes), todos offline. A lista completa ainda NÃO foi preenchida.
// Abas escondidas (ocultas) porque ainda não têm conteúdo: modos, mapas, bestiario, personagens, equipamentos, armaduras, perdiveis, dlcs, trilha, detalhes, curiosidades, vozes.
// Para ligar uma, escreva o conteúdo dela e tire o nome da lista ocultas no fim do arquivo.
// ═══════════════════════════════════════
JOGOS['virginia'] = {
  atualizado: '2026-12-10',
  img: '',                       // capa: 'imagens/virginia.jpg'. Vazio = capa colorida com a primeira letra
  abertura: [
    { pt: '<strong>Virginia</strong> (Variable State, 2016) é um mistério investigativo em primeira pessoa. Você vive a agente do FBI <strong>Anne Tarver</strong>, em seu primeiro caso: o desaparecimento de um garoto no interior da Virgínia. Tem <strong>18 troféus</strong>, com platina, todos offline. O guia está em <strong>base</strong>: o conteúdo entra aos poucos.',
      en: '<strong>Virginia</strong> (Variable State, 2016) is a first-person investigative mystery. You play FBI agent <strong>Anne Tarver</strong> on her first case: the disappearance of a boy in rural Virginia. It has <strong>18 trophies</strong>, including a platinum, all offline. The guide is in <strong>base</strong> form: the content is added little by little.' }
  ],
  visaoGeral: [
    { h: { pt: 'O jogo em poucas linhas', en: 'The game in a few lines' } },
    { p: { pt: '<strong>Virginia</strong> é um jogo de aventura em primeira pessoa, só para um jogador. Você é a <strong>Anne Tarver</strong>, agente recém-formada do FBI, e investiga o sumiço de um garoto ao lado da parceira, a agente <strong>Maria Halperin</strong>. A história se passa nos últimos dias do verão de 1992.', en: '<strong>Virginia</strong> is a first-person adventure game, single-player only. You are <strong>Anne Tarver</strong>, a newly graduated FBI agent, investigating a boy\'s disappearance alongside your partner, agent <strong>Maria Halperin</strong>. The story takes place in the last days of summer 1992.' } },
    { h: { pt: 'Ficha técnica', en: 'Fact sheet' } },
    { ul: [
      { pt: '<strong>Desenvolvimento:</strong> Variable State. <strong>Publicação:</strong> 505 Games.', en: '<strong>Developer:</strong> Variable State. <strong>Publisher:</strong> 505 Games.' },
      { pt: '<strong>Lançamento:</strong> 22 de setembro de 2016, para PS4, Xbox One, Windows e macOS. A versão de PS4 também roda no PS5.', en: '<strong>Release:</strong> September 22, 2016, for PS4, Xbox One, Windows and macOS. The PS4 version also runs on PS5.' },
      { pt: '<strong>Gênero:</strong> aventura de mistério, só para um jogador.', en: '<strong>Genre:</strong> mystery adventure, single-player only.' },
      { pt: '<strong>Trilha:</strong> composta por Lyndon Holland e gravada pela Orquestra Filarmônica de Praga.', en: '<strong>Score:</strong> composed by Lyndon Holland and recorded by the Prague Philharmonic Orchestra.' },
      { pt: '<strong>Troféus:</strong> 18, com platina (1 platina, 9 ouros, 6 pratas e 2 bronzes), todos offline.', en: '<strong>Trophies:</strong> 18, including a platinum (1 platinum, 9 gold, 6 silver and 2 bronze), all offline.' }
    ] }
  ],
  modos: [],
  jogabilidade: [],
  roteiro: [],
  mapas: [],
  bestiario: [],
  personagens: [],
  equipamentos: [],
  armaduras: [],
  trofeus: [],                   // a lista de troféus; formato nos comentários do guia do Abiotic Factor e no Silent Hill 2
  perdiveis: [],
  novidades: [
    { id: 'guia-criado', badge: 'novo', data: '2026-12-10', img: '',
      t: { pt: 'Guia criado', en: 'Guide created' }, d: { pt: 'Base do guia de Virginia no ar: Visão geral, Desenvolvedores e a estrutura do guia.', en: 'Virginia guide base is live: Overview, Developers and the guide structure.' }, legCapa: { pt: '', en: '' },
      corpo: [ { h: { pt: 'O que já existe', en: 'What already exists' } }, { p: { pt: 'O sistema das abas está pronto. Jogabilidade, roteiro e a lista de troféus entram nas próximas atualizações.', en: 'The tab system is ready. Gameplay, the walkthrough and the trophy list come in the next updates.' } } ] }
  ],
  trilha: [],
  detalhes: [],
  curiosidades: [],
  vozes: [],
  desenvolvedores: [
    { nome: 'Variable State', cargo: { pt: 'Desenvolvimento', en: 'Developer' } },
    { nome: '505 Games', cargo: { pt: 'Publicação', en: 'Publisher' } },
    { nome: 'Jonathan Burroughs', cargo: { pt: 'Fundador da Variable State', en: 'Co-founder of Variable State' } },
    { nome: 'Terry Kenny', cargo: { pt: 'Fundador da Variable State', en: 'Co-founder of Variable State' } },
    { nome: 'Carlos Aguilar', cargo: { pt: 'Produtor', en: 'Producer' } },
    { nome: 'Kieran Keegan', cargo: { pt: 'Programador', en: 'Programmer' } },
    { nome: 'Lyndon Holland', cargo: { pt: 'Compositor', en: 'Composer' } }
  ],
  ocultas: ['modos', 'mapas', 'bestiario', 'personagens', 'equipamentos', 'armaduras', 'perdiveis', 'dlcs', 'trilha', 'detalhes', 'curiosidades', 'vozes'],   // abas escondidas do menu
  secoesExtra: [],               // abas opcionais ligadas neste jogo
  descoberto: { roteiro: 0, trofeus: 0 },
  notas: {
    trofeus: { pt: 'Lista de troféus em preparo.', en: 'Trophy list in progress.' }
  },
  refs: {}
}
