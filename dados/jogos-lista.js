'use strict'

// ══════════════════════════════════════════════════════════════════════════
// dados/jogos-lista.js — a LISTA DE JOGOS (cards da home, da aba Guias e da busca)
// ══════════════════════════════════════════════════════════════════════════
// O QUE É: um bloco { ... } por jogo, com os números da ficha rápida. O CONTEÚDO do guia (texto, troféus, imagens) fica em dados/guias/<id>.js.
// QUANDO MEXER: ao publicar um jogo novo, ou para mudar o resumo, as tags, a dificuldade ou as horas de um jogo.
//
// CAMPOS (copie um bloco existente e troque os valores):
//   id ............... nome curto, minúsculo, sem espaço ou acento (ex.: 'gta-vi'). DEVE ser igual ao do arquivo dados/guias/<id>.js,
//                      ao nome da página <id>.html e ao final do href. Depois de publicado, evite mudar (os links dos visitantes quebram).
//   jogo ............. nome que aparece no card e no título da página.
//   subtitulo ........ linha pequena abaixo do nome (gênero · lugar). Pode ser texto simples ou { pt, en }.
//   plataformas ...... lista, ex.: ['PS5'].
//   href ............. sempre '#jogo/<id>'.
//   hue .............. cor do jogo, número de 0 a 360 (0 vermelho, 120 verde, 240 azul...).
//   platina .......... true se o jogo tem platina.
//   trofeus .......... número total de troféus do jogo (só o número; a lista fica em dados/guias/<id>.js).
//   dif .............. dificuldade de 1 a 10 (a escala está em dados/sobre.js, ESCALA).
//   horasMin/horasMax  tempo estimado até a platina, em horas.
//   playthroughs ..... quantas jogatinas a platina exige.
//   perdiveis ........ quantos troféus perdíveis o jogo tem (só o número).
//   colecionaveis .... quantidade de colecionáveis, ou null se não se aplica.
//   raridade ......... % de jogadores que platinaram, ou null se ainda não souber.
//   progresso ........ % do guia pronto (veja a observação no próprio campo do Abiotic Factor). Abaixo de 100 mostra "Em progresso".
//   tags ............. etiquetas curtas do card: { pt: [...], en: [...] }.
//   resumo ........... 1–2 frases sobre a platina: { pt: '...', en: '...' }.
//   img (opcional) ... capa vertical, ex.: 'imagens/gta-vi.jpg' (coloque o arquivo na pasta imagens/). Sem img, vale a capa colorida (hue).
//   wallpaper (opcional) ... fundo da página deste guia (só enquanto você está dentro dele), ex.: 'Images/CAPA/WALLPAPERGTAVI.webp'. Sem arquivo, vale o fundo normal do site.
//
// REGRAS DE SINTAXE: um bloco termina com } e o próximo é separado por vírgula. Aspas simples dentro de texto: escreva \' (barra + aspas).
// ══════════════════════════════════════════════════════════════════════════

// Um objeto por guia publicado. hue = cor da capa (0–360).
// img (opcional): capa vertical do jogo na faixa "Últimos guias", ex.: img: 'imagens/jogo.jpg'. Sem img, aparece a capa colorida.
const GUIAS = [
  {
    id: 'abiotic-factor', jogo: 'Abiotic Factor', subtitulo: 'Survival crafting · Gate Cascade',
    plataformas: ['PS5', 'Xbox Series X|S', 'PC'], href: '#jogo/abiotic-factor', hue: 150,
    img: 'Images/CAPA/ICAPAABIOTICFACTOR.webp', wallpaper: 'Images/CAPA/WALLPAPERABIOTICFACTOR.webp',
    platina: true, trofeus: 54, dif: 5, horasMin: 60, horasMax: 100, playthroughs: 1,
    perdiveis: 7, colecionaveis: null, raridade: 7.44,
    progresso: 15,   // % do guia, escrito à mão. SÓ vale para jogo sem o bloco 'descoberto' (em JOGOS); com ele, a porcentagem é a média das abas. Abaixo de 100 mostra "Em progresso"; apague a linha (ou use 100) quando o guia estiver completo.
    tags: {
      pt: ['Survival crafting', 'Co-op 1–6', 'Perdíveis', 'Grind leve', 'RNG na pesca'],
      en: ['Survival crafting', 'Co-op 1–6', 'Missables', 'Light grind', 'Fishing RNG']
    },
    resumo: {
      pt: 'Platina de volume e paciência, não de habilidade: 54 troféus em uma jogatina, com sete perdíveis para vigiar — Net Launcher, uniformes e a quest da Kylie à frente.',
      en: 'A platinum of volume and patience, not skill: 54 trophies in a single playthrough, with seven missables to watch — the Net Launcher, uniforms and Kylie\'s quest ahead.'
    }
  },
  // Dificuldade 4/10, ~200 h, 55 troféus (1 platina, 2 ouros, 6 pratas, 46 bronzes), todos offline e 1 perdível: guia de troféus do PowerPyx.
  // horasMin/horasMax somam as três fases do roteiro dele (60–80 h + ~100 h + ~10 h) até o "cerca de 200 h". Raridade ainda não preenchida.
  {
    id: 'gta-vi',
    jogo: 'Grand Theft Auto VI',
    subtitulo: { pt: 'Mundo aberto · Leonida', en: 'Open world · Leonida' },
    plataformas: ['PS5', 'Xbox Series X|S'],
    href: '#jogo/gta-vi',
    hue: 330,
    img: 'Images/CAPA/ICAPAGTAVI.webp',               // capa vertical (home, lista de guias, faixa "Últimos guias")
    wallpaper: 'Images/CAPA/WALLPAPERGTAVI.webp',     // fundo da página do guia
    platina: true,
    trofeus: 55,
    dif: 4,
    horasMin: 170,
    horasMax: 200,
    playthroughs: 1,
    perdiveis: 1,
    colecionaveis: null,
    raridade: null,
    tags: { pt: ['Mundo aberto', 'Todos offline', 'Platina longa', '1 perdível'], en: ['Open world', 'All offline', 'Long platinum', '1 missable'] },
    resumo: { pt: 'Platina de dificuldade baixa e muito tempo: 55 troféus, todos offline, em uma única jogatina, com cerca de 200 horas até o 100% e um troféu possivelmente perdível, a meditação do Capítulo 1.', en: 'A low-difficulty platinum that takes a lot of time: 55 trophies, all offline, in a single playthrough, with about 200 hours to 100% and one possibly missable trophy, the Chapter 1 meditation.' }
  },
  // Vampire Survivors: 284 troféus (com platina) no PS5, 41 na lista base (Exophase, nov/2026).
  // PROVISÓRIO (conferir quando chegarem as páginas): dif, horasMin/horasMax, playthroughs, perdiveis e raridade ainda não têm fonte confirmada.
  {
    id: 'vampire-survivors',
    jogo: 'Vampire Survivors',
    subtitulo: { pt: 'Roguelite · Sobrevivência', en: 'Roguelite · Survival' },
    plataformas: ['PS5', 'Xbox Series X|S', 'Switch', 'PC', 'Android', 'iOS', 'Meta Quest'],
    href: '#jogo/vampire-survivors',
    hue: 280,
    platina: true,
    trofeus: 284,
    dif: 6,
    horasMin: 80,
    horasMax: 200,
    playthroughs: { pt: 'Fases repetitivas', en: 'Repetitive stages' },   // texto no lugar do número de jogatinas
    perdiveis: 0,
    colecionaveis: null,
    raridade: null,
    progresso: 5,
    tags: { pt: ['Roguelite', 'Lista enorme', 'Em preparo'], en: ['Roguelite', 'Huge list', 'In progress'] },
    resumo: { pt: 'Platina de lista enorme: 284 troféus no PS5/PS4, 41 deles na lista base. Guia em preparo, com troféus e roteiro a caminho.', en: 'A platinum with a huge list: 284 trophies on PS5/PS4, 41 of them in the base list. Guide in progress, with trophies and roadmap on the way.' }
  },
  // Until Dawn (remake de 2024): 29 troféus (1 platina, 6 ouros, 9 pratas, 13 bronzes), todos offline. Dificuldade 2/10 e 15 a 30 h.
  // PROVISÓRIO: horasMax (20) e raridade ainda não têm fonte confirmada. playthroughs = 3 (o roteiro usa três jogatinas; o mínimo teórico é 2).
  // perdiveis = 26: quase todos os troféus são perdíveis, só 3 não (a seleção de capítulo ajuda a recuperar).
  {
    id: 'until-dawn',
    jogo: 'Until Dawn',
    subtitulo: { pt: 'Terror interativo · Blackwood Mountain', en: 'Interactive horror · Blackwood Mountain' },
    plataformas: ['PS5', 'PC'],
    href: '#jogo/until-dawn',
    hue: 205,
    platina: true,
    trofeus: 29,
    dif: 2,
    horasMin: 15,
    horasMax: 30,
    playthroughs: 3,
    perdiveis: 26,
    colecionaveis: 36,
    raridade: null,
    progresso: 25,
    tags: { pt: ['Terror interativo', 'Todos offline', '3 jogatinas', 'Quase tudo perdível'], en: ['Interactive horror', 'All offline', '3 playthroughs', 'Almost all missable'] },
    resumo: { pt: 'Platina fácil, mas de ordem rígida: 29 troféus, todos offline, em três jogatinas (todos vivos, só dois vivos e todos mortos). Quase tudo é perdível, e a seleção de capítulo ajuda a recuperar.', en: 'An easy platinum with a strict order: 29 trophies, all offline, across three playthroughs (everyone alive, only two alive and everyone dead). Nearly everything is missable, and chapter select helps you recover.' }
  },
  // BALL x PIT: 75 troféus no PS5 (64 do jogo base com a platina + 11 da DLC Risen Ballbylon). Raridade da platina ~11,3% (fonte consultada).
  // PROVISÓRIO: dif (5), horasMin/horasMax (40/80) e playthroughs são estimativas minhas, sem fonte confirmada. perdiveis = 0 (nenhum perdível conhecido).
  {
    id: 'ball-x-pit',
    jogo: 'BALL x PIT',
    subtitulo: { pt: 'Quebra-blocos roguelite · Ballbylon', en: 'Brick-breaker roguelite · Ballbylon' },
    plataformas: ['PS5', 'Xbox Series X|S', 'Switch', 'Switch 2', 'PC', 'Android', 'iOS'],
    href: '#jogo/ball-x-pit',
    hue: 28,
    platina: true,
    trofeus: 75,
    dif: 5,
    horasMin: 40,
    horasMax: 80,
    playthroughs: { pt: 'Partidas repetidas', en: 'Repeated runs' },
    perdiveis: 0,
    colecionaveis: 0,
    raridade: 11.3,
    progresso: 25,
    tags: { pt: ['Roguelite', 'Repetição', 'Sem perdíveis', 'DLC com troféus'], en: ['Roguelite', 'Repetition', 'No missables', 'DLC trophies'] },
    resumo: { pt: 'Platina de repetição: 75 troféus (64 no jogo base e 11 na DLC), sem perdíveis. O trabalho é concluir as 8 zonas, completar com os 16 personagens e construir a vila toda.', en: 'A repetition platinum: 75 trophies (64 in the base game and 11 in the DLC), no missables. The work is clearing the 8 zones, finishing with all 16 characters and building the whole village.' }
  },
  // SILENT HILL 2 (remake de 2024): 44 troféus (1 platina, 3 ouros, 12 pratas, 28 bronzes). Dados montados a partir de guias públicos, a conferir.
  // PROVISÓRIO: dif (3), horasMin/horasMax (20/30), raridade (sem dado, null) e progresso são estimativas minhas. perdiveis = 18 (6 perdíveis de fato + 12 que pedem atenção).
  {
    id: 'silent-hill-2',
    jogo: 'Silent Hill 2',
    subtitulo: { pt: 'Remake de terror psicológico · 2024', en: 'Psychological horror remake · 2024' },
    plataformas: ['PS5', 'PC'],
    href: '#jogo/silent-hill-2',
    hue: 160,
    img: 'Images/CAPA/ICAPASILENTHILL2REMAKE.webp',
    wallpaper: 'Images/CAPA/WALLPAPERSILENTHILL2REMAKE.webp',
    platina: true,
    trofeus: 44,
    dif: 3,
    horasMin: 20,
    horasMax: 30,
    playthroughs: 2,
    perdiveis: 18,
    colecionaveis: 120,
    raridade: null,
    progresso: 35,
    tags: { pt: ['Terror', 'Perdíveis', 'Múltiplos finais', 'Novo Jogo+'], en: ['Horror', 'Missables', 'Multiple endings', 'New Game+'] },
    resumo: { pt: 'Platina de dificuldade baixa, mas com muita coisa perdível: 44 troféus, 120 coletáveis na mesma partida e cinco finais, três deles só no Novo Jogo+.', en: 'A low-difficulty platinum with a lot of missables: 44 trophies, 120 collectibles in the same run and five endings, three of them only in New Game+.' }
  },
  // BULLY (Rockstar, 2006; PS4 = jogo original do PS2 relançado, vale no PS5): guia em BASE, só o sistema.
  // PROVISÓRIO: trofeus (0 = lista ainda não preenchida), dif (4), horasMin/horasMax (20/30), playthroughs e progresso são estimativas minhas, a conferir no PS5.
  {
    id: 'bully',
    jogo: 'Bully',
    subtitulo: { pt: 'Aventura de mundo aberto · Bullworth Academy', en: 'Open-world adventure · Bullworth Academy' },
    plataformas: ['PS4', 'PS5', 'Xbox Series X|S', 'PC'],
    href: '#jogo/bully',
    hue: 95,
    img: 'Images/CAPA/ICAPABULLY.webp',               // capa 300x300 (home, lista de guias, faixa "Últimos guias")
    wallpaper: 'Images/CAPA/WALLPAPERBULLY.webp',     // banner/fundo da página do guia
    platina: true,
    trofeus: 0,
    dif: 4,
    horasMin: 20,
    horasMax: 30,
    playthroughs: 1,
    perdiveis: 0,
    colecionaveis: 0,
    raridade: null,
    progresso: 5,
    tags: { pt: ['Mundo aberto', 'Colecionáveis', 'Uma jogatina', 'Guia em base'], en: ['Open world', 'Collectibles', 'One playthrough', 'Guide in progress'] },
    resumo: { pt: 'Platina de mundo aberto da Rockstar: história, tarefas livres e colecionáveis em uma só jogatina. Guia em base, com o sistema pronto e o conteúdo chegando.', en: 'A Rockstar open-world platinum: story, free tasks and collectibles in a single playthrough. Guide in progress, with the system ready and content on the way.' }
  },
  // DISCO ELYSIUM (ZA/UM, 2019; The Final Cut, 2021): guia em BASE, só o sistema.
  // PROVISÓRIO: trofeus (0 = lista ainda não preenchida), dif (3), horasMin/horasMax (25/40), playthroughs e progresso são estimativas minhas, a conferir no PS5.
  {
    id: 'disco-elysium',
    jogo: 'Disco Elysium',
    subtitulo: { pt: 'RPG de detetive · The Final Cut', en: 'Detective RPG · The Final Cut' },
    plataformas: ['PS4', 'PS5', 'Xbox Series X|S', 'Switch', 'PC'],
    href: '#jogo/disco-elysium',
    hue: 55,
    platina: true,
    trofeus: 0,
    dif: 3,
    horasMin: 25,
    horasMax: 40,
    playthroughs: 1,
    perdiveis: 0,
    colecionaveis: 0,
    raridade: null,
    progresso: 5,
    tags: { pt: ['RPG', 'Narrativo', 'Escolhas', 'Guia em base'], en: ['RPG', 'Narrative', 'Choices', 'Guide in progress'] },
    resumo: { pt: 'RPG de detetive todo em diálogo e perícias: platina de escolhas e testes. Guia em base, com o sistema pronto e o conteúdo chegando.', en: 'A detective RPG built on dialogue and skills: a platinum of choices and checks. Guide in progress, with the system ready and content on the way.' }
  },
  // ALFRED HITCHCOCK – VERTIGO (Pendulo Studios / Microids; PC 2021, consoles 2022): 32 troféus (1 platina, 6 ouros, 9 pratas, 16 bronzes), todos offline.
  // Fontes: guia do PSNProfiles (dif 2/10, 1 jogatina, ~10 h), PlatPursuit/MetaGame.guide (lista e taxas). raridade = taxa PSN da platina (PS5, PlatPursuit, 02/12/2026).
  // PROVISÓRIO: horasMax 15 vem do tempo de um jogador no PlatPursuit (14,98 h), não de um guia. perdiveis = 4 CONFIRMADOS (Hand, Figurines, Brotherhood, Romance);
  // a lista completa do guia do PSNProfiles não abriu (bloqueio do site), então pode haver mais. colecionaveis null: o número de figurinhas do Figurines não foi confirmado.
  {
    id: 'alfred-hitchcock-vertigo',
    jogo: 'Alfred Hitchcock – Vertigo',
    subtitulo: { pt: 'Aventura narrativa · Pendulo Studios', en: 'Narrative adventure · Pendulo Studios' },
    plataformas: ['PS4', 'PS5', 'Xbox One', 'PC'],
    href: '#jogo/alfred-hitchcock-vertigo',
    hue: 350,
    img: 'Images/CAPA/ICAPAALFREDHITCHCOCK.webp',
    wallpaper: 'Images/CAPA/WALLPAPERALFREDHITCHCOCK.webp',
    platina: true,
    trofeus: 32,
    dif: 2,
    horasMin: 10,
    horasMax: 15,
    playthroughs: 1,
    perdiveis: 4,
    colecionaveis: null,
    raridade: 16.6,
    progresso: 44,
    tags: { pt: ['Aventura narrativa', 'Platina fácil', 'Uma jogatina', '4 perdíveis'], en: ['Narrative adventure', 'Easy platinum', 'One playthrough', '4 missables'] },
    resumo: { pt: 'Platina curta e simples: 32 troféus em uma jogatina de cerca de 10 horas, metade vinda direto da história. Quatro perdíveis confirmados pedem atenção (Hand, Figurines, Brotherhood e Romance), e a Romance é a única que o chapter select não recupera.', en: 'A short, simple platinum: 32 trophies in a playthrough of about 10 hours, half of them straight from the story. Four confirmed missables need attention (Hand, Figurines, Brotherhood and Romance), and Romance is the only one chapter select cannot recover.' }
  },
  // SUBNAUTICA (Unknown Worlds, 2018; PS4 2018, PS5 2021): 18 troféus (1 platina, 9 ouros, 7 pratas, 1 bronze), 1 jogatina.
  // PROVISÓRIO: dif 4 e horasMin/horasMax (35/43) vêm das notas da comunidade no PlatPursuit (4/10; ~35 h para platinar; estimativa de 42,6 h), não de um guia.
  // raridade = null: a taxa da PSN da platina varia muito entre versões (de ~5% a ~25%) e não achei uma fonte única.
  // perdiveis = 0: nenhuma fonte consultada marca troféu como perdível permanente; os 3 pontos de atenção estão na aba Perdíveis.
  // A checagem de perdíveis no Exophase e no PlayStationTrophies não foi feita (bloqueio de acesso automático).
  {
    id: 'subnautica',
    jogo: 'Subnautica',
    subtitulo: { pt: 'Sobrevivência submarina · Planeta 4546B', en: 'Underwater survival · Planet 4546B' },
    plataformas: ['PS4', 'PS5', 'Xbox One', 'Switch', 'PC'],
    href: '#jogo/subnautica',
    hue: 185,
    platina: true,
    trofeus: 18,
    dif: 4,
    horasMin: 35,
    horasMax: 43,
    playthroughs: 1,
    perdiveis: 0,
    colecionaveis: null,
    raridade: null,
    progresso: 40,
    tags: { pt: ['Sobrevivência', 'Mundo aberto', 'Uma jogatina', 'Ponto sem volta'], en: ['Survival', 'Open world', 'One playthrough', 'Point of no return'] },
    resumo: { pt: 'Platina de exploração e paciência: 18 troféus em uma jogatina, quase todos por marcos da história. O cuidado é um só: lançar o foguete encerra o jogo, então deixe tudo pronto antes.', en: 'A platinum of exploration and patience: 18 trophies in a single playthrough, almost all from story milestones. The caution is a single one: launching the rocket ends the game, so have everything ready first.' }
  },
  // THIS WAR OF MINE: THE LITTLE ONES (11 bit studios; PS4, jan/2016): guia em BASE, só o sistema.
  // Confirmado: 29 troféus (1 platina, 5 ouros, 12 pratas, 11 bronzes), todos offline, 28 ocultos (PSTHC, PlatPursuit). dif 4 e 15–20 h: PlatPrices (tempo crowdsourced).
  // PROVISÓRIO: playthroughs e perdiveis (0 = ainda não levantado) sem fonte confirmada; raridade não preenchida; progresso estimado.
  {
    id: 'this-war-of-mine-the-little-ones',
    jogo: 'This War of Mine: The Little Ones',
    subtitulo: { pt: 'Sobrevivência · Cidade sitiada', en: 'Survival · Besieged city' },
    plataformas: ['PS4'],
    href: '#jogo/this-war-of-mine-the-little-ones',
    hue: 25,
    platina: true,
    trofeus: 29,
    dif: 4,
    horasMin: 15,
    horasMax: 20,
    playthroughs: 1,
    perdiveis: 0,
    colecionaveis: null,
    raridade: null,
    progresso: 5,
    tags: { pt: ['Sobrevivência', 'Todos offline', 'Troféus ocultos', 'Guia em base'], en: ['Survival', 'All offline', 'Hidden trophies', 'Guide in progress'] },
    resumo: { pt: 'Platina de sobrevivência e paciência: 29 troféus, todos offline e quase todos ocultos. Guia em base, com o sistema pronto e o conteúdo chegando.', en: 'A platinum of survival and patience: 29 trophies, all offline and almost all hidden. Guide in progress, with the system ready and content on the way.' }
  },
  // SHADOW OF THE COLOSSUS (remake da Bluepoint Games; PS4, 6/fev/2018): guia em BASE, só o sistema.
  // Confirmado: 38 troféus (1 platina, 5 ouros, 7 pratas, 25 bronzes), todos offline; 2 perdíveis (Dormin's Rage, Seeking Salvation); 5–6 jogatinas + Ataque ao Tempo nas duas dificuldades (PowerPyx).
  // PROVISÓRIO: dif 6 (PowerPyx dá 5–6) e 20–30 h (PowerPyx); playthroughs 5 (piso do intervalo 5–6); raridade não preenchida; progresso estimado.
  {
    id: 'shadow-of-the-colossus',
    jogo: 'Shadow of the Colossus',
    subtitulo: { pt: 'Aventura · Remake de 2018', en: 'Adventure · 2018 remake' },
    plataformas: ['PS4', 'PS5'],
    href: '#jogo/shadow-of-the-colossus',
    hue: 45,
    img: 'Images/CAPA/ICAPASHADOWOFTHECOLOSSUS.webp',
    wallpaper: 'Images/CAPA/WALLPAPERSHADOWOFTHECOLOSSUS.webp',
    platina: true,
    trofeus: 38,
    dif: 6,
    horasMin: 20,
    horasMax: 30,
    playthroughs: 5,
    perdiveis: 2,
    colecionaveis: null,
    raridade: null,
    progresso: 5,
    tags: { pt: ['Aventura', 'Todos offline', 'Várias jogatinas', 'Guia em base'], en: ['Adventure', 'All offline', 'Multiple playthroughs', 'Guide in progress'] },
    resumo: { pt: 'Platina de chefes e repetição: 38 troféus, todos offline, com várias jogatinas e o Ataque ao Tempo nas duas dificuldades. Guia em base, com o sistema pronto e o conteúdo chegando.', en: 'A platinum of bosses and repetition: 38 trophies, all offline, with several playthroughs and Time Attack on both difficulties. Guide in progress, with the system ready and content on the way.' }
  },
  // VAMPYR (DONTNOD Entertainment; PS4, jun/2018): guia em BASE, só o sistema.
  // Confirmado: 29 troféus (1 platina, 5 ouros, 17 pratas, 6 bronzes), todos offline (PowerPyx, PlatPrices). Mínimo de 2 jogatinas (Gamepressure). 15 perdíveis (PowerPyx).
  // PROVISÓRIO: dif 4 (PlatPrices; PowerPyx dá 5) e 25–35 h (PlatPrices); raridade não preenchida; progresso estimado.
  {
    id: 'vampyr',
    jogo: 'Vampyr',
    subtitulo: { pt: 'RPG de ação · Londres, 1918', en: 'Action RPG · London, 1918' },
    plataformas: ['PS4', 'PS5', 'Xbox One', 'Switch', 'PC'],
    href: '#jogo/vampyr',
    hue: 350,
    img: 'Images/CAPA/ICAPAVAMPYR.webp',
    wallpaper: 'Images/CAPA/WALLPAPERVAMPYR.webp',
    platina: true,
    trofeus: 29,
    dif: 4,
    horasMin: 25,
    horasMax: 35,
    playthroughs: 2,
    perdiveis: 15,
    colecionaveis: null,
    raridade: null,
    progresso: 5,
    tags: { pt: ['RPG de ação', 'Todos offline', 'Duas jogatinas', 'Guia em base'], en: ['Action RPG', 'All offline', 'Two playthroughs', 'Guide in progress'] },
    resumo: { pt: 'Platina de escolhas e vampiros: 29 troféus, todos offline, com duas jogatinas e vários perdíveis. Guia em base, com o sistema pronto e o conteúdo chegando.', en: 'A platinum of choices and vampires: 29 trophies, all offline, with two playthroughs and several missables. Guide in progress, with the system ready and content on the way.' }
  },
  // RED DEAD REDEMPTION 2 (Rockstar, 2018; PS4, jogável no PS5): guia em BASE, só o sistema.
  // Confirmado: 52 troféus, com platina. Os 52 só entram na aba Troféus quando você preencher.
  // PROVISÓRIO: dif (5), horasMin/horasMax (60/90), playthroughs (1), perdiveis (0 = ainda não levantado) e progresso são estimativas minhas, a conferir no PS5.
  {
    id: 'red-dead-redemption-2',
    jogo: 'Red Dead Redemption 2',
    subtitulo: { pt: 'Mundo aberto · Velho Oeste, 1899', en: 'Open world · Wild West, 1899' },
    plataformas: ['PS4', 'PS5', 'Xbox One', 'PC'],
    href: '#jogo/red-dead-redemption-2',
    hue: 8,
    platina: true,
    trofeus: 52,
    dif: 5,
    horasMin: 60,
    horasMax: 90,
    playthroughs: 1,
    perdiveis: 0,
    colecionaveis: null,
    raridade: null,
    progresso: 5,
    tags: { pt: ['Mundo aberto', 'Velho Oeste', 'Uma jogatina', 'Guia em base'], en: ['Open world', 'Wild West', 'One playthrough', 'Guide in progress'] },
    resumo: { pt: 'Platina de mundo aberto da Rockstar: 52 troféus entre história, atividades livres e colecionáveis. Guia em base, com o sistema pronto e o conteúdo chegando.', en: 'A Rockstar open-world platinum: 52 trophies across story, free activities and collectibles. Guide in progress, with the system ready and the content coming.' }
  },
  // DARK SOULS II (FromSoftware, 2014; versão Scholar of the First Sin, PS4/2015, jogável no PS5): guia em BASE, só o sistema.
  // Total de 38 troféus (1 platina, 2 ouros, 23 pratas, 12 bronzes) tirado de UMA lista só: conferir no PS5. 3 jogatinas (New Game, NG+ e NG++, "cerca de 2,5").
  // PROVISÓRIO: dif (6), horasMin/horasMax (60/80), perdiveis (0 = ainda não levantado; sabe-se que matar certos NPCs bloqueia troféus) e progresso são estimativas minhas.
  {
    id: 'dark-souls-ii',
    jogo: 'Dark Souls II',
    subtitulo: { pt: 'RPG de ação · Drangleic', en: 'Action RPG · Drangleic' },
    plataformas: ['PS4', 'PS5', 'Xbox One', 'PC'],
    href: '#jogo/dark-souls-ii',
    hue: 42,
    img: 'Images/CAPA/ICAPADARKSOULS2.webp',
    wallpaper: 'Images/CAPA/WALLPAPERDARKSOULS2.webp',
    platina: true,
    trofeus: 38,
    dif: 6,
    horasMin: 60,
    horasMax: 80,
    playthroughs: 3,
    perdiveis: 0,
    colecionaveis: null,
    raridade: null,
    progresso: 5,
    tags: { pt: ['Souls', 'Três jogatinas', 'NPCs a vigiar', 'Guia em base'], en: ['Souls', 'Three playthroughs', 'NPCs to watch', 'Guide in progress'] },
    resumo: { pt: 'Platina da FromSoftware que pede três jogatinas e atenção aos NPCs, para não bloquear magias e itens. Guia em base, com o sistema pronto e o conteúdo chegando.', en: 'A FromSoftware platinum that asks for three playthroughs and care with NPCs, so you do not lock spells and items. Guide in progress, with the system ready and the content coming.' }
  },
  // VIRGINIA (Variable State, 2016; PS4, vale no PS5): guia em BASE. Troféus: 18 (1 platina, 9 ouros, 6 pratas, 2 bronzes).
  // PROVISÓRIO: dif (1), horasMin/horasMax (3/4), playthroughs (1), perdiveis (0 = ainda não levantado), raridade (null) e progresso são estimativas minhas, a conferir por quem platinou.
  {
    id: 'virginia',
    jogo: 'Virginia',
    subtitulo: { pt: 'Mistério investigativo · FBI, 1992', en: 'Investigative mystery · FBI, 1992' },
    plataformas: ['PS4', 'PS5', 'Xbox One', 'PC'],
    href: '#jogo/virginia',
    hue: 12,
    img: 'Images/CAPA/ICAPAVIRGINIA.webp',
    wallpaper: 'Images/CAPA/WALLPAPERVIRGINIA.webp',
    platina: true,
    trofeus: 18,
    dif: 1,
    horasMin: 3,
    horasMax: 4,
    playthroughs: 1,
    perdiveis: 0,
    colecionaveis: null,
    raridade: null,
    progresso: 5,
    tags: { pt: ['Mistério', 'Narrativo', 'Platina curta', 'Guia em base'], en: ['Mystery', 'Narrative', 'Short platinum', 'Guide in progress'] },
    resumo: { pt: 'Platina curta de um jogo investigativo em primeira pessoa: 18 troféus, todos offline. Guia em base, com o sistema pronto e o conteúdo chegando.', en: 'A short platinum from a first-person investigative game: 18 trophies, all offline. Guide in progress, with the system ready and the content coming.' }
  },
  // SANITARIUM (DreamForge Intertainment, 1998; PC/Windows): guia em BASE. Sem troféus na versão original, então platina: false e trofeus: 0.
  // PROVISÓRIO: dif (3) é estimativa minha (adventure de puzzles lógicos), a conferir por quem jogou; horasMin/horasMax (8/10) vêm do "Time to beat" da GOG; perdiveis (0) = ainda não levantado; raridade e colecionaveis não se aplicam.
  {
    id: 'sanitarium',
    jogo: 'Sanitarium',
    subtitulo: { pt: 'Horror psicológico · Point-and-click', en: 'Psychological horror · Point-and-click' },
    plataformas: ['PC'],
    href: '#jogo/sanitarium',
    hue: 95,
    img: 'Images/CAPA/ICAPASANITARIUM.webp',
    wallpaper: 'Images/CAPA/WALLPAPERSANITARIUM.webp',
    platina: false,
    trofeus: 0,
    dif: 3,
    horasMin: 8,
    horasMax: 10,
    playthroughs: 1,
    perdiveis: 0,
    colecionaveis: null,
    raridade: null,
    progresso: 5,
    tags: { pt: ['Horror psicológico', 'Point-and-click', 'Clássico de 1998', 'Guia em base'], en: ['Psychological horror', 'Point-and-click', '1998 classic', 'Guide in progress'] },
    resumo: { pt: 'Clássico de 1998 de horror psicológico e puzzles: você vive Max, que acorda sem memória em um sanatório. Guia em base, com o sistema pronto e o conteúdo chegando.', en: 'A 1998 psychological horror and puzzle classic: you play Max, who wakes up with no memory in an asylum. Guide in progress, with the system ready and the content coming.' }
  },
  // GADGET: PAST AS FUTURE (Synergy Inc., 1993; edição ampliada de 1997; PC, Mac, PS1 e iOS): guia em BASE. Sem troféus, então platina: false e trofeus: 0.
  // PROVISÓRIO: dif (2) e horasMin/horasMax (3/5) são estimativas minhas, SEM fonte, a conferir por quem jogou; perdiveis (0) = ainda não levantado; raridade e colecionaveis não se aplicam.
  {
    id: 'gadget-past-as-future',
    jogo: 'Gadget: Past as Future',
    subtitulo: { pt: 'Aventura · Filme interativo', en: 'Adventure · Interactive movie' },
    plataformas: ['PC', 'Mac', 'PS1', 'iOS'],
    href: '#jogo/gadget-past-as-future',
    hue: 35,
    img: 'Images/CAPA/ICAPAGADGETPASTASFUTURE.webp',
    wallpaper: 'Images/CAPA/WALLPAPERGADGETPASTASFUTURE.webp',
    platina: false,
    trofeus: 0,
    dif: 2,
    horasMin: 3,
    horasMax: 5,
    playthroughs: 1,
    perdiveis: 0,
    colecionaveis: null,
    raridade: null,
    progresso: 5,
    tags: { pt: ['Aventura', 'Filme interativo', 'Clássico de 1993', 'Guia em base'], en: ['Adventure', 'Interactive movie', '1993 classic', 'Guide in progress'] },
    resumo: { pt: 'Aventura de gráficos pré-renderizados e história linear, de Haruhiko Shono: um agente procura um cientista sumido numa nação de tecnologia retrô. Guia em base, com o sistema pronto e o conteúdo chegando.', en: 'A pre-rendered, linear adventure by Haruhiko Shono: an agent looks for a missing scientist in a nation of retro technology. Guide in progress, with the system ready and the content coming.' }
  }
  // TODO: adicionar novos guias aqui conforme forem concluídos (sempre com pt e en)
]
