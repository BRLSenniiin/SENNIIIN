'use strict'

// ═══════════════════════════════════════
// GUIA DESTE ARQUIVO — Virginia (Variable State, 2016), criado a partir do modelo novo-jogo.js.
// BASE ENXUTA: só o essencial já conferido (visão geral, ficha técnica e desenvolvedores). Seção com [] mostra "em preparo" no site.
// Troféus: 18 (1 platina, 9 ouros, 6 pratas e 2 bronzes), todos offline. A lista completa ainda NÃO foi preenchida.
// Abas com BASE (já ligadas, conteúdo mínimo para você continuar): personagens, trilha, curiosidades, historia, inspiracoes, simbolismo, teorias. Cada uma tem um comentário BASE explicando o formato.
// Abas escondidas (ocultas) porque ainda não têm conteúdo: modos, mapas, bestiario, equipamentos, armaduras, perdiveis, dlcs, detalhes, vozes.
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
  personagens: [   // BASE: cada ficha tem id, nome, funcao, img ('' = sem retrato), resumo, tags e jogo (pares rótulo/valor). Campos opcionais: frase, historia, dados, curiosidades.
    { id: 'anne-tarver', nome: 'Anne Tarver', funcao: { pt: 'Protagonista · Agente do FBI', en: 'Protagonist · FBI agent' }, img: '',
      resumo: { pt: 'Agente recém-formada do FBI, em seu primeiro caso. É a personagem que você controla.', en: 'Newly graduated FBI agent on her first case. She is the character you control.' },
      tags: [ { pt: 'FBI', en: 'FBI' } ],
      jogo: [ { rot: { pt: 'Papel', en: 'Role' }, v: { pt: 'Protagonista', en: 'Protagonist' } } ] },
    { id: 'maria-halperin', nome: 'Maria Halperin', funcao: { pt: 'Parceira de Anne · Agente do FBI', en: 'Anne\'s partner · FBI agent' }, img: '',
      resumo: { pt: 'Agente experiente e de reputação abalada dentro do FBI. É a parceira de Anne no caso.', en: 'Experienced agent with a damaged reputation inside the FBI. She is Anne\'s partner on the case.' },
      tags: [ { pt: 'FBI', en: 'FBI' } ],
      jogo: [ { rot: { pt: 'Papel', en: 'Role' }, v: { pt: 'Parceira de Anne', en: 'Anne\'s partner' } } ] },
    { id: 'lucas-fairfax', nome: 'Lucas Fairfax', funcao: { pt: 'Garoto desaparecido', en: 'Missing boy' }, img: '',
      resumo: { pt: 'Garoto da cidade de Kingdom cujo desaparecimento dá início à investigação.', en: 'Boy from the town of Kingdom whose disappearance starts the investigation.' },
      tags: [ { pt: 'Kingdom', en: 'Kingdom' } ],
      jogo: [ { rot: { pt: 'Papel', en: 'Role' }, v: { pt: 'Centro do caso', en: 'Center of the case' } } ] }
  ],
  equipamentos: [],
  armaduras: [],
  trofeus: [],                   // a lista de troféus; formato nos comentários do guia do Abiotic Factor e no Silent Hill 2
  perdiveis: [],
  novidades: [
    { id: 'guia-criado', badge: 'novo', data: '2026-12-10', img: '',
      t: { pt: 'Guia criado', en: 'Guide created' }, d: { pt: 'Base do guia de Virginia no ar: Visão geral, Desenvolvedores e a estrutura do guia.', en: 'Virginia guide base is live: Overview, Developers and the guide structure.' }, legCapa: { pt: '', en: '' },
      corpo: [ { h: { pt: 'O que já existe', en: 'What already exists' } }, { p: { pt: 'O sistema das abas está pronto. Jogabilidade, roteiro e a lista de troféus entram nas próximas atualizações.', en: 'The tab system is ready. Gameplay, the walkthrough and the trophy list come in the next updates.' } } ] }
  ],
  trilhaTexto: [   // BASE: texto da aba Trilha sonora. Blocos: h, p, ul, destaque. A lista de faixas (trilha: [ { t, por, youtube... } ]) fica vazia até você levantar as músicas.
    { h: { pt: 'Quem fez a música', en: 'Who made the music' } },
    { p: { pt: 'Lyndon Holland compôs a música e criou os efeitos sonoros (Foley) do jogo, segundo a Wikipédia. A trilha rendeu a ele o prêmio de Música no BAFTA Games Awards de 2017.', en: 'Lyndon Holland composed the music and created the game\'s sound effects (Foley), according to Wikipedia. The score earned him the Music award at the 2017 British Academy Games Awards.' } }
  ],
  trilha: [],
  detalhes: [],
  curiosidades: [   // BASE: cada item tem t (título) e d (texto curto); img opcional. Quando a informação vier de entrevista, cite só o NOME do local no texto.
    { t: { pt: 'Sem diálogo falado, por escolha', en: 'No spoken dialogue, by choice' }, d: { pt: 'Segundo a Wikipédia, os desenvolvedores decidiram não ter falas para manter a equipe pequena e ágil e deixar o foco na edição cinematográfica.', en: 'According to Wikipedia, the developers chose to have no dialogue to keep the team small and agile and keep the focus on cinematic editing.' } },
    { t: { pt: 'Primeiro jogo da Variable State', en: 'Variable State\'s first game' }, d: { pt: 'Virginia é o primeiro jogo do estúdio britânico, fundado por Jonathan Burroughs e Terry Kenny, ex-desenvolvedores da DeepMind. Segundo a Wikipédia, toda a equipe trabalha à distância.', en: 'Virginia is the first game from the British studio founded by Jonathan Burroughs and Terry Kenny, former DeepMind developers. According to Wikipedia, the whole team works remotely.' } },
    { t: { pt: 'Prêmios de música e roteiro', en: 'Music and writing awards' }, d: { pt: 'Em 2017, o jogo ganhou o BAFTA de Música e o Writers\' Guild Award de melhor roteiro de videogame, segundo a Wikipédia.', en: 'In 2017 the game won the BAFTA for Music and the Writers\' Guild Award for Best Writing in a Video Game, according to Wikipedia.' } }
  ],
  vozes: [],
  historia: [   // BASE (aba opcional, texto corrido): blocos h, p, ul, destaque. Aqui entra o resumo da história; a Visão geral já traz a premissa, não repita.
    { destaque: { pt: '<strong>Spoilers.</strong> Esta página vai falar da história do jogo.', en: '<strong>Spoilers.</strong> This page will discuss the story of the game.' } },
    { h: { pt: 'Como a história é contada', en: 'How the story is told' } },
    { p: { pt: 'A história chega em cenas curtas e sem fala, apoiada na edição de cortes e na atuação dos personagens. O resumo, na ordem do jogo, ainda será escrito.', en: 'The story comes in short, wordless scenes, supported by film-style cuts and the characters\' acting. The summary, in game order, is still to be written.' } }
  ],
  inspiracoes: [   // BASE (aba opcional): cada item tem nome, tipo, imgs (vazio = moldura vazia), d (texto), fonte (só o NOME do local) e conf ('dev' = confirmada pelos desenvolvedores; 'apontada' = semelhança apontada por terceiros)
    { nome: { pt: 'Twin Peaks', en: 'Twin Peaks' }, tipo: { pt: 'Série', en: 'Series' }, imgs: [], conf: 'dev', fonte: { pt: 'Wikipédia', en: 'Wikipedia' },
      d: { pt: 'A equipe tinha interesse em produções de FBI noir dos anos 1990, como Twin Peaks, e isso serviu de ponto de partida para a história original.', en: 'The team shared an interest in 1990s FBI noir productions, such as Twin Peaks, and that became the starting point for the original story.' } },
    { nome: { pt: 'Arquivo X', en: 'The X-Files' }, tipo: { pt: 'Série', en: 'Series' }, imgs: [], conf: 'dev', fonte: { pt: 'Wikipédia', en: 'Wikipedia' },
      d: { pt: 'Citada junto com Twin Peaks entre as produções de FBI noir que inspiraram a equipe.', en: 'Mentioned alongside Twin Peaks among the FBI noir productions that inspired the team.' } },
    { nome: { pt: 'Thirty Flights of Loving', en: 'Thirty Flights of Loving' }, tipo: { pt: 'Jogo', en: 'Game' }, imgs: [], conf: 'dev', fonte: { pt: 'Wikipédia', en: 'Wikipedia' },
      d: { pt: 'Segundo a Wikipédia, a equipe voltou a avançar com o projeto depois de jogar esse jogo de Brendon Chung e ver o uso criativo da edição cinematográfica em tempo real.', en: 'According to Wikipedia, the team got the project moving again after playing this game by Brendon Chung and seeing its creative use of real-time cinematic editing.' } }
  ],
  simbolismo: [   // BASE (aba opcional, texto corrido): blocos h, p, ul, destaque, ir. Leituras de fãs e crítica; atribua cada leitura ao NOME do local de onde veio.
    { destaque: { pt: '<strong>Spoilers.</strong> Esta página fala da história do jogo.', en: '<strong>Spoilers.</strong> This page discusses the story of the game.' } },
    { destaque: { pt: 'O que está aqui são <strong>leituras e interpretações</strong>, não confirmações dos desenvolvedores.', en: 'What is here are <strong>readings and interpretations</strong>, not confirmations from the developers.' } },
    { h: { pt: 'Objetos que voltam', en: 'Recurring objects' } },
    { ul: [ { pt: '<strong>A chave quebrada:</strong> para o Twinfinite, a chave que Anne deixa na mesa do diner no fim sugere que ela deixou a bagagem para trás.', en: '<strong>The broken key:</strong> for Twinfinite, the key Anne leaves on the diner table at the end suggests she has left her baggage behind.' } ] },
    { ir: 'teorias', t: { pt: 'Ver Teorias →', en: 'See Theories →' } }
  ],
  teorias: [   // BASE (aba opcional, texto corrido): blocos h, p, ul, destaque, ir. Para virar dossiês (cards), troque por itens { id, cat, t, d, corpo } como no Silent Hill 2.
    { destaque: { pt: '<strong>Spoilers.</strong> Esta página fala da história do jogo.', en: '<strong>Spoilers.</strong> This page discusses the story of the game.' } },
    { destaque: { pt: '<strong>Teorias não são fatos.</strong> São explicações possíveis para o que o jogo deixa em aberto.', en: '<strong>Theories are not facts.</strong> They are possible explanations for what the game leaves open.' } },
    { h: { pt: 'Culto ou conspiração?', en: 'Cult or conspiracy?' } },
    { p: { pt: 'O Twinfinite lê a visão de Anne como um encontro entre as figuras de poder de Kingdom, e considera possível que haja um acobertamento do governo por trás do caso de Lucas.', en: 'Twinfinite reads Anne\'s vision as a meeting of Kingdom\'s figures of power, and considers it possible that a government cover-up lies behind Lucas\'s case.' } },
    { ir: 'simbolismo', t: { pt: 'Ver Simbolismo →', en: 'See Symbolism →' } }
  ],
  desenvolvedores: [
    { nome: 'Variable State', cargo: { pt: 'Desenvolvimento', en: 'Developer' } },
    { nome: '505 Games', cargo: { pt: 'Publicação', en: 'Publisher' } },
    { nome: 'Jonathan Burroughs', cargo: { pt: 'Fundador da Variable State', en: 'Co-founder of Variable State' } },
    { nome: 'Terry Kenny', cargo: { pt: 'Fundador da Variable State', en: 'Co-founder of Variable State' } },
    { nome: 'Carlos Aguilar', cargo: { pt: 'Produtor', en: 'Producer' } },
    { nome: 'Kieran Keegan', cargo: { pt: 'Programador', en: 'Programmer' } },
    { nome: 'Lyndon Holland', cargo: { pt: 'Compositor', en: 'Composer' } }
  ],
  ocultas: ['modos', 'mapas', 'bestiario', 'equipamentos', 'armaduras', 'perdiveis', 'dlcs', 'detalhes', 'vozes'],   // abas escondidas do menu
  secoesExtra: ['historia', 'inspiracoes', 'simbolismo', 'teorias'],               // abas opcionais ligadas neste jogo
  descoberto: { roteiro: 0, trofeus: 0 },
  notas: {
    trofeus: { pt: 'Lista de troféus em preparo.', en: 'Trophy list in progress.' }
  },
  refs: {}
}
