'use strict'

// ═══════════════════════════════════════
// GUIA DESTE ARQUIVO — Sanitarium (DreamForge Intertainment, 1998), criado no mesmo molde do guia de Virginia.
// BASE ENXUTA: só o essencial já conferido (visão geral, ficha técnica e desenvolvedores). Seção com [] mostra "em preparo" no site.
// Jogo de PC (Windows) sem troféus na versão original: por isso as abas Troféus e Perdíveis ficam escondidas (ocultas) e o card não tem platina.
// Abas escondidas (ocultas) porque ainda não têm conteúdo: modos, mapas, bestiario, personagens, equipamentos, armaduras, trofeus, perdiveis, dlcs, trilha, detalhes, curiosidades, vozes.
// Para ligar uma, escreva o conteúdo dela e tire o nome da lista ocultas no fim do arquivo.
// ═══════════════════════════════════════
JOGOS['sanitarium'] = {
  atualizado: '2026-12-10',
  img: '',                       // capa: 'imagens/sanitarium.jpg'. Vazio = capa colorida com a primeira letra
  abertura: [
    { pt: '<strong>Sanitarium</strong> (DreamForge Intertainment, 1998) é uma aventura point-and-click de horror psicológico para PC. Você vive <strong>Max</strong>, um homem que acorda desfigurado e sem memória em um sanatório e precisa descobrir quem é e o que aconteceu com ele. O guia está em <strong>base</strong>: o conteúdo entra aos poucos.',
      en: '<strong>Sanitarium</strong> (DreamForge Intertainment, 1998) is a psychological horror point-and-click adventure for PC. You play <strong>Max</strong>, a man who wakes up disfigured and with no memory in an asylum and has to find out who he is and what happened to him. The guide is in <strong>base</strong> form: the content is added little by little.' }
  ],
  visaoGeral: [
    { h: { pt: 'O jogo em poucas linhas', en: 'The game in a few lines' } },
    { p: { pt: '<strong>Sanitarium</strong> é uma aventura point-and-click de horror psicológico, só para um jogador. Max acorda em um sanatório sem lembrar de nada e, ao longo da história, atravessa mundos muito diferentes entre si, tentando entender o que é real e por que está ali.', en: '<strong>Sanitarium</strong> is a psychological horror point-and-click adventure, single-player only. Max wakes up in an asylum remembering nothing and, over the story, travels through worlds very different from one another, trying to work out what is real and why he is there.' } },
    { h: { pt: 'Ficha técnica', en: 'Fact sheet' } },
    { ul: [
      { pt: '<strong>Desenvolvimento:</strong> DreamForge Intertainment. <strong>Publicação original:</strong> ASC Games.', en: '<strong>Developer:</strong> DreamForge Intertainment. <strong>Original publisher:</strong> ASC Games.' },
      { pt: '<strong>Lançamento original:</strong> 30 de abril de 1998, para Windows. Segundo a Wikipédia, as versões de iOS e Android saíram em 2015.', en: '<strong>Original release:</strong> April 30, 1998, for Windows. According to Wikipedia, the iOS and Android versions came out in 2015.' },
      { pt: '<strong>Gênero:</strong> aventura point-and-click de horror psicológico, só para um jogador.', en: '<strong>Genre:</strong> psychological horror point-and-click adventure, single-player only.' },
      { pt: '<strong>Sanitarium Enhanced:</strong> edição atualizada, publicada pela Ziggurat Interactive e desenvolvida pela QUByte Interactive, com tela larga, suporte a controle, modo de dicas e galeria de extras. Chega em 15 de dezembro de 2026 para PC (Steam, Epic Games Store e GOG), PS4, PS5 e Xbox Series, com o Switch logo depois (fontes: Gematsu, Bloody Disgusting e Rely on Horror).', en: '<strong>Sanitarium Enhanced:</strong> an updated edition, published by Ziggurat Interactive and developed by QUByte Interactive, with widescreen, controller support, a hint mode and an extras gallery. It arrives on December 15, 2026 for PC (Steam, Epic Games Store and GOG), PS4, PS5 and Xbox Series, with Switch shortly after (sources: Gematsu, Bloody Disgusting and Rely on Horror).' },
      { pt: '<strong>Duração:</strong> cerca de 8 a 10 horas, pelo tempo de jogo listado na GOG.', en: '<strong>Length:</strong> about 8 to 10 hours, based on the time to beat listed on GOG.' },
      { pt: '<strong>Recepção:</strong> segundo a Wikipédia, vendeu cerca de 300 mil unidades e dividiu o prêmio de Melhor Aventura do Computer Gaming World de 1999 com Grim Fandango.', en: '<strong>Reception:</strong> according to Wikipedia, it sold around 300,000 units and shared Computer Gaming World\'s 1999 Best Adventure award with Grim Fandango.' }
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
  trofeus: [],
  perdiveis: [],
  novidades: [
    { id: 'guia-criado', badge: 'novo', data: '2026-12-10', img: '',
      t: { pt: 'Guia criado', en: 'Guide created' }, d: { pt: 'Base do guia de Sanitarium no ar: Visão geral, Desenvolvedores e a estrutura do guia.', en: 'Sanitarium guide base is live: Overview, Developers and the guide structure.' }, legCapa: { pt: '', en: '' },
      corpo: [ { h: { pt: 'O que já existe', en: 'What already exists' } }, { p: { pt: 'O sistema das abas está pronto. Jogabilidade e roteiro entram nas próximas atualizações.', en: 'The tab system is ready. Gameplay and the walkthrough come in the next updates.' } } ] }
  ],
  trilha: [],
  detalhes: [],
  curiosidades: [],
  vozes: [],
  desenvolvedores: [
    { nome: 'DreamForge Intertainment', cargo: { pt: 'Desenvolvimento', en: 'Developer' } },
    { nome: 'ASC Games', cargo: { pt: 'Publicação original', en: 'Original publisher' } },
    { nome: 'Michael Nicholson', cargo: { pt: 'Designer e roteirista', en: 'Designer and writer' } },
    { nome: 'Chris Pasetto', cargo: { pt: 'Roteirista', en: 'Writer' } },
    { nome: 'Chad Freeman', cargo: { pt: 'Programador', en: 'Programmer' } },
    { nome: 'Stephen Bennett', cargo: { pt: 'Compositor', en: 'Composer' } },
    { nome: 'Jamie McMenamy', cargo: { pt: 'Compositor', en: 'Composer' } },
    { nome: 'Ziggurat Interactive', cargo: { pt: 'Publicação do Sanitarium Enhanced', en: 'Publisher of Sanitarium Enhanced' } },
    { nome: 'QUByte Interactive', cargo: { pt: 'Desenvolvimento do Sanitarium Enhanced', en: 'Developer of Sanitarium Enhanced' } }
  ],
  ocultas: ['modos', 'mapas', 'bestiario', 'personagens', 'equipamentos', 'armaduras', 'trofeus', 'perdiveis', 'dlcs', 'trilha', 'detalhes', 'curiosidades', 'vozes'],   // abas escondidas do menu
  secoesExtra: [],               // abas opcionais ligadas neste jogo
  descoberto: { roteiro: 0 },
  notas: {},
  refs: {}
}
