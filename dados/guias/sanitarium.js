'use strict'

// ═══════════════════════════════════════
// GUIA DESTE ARQUIVO — Sanitarium (DreamForge Intertainment, 1998), criado no mesmo molde do guia de Virginia.
// BASE ENXUTA: só o essencial já conferido (visão geral, ficha técnica e desenvolvedores). Seção com [] mostra "em preparo" no site.
// Jogo de PC (Windows) sem troféus na versão original: por isso as abas Troféus e Perdíveis ficam escondidas (ocultas) e o card não tem platina.
// Abas escondidas (ocultas) porque ainda não têm conteúdo: modos, mapas, bestiario, equipamentos, armaduras, trofeus, perdiveis, dlcs, trilha, detalhes, curiosidades, vozes.
// Para ligar uma, escreva o conteúdo dela e tire o nome da lista ocultas no fim do arquivo.
// ═══════════════════════════════════════
JOGOS['sanitarium'] = {
  atualizado: '2026-12-10',
  img: 'Images/CAPA/IICAPASANITARIUM.webp',   // capa do guia: aparece no topo do menu lateral ao entrar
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
  jogabilidade: [
    { h: { pt: 'Como o jogo funciona', en: 'How the game works' } },
    { p: { pt: '<strong>Sanitarium</strong> é uma aventura point-and-click em perspectiva isométrica, com navegação 2D sem blocos (<em>tiles</em>), segundo a Wikipédia. A história é dividida em capítulos, cada um num mundo diferente e com atmosfera própria.', en: '<strong>Sanitarium</strong> is a point-and-click adventure in isometric perspective, with non-tiled 2D navigation, according to Wikipedia. The story is split into chapters, each in a different world with its own atmosphere.' } },
    { h: { pt: 'Itens', en: 'Items' } },
    { ul: [
      { pt: 'Os itens <strong>não passam de um capítulo para o outro</strong>: tudo o que você encontra precisa ser usado no próprio capítulo (blog do Alex Bevi).', en: 'Items <strong>do not carry over between chapters</strong>: everything you find has to be used in the same chapter (Alex Bevi\'s blog).' },
      { pt: 'Todos os itens, menos um "arenque vermelho" literal, são necessários para terminar o jogo (blog do Alex Bevi).', en: 'Every item, apart from one literal "red herring", is needed to finish the game (Alex Bevi\'s blog).' }
    ] },
    { h: { pt: 'As formas do Max', en: 'Max\'s forms' } },
    { p: { pt: 'Em alguns capítulos o Max assume outra forma: a irmã <strong>Sarah</strong>, o herói de quadrinhos de quatro braços <strong>Grimwall</strong> ou o deus asteca <strong>Olmec</strong>. Quem começa o capítulo numa forma fica com ela até o fim dele (blog do Alex Bevi). No capítulo final dá para alternar entre as três (passo a passo do Evrain, no GameFAQs).', en: 'In some chapters Max takes another form: his sister <strong>Sarah</strong>, the four-armed comic-book hero <strong>Grimwall</strong> or the Aztec god <strong>Olmec</strong>. Whoever starts a chapter in one form stays in it until the end of that chapter (Alex Bevi\'s blog). In the final stretch you can switch between the three (Evrain\'s walkthrough on GameFAQs).' } },
    { h: { pt: 'Morte e ação', en: 'Death and action' } },
    { p: { pt: 'O jogo tem poucas sequências de ação, e morrer não gera <em>game over</em>: a partida continua sem penalidade (Wikipédia e MobyGames).', en: 'The game has a few action sequences, and dying does not cause a game over: play continues with no penalty (Wikipedia and MobyGames).' } }
  ],
  roteiro: [   // aba "Guia": etapas em rascunho (status 'base'), nomes conforme o passo a passo do Evrain no GameFAQs
    { id: 'etapa-1', setor: { pt: 'Etapa 1', en: 'Step 1' }, status: 'base', img: '',
      t: { pt: 'As Celas da Torre', en: 'The Tower Cells' },
      d: { pt: 'O Max acorda enfaixado no asilo e precisa religar a torre de controle.', en: 'Max wakes up bandaged in the asylum and has to get the control tower working.' },
      legCapa: { pt: '', en: '' },
      corpo: [
        { h: { pt: 'O que acontece', en: 'What happens' } },
        { p: { pt: 'Primeiro capítulo: o Max está no asilo, sem memória. Os arquivos da torre de controle levam a uma chave asteca, que ativa a Estátua do Anjo e leva ao primeiro mundo.', en: 'First chapter: Max is in the asylum with no memory. The files in the control tower lead to an Aztec key, which activates the Angel Statue and takes him to the first world.' } },
        { h: { pt: 'Sobre esta divisão', en: 'About this split' } },
        { p: { pt: 'As fontes dividem o jogo de formas diferentes (nove, dez ou doze capítulos). Aqui as etapas e seus nomes seguem o passo a passo do Evrain no GameFAQs, traduzidos para o português, e podem não bater com a numeração do jogo. As etapas são um resumo de base: os quebra-cabeças ainda não estão detalhados.', en: 'Sources split the game in different ways (nine, ten or twelve chapters). Here the steps and their names follow Evrain\'s walkthrough on GameFAQs, translated into Portuguese, and may not match the game\'s own numbering. The steps are a base summary: the puzzles are not detailed yet.' } }
      ] },
    { id: 'etapa-2', setor: { pt: 'Etapa 2', en: 'Step 2' }, status: 'base', img: '',
      t: { pt: 'Os Inocentes Abandonados', en: 'The Innocent Abandoned' },
      d: { pt: 'Cidade fantasma só com crianças deformadas e o primeiro chefe.', en: 'A ghost town with only deformed children, and the first boss.' },
      legCapa: { pt: '', en: '' },
      corpo: [
        { h: { pt: 'O que acontece', en: 'What happens' } },
        { p: { pt: 'O Max chega a uma cidade sem adultos, habitada por crianças deformadas, e acaba enfrentando a "Mãe", uma entidade alienígena. O capítulo tem uma brincadeira de esconde-esconde com cinco crianças e termina num portal de volta ao asilo.', en: 'Max arrives in a town with no adults, inhabited by deformed children, and ends up facing "Mother", an alien entity. The chapter has a hide-and-seek game with five kids and ends with a portal back to the asylum.' } },
        { h: { pt: 'Pontos de atenção', en: 'Points of attention' } },
        { ul: [
          { pt: 'Chefe: Espantalho Possuído, no campo de abóboras', en: 'Boss: Possessed Scarecrow, in the pumpkin patch' },
          { pt: 'Mãe é derrotada com eletricidade (gerador, cruz metálica e cabo)', en: 'Mother is beaten with electricity (generator, metal cross and cable)' }
        ] }
      ] },
    { id: 'etapa-3', setor: { pt: 'Etapa 3', en: 'Step 3' }, status: 'base', img: '',
      t: { pt: 'O Pátio e a Capela', en: 'The Courtyard and Chapel' },
      d: { pt: 'De volta ao asilo, a fonte da gárgula e o Padre Bob.', en: 'Back in the asylum: the gargoyle fountain and Father Bob.' },
      legCapa: { pt: '', en: '' },
      corpo: [
        { h: { pt: 'O que acontece', en: 'What happens' } },
        { p: { pt: 'O Max volta ao pátio do asilo. O objetivo é reativar a fonte da gárgula, o que passa por recuperar uma cruz de ouro para o Padre Bob e montar o sistema de água.', en: 'Max returns to the asylum courtyard. The goal is to reactivate the gargoyle fountain, which means getting a gold cross back to Father Bob and setting up the water system.' } }
      ] },
    { id: 'etapa-4', setor: { pt: 'Etapa 4', en: 'Step 4' }, status: 'base', img: '',
      t: { pt: 'O Circo dos Tolos', en: 'The Circus of Fools' },
      d: { pt: 'O capítulo começa numa lembrança e o Max passa a jogar como a Sarah.', en: 'The chapter opens on a memory and Max starts playing as Sarah.' },
      legCapa: { pt: '', en: '' },
      corpo: [
        { h: { pt: 'O que acontece', en: 'What happens' } },
        { p: { pt: 'Abre com um fragmento da memória do Max, com a irmã Sarah, e a seguir ele assume a forma dela num circo montado numa ilha. Os bilhetes ganhos no jogo do Squid Squasher pagam as atrações, e o dono do circo é o Antonio Baldini.', en: 'It opens with a fragment of Max\'s memory of his sister Sarah, then he takes her form in a circus set on an island. Tickets won at the Squid Squasher game pay for the attractions, and the circus owner is Antonio Baldini.' } },
        { h: { pt: 'Pontos de atenção', en: 'Points of attention' } },
        { ul: [
          { pt: 'Itens que preparam a luta seguinte: Bastão do Comedor de Fogo e Pedaço de Espelho', en: 'Items that prepare the next fight: Flame Eater\'s Baton and Piece of Mirror' }
        ] }
      ] },
    { id: 'etapa-5', setor: { pt: 'Etapa 5', en: 'Step 5' }, status: 'base', img: '',
      t: { pt: 'A Caverna', en: 'The Cave' },
      d: { pt: 'Intervalo de ação, ainda como a Sarah, com o chefe Iggy.', en: 'An action interlude, still as Sarah, with the boss Iggy.' },
      legCapa: { pt: '', en: '' },
      corpo: [
        { h: { pt: 'O que acontece', en: 'What happens' } },
        { p: { pt: 'Capítulo curto de ação: o Pedaço de Espelho acende o fogo e o Bastão vira a arma. A caverna termina na luta contra o Homem-Lula Iggy.', en: 'A short action chapter: the Piece of Mirror lights a fire and the Baton becomes the weapon. The cave ends in the fight against the Squid Man Iggy.' } },
        { h: { pt: 'Pontos de atenção', en: 'Points of attention' } },
        { ul: [
          { pt: 'Chefe: Homem-Lula Iggy (ponto fraco no peito)', en: 'Boss: Squid Man Iggy (weak point on the chest)' }
        ] }
      ] },
    { id: 'etapa-6', setor: { pt: 'Etapa 6', en: 'Step 6' }, status: 'base', img: '',
      t: { pt: 'A Mansão', en: 'The Mansion' },
      d: { pt: 'A casa da família do Max, com fantasmas e a volta à forma original.', en: 'Max\'s family home, with ghosts and the return to his original form.' },
      legCapa: { pt: '', en: '' },
      corpo: [
        { h: { pt: 'O que acontece', en: 'What happens' } },
        { p: { pt: 'A mansão é uma memória da casa do próprio Max. O relógio do primeiro andar, uma fita de vídeo e o boneco de palhaço da Sarah, guardado no sótão, levam ao fim do capítulo.', en: 'The mansion is a memory of Max\'s own house. The clock on the first floor, a videotape and Sarah\'s clown doll, kept in the attic, lead to the end of the chapter.' } }
      ] },
    { id: 'etapa-7', setor: { pt: 'Etapa 7', en: 'Step 7' }, status: 'base', img: '',
      t: { pt: 'O Laboratório', en: 'The Laboratory' },
      d: { pt: 'No asilo de novo, a sala do Dr. Morgan e o laboratório.', en: 'Back in the asylum, Dr. Morgan\'s office and the laboratory.' },
      legCapa: { pt: '', en: '' },
      corpo: [
        { h: { pt: 'O que acontece', en: 'What happens' } },
        { p: { pt: 'O Max volta ao asilo e chega ao escritório do Dr. Morgan e ao laboratório. O capítulo traz um quebra-cabeça de travas ligado a uma pedra e outro de palavras com anagramas, e termina com o Max sendo drogado.', en: 'Max goes back to the asylum and reaches Dr. Morgan\'s office and the laboratory. The chapter has a lock puzzle tied to a boulder and a word puzzle with anagrams, and ends with Max being drugged.' } }
      ] },
    { id: 'etapa-8', setor: { pt: 'Etapa 8', en: 'Step 8' }, status: 'base', img: '',
      t: { pt: 'A Colmeia', en: 'The Hive' },
      d: { pt: 'O Max vira o Grimwall numa colmeia de insetos biomecânicos.', en: 'Max becomes Grimwall in a hive of biomechanical insects.' },
      legCapa: { pt: '', en: '' },
      corpo: [
        { h: { pt: 'O que acontece', en: 'What happens' } },
        { p: { pt: 'O Max assume a forma do Grimwall, o herói de quatro braços dos quadrinhos, numa colmeia dominada por insetos ciborgues. Entre os personagens estão o Garvin, o robô Chik-Tok e o Gromna.', en: 'Max takes the form of Grimwall, the four-armed comic-book hero, in a hive overrun by cyborg insects. Characters include Garvin, the robot Chik-Tok and Gromna.' } }
      ] },
    { id: 'etapa-9', setor: { pt: 'Etapa 9', en: 'Step 9' }, status: 'base', img: '',
      t: { pt: 'O Necrotério e o Cemitério', en: 'The Morgue and Cemetery' },
      d: { pt: 'Acordar numa gaveta do necrotério e chegar ao Templo Asteca.', en: 'Waking up in a morgue drawer and reaching the Aztec Temple.' },
      legCapa: { pt: '', en: '' },
      corpo: [
        { h: { pt: 'O que acontece', en: 'What happens' } },
        { p: { pt: 'O Max acorda dentro de uma gaveta do necrotério e precisa sair, atravessar o cemitério e chegar ao Templo Asteca. O capítulo termina com um código de cinco símbolos no calendário asteca, que o transforma num guerreiro e o leva ao passado.', en: 'Max wakes up inside a morgue drawer and has to get out, cross the cemetery and reach the Aztec Temple. The chapter ends with a five-symbol code on the Aztec calendar, which turns him into a warrior and sends him back in time.' } }
      ] },
    { id: 'etapa-10', setor: { pt: 'Etapa 10', en: 'Step 10' }, status: 'base', img: '',
      t: { pt: 'A Aldeia Perdida', en: 'The Lost Village' },
      d: { pt: 'Como o Olmec, o Max enfrenta Quetzalcoatl numa aldeia asteca.', en: 'As Olmec, Max faces Quetzalcoatl in an Aztec village.' },
      legCapa: { pt: '', en: '' },
      corpo: [
        { h: { pt: 'O que acontece', en: 'What happens' } },
        { p: { pt: 'O Max joga como o Olmec, guerreiro de pedra chamado pelos aldeões para enfrentar o deus Quetzalcoatl. Três totens (Vento, Água e Jaguar) abrem o caminho para o labirinto.', en: 'Max plays as Olmec, a stone warrior summoned by the villagers to face the god Quetzalcoatl. Three totems (Wind, Water and Jaguar) open the way to the maze.' } },
        { h: { pt: 'Pontos de atenção', en: 'Points of attention' } },
        { ul: [
          { pt: 'Totens a reunir: Vento, Água e Jaguar', en: 'Totems to collect: Wind, Water and Jaguar' }
        ] }
      ] },
    { id: 'etapa-11', setor: { pt: 'Etapa 11', en: 'Step 11' }, status: 'base', img: '',
      t: { pt: 'O Labirinto', en: 'The Maze' },
      d: { pt: 'Passarelas instáveis e a Máscara da Morte.', en: 'Crumbling walkways and the Death Mask.' },
      legCapa: { pt: '', en: '' },
      corpo: [
        { h: { pt: 'O que acontece', en: 'What happens' } },
        { p: { pt: 'Labirinto de passarelas que desabam e raios roxos que mandam o jogador de volta ao início. O objetivo é arrancar a Máscara da Morte de Quetzalcoatl.', en: 'A maze of crumbling walkways and purple bolts that send the player back to the start. The goal is to rip the Death Mask off Quetzalcoatl.' } }
      ] },
    { id: 'etapa-12', setor: { pt: 'Etapa 12', en: 'Step 12' }, status: 'base', img: '',
      t: { pt: 'O Desafio', en: 'The Gauntlet' },
      d: { pt: 'O Max alterna entre Sarah, Grimwall e Olmec para reunir as peças da Estátua do Anjo.', en: 'Max switches between Sarah, Grimwall and Olmec to collect the Angel Statue pieces.' },
      legCapa: { pt: '', en: '' },
      corpo: [
        { h: { pt: 'O que acontece', en: 'What happens' } },
        { p: { pt: 'Último grande capítulo: o Max percebe que os mundos são ilusões causadas pelas drogas do Morgan. Aqui dá para alternar entre as três formas usando os itens do inventário, para recolher as peças da Estátua do Anjo pelos mundos anteriores.', en: 'The last big chapter: Max realizes the worlds are illusions caused by Morgan\'s drugs. Here you can switch between the three forms using inventory items, to collect the Angel Statue pieces across the earlier worlds.' } },
        { h: { pt: 'Pontos de atenção', en: 'Points of attention' } },
        { ul: [
          { pt: 'Itens de troca: boneco da Sarah, estátua do Olmec e revista do Grimwall', en: 'Switch items: Sarah\'s doll, Olmec\'s statue and Grimwall\'s comic book' }
        ] }
      ] },
    { id: 'etapa-13', setor: { pt: 'Etapa 13', en: 'Step 13' }, status: 'base', img: '',
      t: { pt: 'O Último Jogo do Morgan', en: 'Morgan\'s Last Game' },
      d: { pt: 'A luta final, num tabuleiro que muda e com o tempo contado pelo veneno.', en: 'The final fight, on a shifting board with the clock running on the poison.' },
      legCapa: { pt: '', en: '' },
      corpo: [
        { h: { pt: 'O que acontece', en: 'What happens' } },
        { p: { pt: 'O Morgan tira as formas do Max e bloqueia o caminho de volta à realidade. A luta é num tabuleiro que se transforma, com tempo limitado pelo veneno; é preciso alcançar e quebrar três orbes.', en: 'Morgan takes Max\'s forms away and blocks the way back to reality. The fight is on a shifting board, with time limited by the poison; you have to reach and break three orbs.' } }
      ] }
  ],
  mapas: [],
  bestiario: [],
  personagens: [   // vozes em inglês conforme o Metacritic; resumos só com o que as fontes citadas mostram
    { id: 'max-laughton', nome: 'Max Laughton', funcao: { pt: 'Protagonista', en: 'Protagonist' }, img: '', voz: 'Frank Schurter', spoiler: true,
      resumo: { pt: 'Pesquisador que acorda sem memória e com o rosto enfaixado num sanatório, onde os outros internos o chamam só de "Max".', en: 'A researcher who wakes up with no memory and his face bandaged in an asylum, where the other inmates call him just "Max".' },
      tags: [ { pt: 'Jogável', en: 'Playable' }, { pt: 'Amnésia', en: 'Amnesia' }, { pt: 'Pesquisador', en: 'Researcher' } ],
      descricao: { pt: 'Depois de um acidente de carro, o Max está em coma, e os mundos que ele atravessa surgem do delírio dele. Ao longo do jogo ele recupera a memória da irmã Sarah, que morreu na infância, e do motivo de ter sido internado: uma pesquisa para curar uma doença, sabotada por Jacob Morgan (Fandom).', en: 'After a car crash, Max is in a coma, and the worlds he crosses come from his delirium. Over the game he recovers the memory of his sister Sarah, who died in childhood, and of why he was institutionalized: research into a cure for a disease, sabotaged by Jacob Morgan (Fandom).' } },
    { id: 'sarah-laughton', nome: 'Sarah Laughton', funcao: { pt: 'Irmã do Max', en: 'Max\'s sister' }, img: '', voz: 'Amanda Crocker', spoiler: true,
      resumo: { pt: 'Irmã mais nova do Max, que morreu de doença na infância; o Max assume a forma dela no Circo dos Tolos e na Caverna.', en: 'Max\'s younger sister, who died of a disease in childhood; Max takes her form in the Circus of Fools and the Cave.' },
      tags: [ { pt: 'Jogável em etapas', en: 'Playable in some steps' }, { pt: 'Memória', en: 'Memory' } ],
      descricao: { pt: 'A morte da Sarah marca o Max e o leva a dedicar a vida a procurar uma cura (Wikipédia e Fandom). Ela aparece em lembranças e é uma das três formas que o Max usa na etapa final.', en: 'Sarah\'s death marks Max and leads him to dedicate his life to finding a cure (Wikipedia and Fandom). She appears in memories and is one of the three forms Max uses in the final stretch.' } },
    { id: 'jennifer-laughton', nome: 'Jennifer Laughton', funcao: { pt: 'Esposa do Max', en: 'Max\'s wife' }, img: '', voz: 'Melinda Ratner', spoiler: true,
      resumo: { pt: 'Esposa do Max, que aparece nas lembranças e numa versão paralela no circo.', en: 'Max\'s wife, who appears in memories and as an alternate version in the circus.' },
      tags: [ { pt: 'Esposa', en: 'Wife' }, { pt: 'Lembranças', en: 'Memories' } ],
      descricao: { pt: 'No Circo dos Tolos ela aparece como artista que come fogo e ensina o Max a usar o fogo como arma (passo a passo do Evrain, no GameFAQs). O TV Tropes registra que duas etapas trazem uma versão paralela da esposa, viúva.', en: 'In the Circus of Fools she appears as a fire-eating performer and teaches Max to use fire as a weapon (Evrain\'s walkthrough on GameFAQs). TV Tropes notes that two chapters feature an alternate version of the wife, a widow.' } },
    { id: 'dr-jacob-morgan', nome: 'Dr. Jacob Morgan', funcao: { pt: 'Antagonista', en: 'Antagonist' }, img: '', voz: 'David J. Fielding', spoiler: true,
      resumo: { pt: 'Diretor do asilo e rival do Max, aparece desde as primeiras etapas.', en: 'Director of the asylum and Max\'s rival, he shows up from the first steps.' },
      tags: [ { pt: 'Antagonista', en: 'Antagonist' }, { pt: 'Médico', en: 'Doctor' } ],
      descricao: { pt: 'Segundo o Fandom, o Morgan não queria que o Max concluísse a cura e sabotou o carro dele, o que causou o acidente. Na etapa final, é ele quem trava a volta do Max à realidade.', en: 'According to Fandom, Morgan did not want Max to finish the cure and sabotaged his car, which caused the crash. In the final step, he is the one blocking Max\'s return to reality.' } },
    { id: 'grimwall', nome: 'Grimwall', funcao: { pt: 'Forma do Max', en: 'Max\'s form' }, img: '', voz: 'Frank Schurter',
      resumo: { pt: 'Herói ciclope de quatro braços dos quadrinhos favoritos do Max.', en: 'The four-armed Cyclopsian hero of Max\'s favorite comic book.' },
      tags: [ { pt: 'Jogável', en: 'Playable' }, { pt: 'Força', en: 'Strength' } ],
      descricao: { pt: 'O Max joga como o Grimwall na Colmeia (Wikipédia e passo a passo do Evrain, no GameFAQs). Na etapa final, ele representa a força entre as três formas.', en: 'Max plays as Grimwall in the Hive (Wikipedia and Evrain\'s walkthrough on GameFAQs). In the final step, he represents strength among the three forms.' } },
    { id: 'olmec', nome: 'Olmec', funcao: { pt: 'Forma do Max', en: 'Max\'s form' }, img: '',
      resumo: { pt: 'Guerreiro de pedra, de aparência divina, que o Max controla na Aldeia Perdida.', en: 'A god-like stone warrior that Max controls in the Lost Village.' },
      tags: [ { pt: 'Jogável', en: 'Playable' }, { pt: 'Resistência', en: 'Resilience' } ],
      descricao: { pt: 'Os aldeões astecas o invocam para enfrentar Quetzalcoatl (passo a passo do Evrain, no GameFAQs). Na etapa final, ele representa a resistência entre as três formas.', en: 'The Aztec villagers summon him to face Quetzalcoatl (Evrain\'s walkthrough on GameFAQs). In the final step, he represents resilience among the three forms.' } },
    { id: 'antonio-baldini', nome: 'Antonio Baldini', funcao: { pt: 'Dono do circo', en: 'Circus owner' }, img: '', voz: 'David J. Fielding',
      resumo: { pt: 'Dono do Circo dos Tolos; é ele que dá à Sarah o primeiro bilhete.', en: 'Owner of the Circus of Fools; he is the one who gives Sarah the first ticket.' },
      tags: [ { pt: 'Circo', en: 'Circus' } ],
      descricao: { pt: 'Dono do circo onde o Max joga como a Sarah. É ele quem entrega o primeiro bilhete do Squid Squasher (passo a passo do Evrain, no GameFAQs).', en: 'Owner of the circus where Max plays as Sarah. He is the one who hands over the first Squid Squasher ticket (Evrain\'s walkthrough on GameFAQs).' } }
  ],
  equipamentos: [],
  armaduras: [],
  trofeus: [],
  perdiveis: [],
  novidades: [
    { id: 'guia-criado', badge: 'novo', data: '2026-12-10', img: '',
      t: { pt: 'Guia criado', en: 'Guide created' }, d: { pt: 'Base do guia de Sanitarium no ar: Visão geral, Desenvolvedores e a estrutura do guia.', en: 'Sanitarium guide base is live: Overview, Developers and the guide structure.' }, legCapa: { pt: '', en: '' },
      corpo: [ { h: { pt: 'O que já existe', en: 'What already exists' } }, { p: { pt: 'O sistema das abas está pronto. Jogabilidade e roteiro entram nas próximas atualizações.', en: 'The tab system is ready. Gameplay and the walkthrough come in the next updates.' } } ] }
  ],
  trilha: [   // lista parcial (20 de 32 faixas), na ordem do Gamefond; sem audio/youtube o play fica desativado
    { t: 'Sanitarium', por: 'Stephen Bennett' },
    { t: 'Menu Screen', por: 'Stephen Bennett' },
    { t: 'Asylum & Tower Cells', por: 'Stephen Bennett' },
    { t: 'The Innocent Abandoned', por: 'Stephen Bennett' },
    { t: 'St.Michael\'s Church', por: 'Stephen Bennett' },
    { t: 'Jeddah\'s Pumpkin Patch', por: 'Stephen Bennett' },
    { t: 'Mother', por: 'Stephen Bennett' },
    { t: 'Donner Party Waltz', por: 'Stephen Bennett' },
    { t: 'Rockabilly Swing Thing', por: 'Stephen Bennett' },
    { t: 'Bella Donna in A-Flat', por: 'Stephen Bennett' },
    { t: 'The Ballad of Captain Dick', por: 'Stephen Bennett' },
    { t: 'Chapel', por: 'Stephen Bennett' },
    { t: 'Courtyard', por: 'Stephen Bennett' },
    { t: 'Circus of Fools', por: 'Stephen Bennett' },
    { t: 'The Big Tent', por: 'Stephen Bennett' },
    { t: 'Freak Beach', por: 'Stephen Bennett' },
    { t: 'House of Horrors', por: 'Stephen Bennett' },
    { t: 'The Cave', por: 'Stephen Bennett' },
    { t: 'The Mansion', por: 'Stephen Bennett' },
    { t: 'Laboratory', por: 'Stephen Bennett' }
  ],
  detalhes: [],
  curiosidades: [
    { t: { pt: 'Max e Grimwall têm o mesmo dublador', en: 'Max and Grimwall share the same voice actor' }, d: { pt: 'Frank Schurter dá voz a Max e também ao herói de quadrinhos Grimwall, além de Oliver Tweed, Pret-zool e Tepictoc. No último capítulo, Grimwall chega a falar com Max.', en: 'Frank Schurter voices Max and also the comic-book hero Grimwall, plus Oliver Tweed, Pret-zool and Tepictoc. In the final chapter, Grimwall briefly talks to Max.' } },
    { t: { pt: 'O escritor também é dublador', en: 'The writer is also a voice actor' }, d: { pt: 'Chris Pasetto, um dos roteiristas do jogo, dá voz a Norman Kresh e a Matt Olsen. Ele também escreveu um relato de bastidores, o "Postmortem: DreamForge\'s Sanitarium", publicado em 1998.', en: 'Chris Pasetto, one of the game\'s writers, voices Norman Kresh and Matt Olsen. He also wrote a behind-the-scenes account, "Postmortem: DreamForge\'s Sanitarium", published in 1998.' } },
    { t: { pt: 'Um elenco que faz muitos papéis', en: 'A cast that plays many roles' }, d: { pt: 'Vários atores se revezam em muitos personagens. Stephen Bennett, por exemplo, faz Dennis O\'Toole, Simple Simon, Garvin, Chik-Tok e Xilonen, e também assina a música.', en: 'Several actors take turns across many characters. Stephen Bennett, for example, plays Dennis O\'Toole, Simple Simon, Garvin, Chik-Tok and Xilonen, and also composed the music.' } },
    { t: { pt: 'A voz do Olmec lembra outra conhecida', en: 'Olmec\'s voice recalls a famous one' }, d: { pt: 'Segundo a Tropedia, David Fielding, conhecido por Mighty Morphin Power Rangers, faz muitos personagens do jogo, e a voz do Olmec é a mais parecida com o seu Zordon.', en: 'According to Tropedia, David Fielding, known for Mighty Morphin Power Rangers, plays many characters in the game, and Olmec\'s voice is the closest to his Zordon.' } },
    { t: { pt: 'Não existe game over', en: 'There is no game over' }, d: { pt: 'Ao fim de cada capítulo há um desafio final: chegar ao fim de um caminho desviando de obstáculos. Se Max morre, ele volta ao começo do caminho sem perder o progresso, então o jogo não tem tela de game over.', en: 'At the end of each chapter there is a final challenge: reach the end of a path while dodging obstacles. If Max dies, he goes back to the start of the path without losing progress, so the game has no game over screen.' } },
    { t: { pt: 'Empatado com Grim Fandango', en: 'Tied with Grim Fandango' }, d: { pt: 'Em 1999, a Computer Gaming World deu ao jogo o prêmio de Melhor Aventura, empatado com Grim Fandango. A revista disse que ele trouxe a história mais assustadora, envolvente e bem contada do ano.', en: 'In 1999, Computer Gaming World gave the game its Best Adventure award, tied with Grim Fandango. The magazine said it brought the creepiest, most compelling and best-told story of the year.' } },
    { t: { pt: 'Cerca de 300 mil cópias', en: 'Around 300,000 copies' }, d: { pt: 'Segundo Mike Nicholson, da DreamForge, o jogo vendeu cerca de 300 mil unidades. Na Alemanha, a distribuidora DTP Entertainment falou em vendas entre 10 mil e 50 mil.', en: 'According to DreamForge\'s Mike Nicholson, the game sold roughly 300,000 units. In Germany, distributor DTP Entertainment reported sales between 10,000 and 50,000.' } },
    { t: { pt: 'Filme homônimo', en: 'A film of the same name' }, d: { pt: 'Existe um filme de 2001 também chamado Sanitarium. O personagem principal dele também se chama Max.', en: 'A 2001 film is also called Sanitarium. Its main character is also named Max.' } },
    { t: { pt: 'Sucessores espirituais', en: 'Spiritual successors' }, d: { pt: 'Em 2013, um programador da equipe original lançou no Kickstarter o Shades of Sanity, tratado como sucessor espiritual, mas a campanha não atingiu a meta. Em 2015, Stasis, de um estúdio independente sul-africano, foi comparado ao Sanitarium.', en: 'In 2013, a programmer from the original team launched Shades of Sanity on Kickstarter as a spiritual successor, but the campaign failed to reach its goal. In 2015, Stasis, from a South African indie studio, was compared to Sanitarium.' } },
    { t: { pt: 'Jogável em mais plataformas', en: 'Playable on more platforms' }, d: { pt: 'Em 2015 o jogo ganhou portes para iOS e Android pela Dotemu, e em 1º de agosto de 2022 o ScummVM passou a rodá-lo com os arquivos originais do Windows. Em agosto de 2026 foi anunciada uma nova versão para Switch, PS4, PS5 e Xbox Series.', en: 'In 2015 the game got iOS and Android ports from Dotemu, and on August 1, 2022 ScummVM began running it from the original Windows files. In August 2026 a new version was announced for Switch, PS4, PS5 and Xbox Series.' } }
  ],
  historia: [
    { destaque: { pt: '<strong>Spoilers:</strong> esta página fala da história e das transformações de Max.', en: '<strong>Spoilers:</strong> this page talks about the story and Max\'s transformations.' } },
    { img: '', razao: '21 / 9', alt: { pt: 'O asilo de Sanitarium e os mundos além dele', en: 'The Sanitarium asylum and the worlds beyond it' }, leg: { pt: 'Do asilo decadente a mundos que não deveriam existir.', en: 'From the decaying asylum to worlds that should not exist.' } },
    { p: { pt: 'Max acorda de um coma num asilo em ruínas, sem lembrar quem é. Ao explorar os corredores, ele é transportado para lugares estranhos, e cada um mostra um pedaço da sua memória. Esta página é um passeio por esses mundos, na ordem em que o jogo os apresenta.', en: 'Max wakes from a coma in a derelict asylum with no idea who he is. As he explores the corridors, he is carried off to strange places, and each one shows a piece of his memory. This page is a tour of those worlds, in the order the game presents them.' } },
    { h: { pt: 'O asilo, a base', en: 'The asylum, the base' } },
    { p: { pt: 'O <strong>asilo</strong> é o ponto de partida e o lugar para onde Max volta entre os mundos. Ali ficam as celas da torre, o pátio, a capela, o laboratório e o necrotério. O jogo se divide em fases, cada uma com um clima próprio, e a navegação é em 2D, com visão isométrica.', en: 'The <strong>asylum</strong> is the starting point and the place Max returns to between worlds. Here are the tower cells, the courtyard, the chapel, the laboratory and the morgue. The game is divided into levels, each with its own mood, and navigation is 2D with an isometric view.' } },
    { h: { pt: 'The Innocent Abandoned', en: 'The Innocent Abandoned' } },
    { p: { pt: 'Uma cidade decadente habitada só por crianças deformadas, vigiada por uma entidade alienígena que as crianças chamam de <strong>Mother</strong>. É a primeira fase fora do asilo, e traz as primeiras brincadeiras: o jogo da velha, o esconde-esconde e um cemitério.', en: 'A decayed town inhabited only by deformed children, overseen by an alien entity the children call <strong>Mother</strong>. It is the first level outside the asylum, and brings the first games: tic-tac-toe, hide-and-seek and a graveyard.' } },
    { h: { pt: 'Circus of Fools', en: 'Circus of Fools' } },
    { p: { pt: 'Um circo demente cercado por um oceano sem fim, aterrorizado por um ser com aparência de lula. Aqui Max assume o corpo da irmã <strong>Sarah</strong>, como uma menina de 8 anos. Há o jogo Squid Squasher, uma casa dos horrores (a Fun House) e um show de aberrações.', en: 'A demented circus surrounded by an endless ocean, terrorized by a squid-like being. Here Max takes on the body of his sister <strong>Sarah</strong>, as an 8-year-old girl. There is the Squid Squasher game, a fun house and a freak show.' } },
    { h: { pt: 'The Mansion', en: 'The Mansion' } },
    { p: { pt: 'Uma casa que lembra a infância de Max, com fantasmas e memórias. A fase mostra a família dele e o esconderijo de Sarah no sótão, e se resolve entregando a boneca de palhaço ao fantasma dele mesmo.', en: 'A house that recalls Max\'s childhood, with ghosts and memories. The level shows his family and Sarah\'s attic hideout, and is resolved by handing the clown doll to his own ghost.' } },
    { h: { pt: 'The Hive', en: 'The Hive' } },
    { p: { pt: 'Uma colmeia alienígena cheia de insetos ciborgues. Max se torna <strong>Grimwall</strong>, o herói de quadrinhos favorito dele, com quatro braços. É a fase em que aparecem Garvin, o robô Chik-Tok e o cientista Gromna.', en: 'An alien hive full of cyborg insects. Max becomes <strong>Grimwall</strong>, his favorite comic-book hero, with four arms. This is the level where Garvin, the robot Chik-Tok and the scientist Gromna appear.' } },
    { h: { pt: 'The Lost Village', en: 'The Lost Village' } },
    { p: { pt: 'Uma aldeia asteca devastada pelo retorno do deus <strong>Quetzalcoatl</strong>. Max se torna <strong>Olmec</strong>, um guerreiro de pedra invocado pelos aldeões. Os nomes dos guerreiros da aldeia, como Xilonen, Ometoch, Tepictoc e Centeotl, aparecem também na lista de personagens do jogo.', en: 'An Aztec village devastated by the return of the god <strong>Quetzalcoatl</strong>. Max becomes <strong>Olmec</strong>, a stone warrior summoned by the villagers. The names of the village warriors, such as Xilonen, Ometoch, Tepictoc and Centeotl, also show up in the game\'s cast list.' } },
    { h: { pt: 'The Gauntlet e Morgan\'s Last Game', en: 'The Gauntlet and Morgan\'s Last Game' } },
    { p: { pt: 'Nas duas últimas fases, tudo se mistura: Max passa a alternar entre as três personalidades, <strong>Sarah</strong> (inocência), <strong>Grimwall</strong> (força) e <strong>Olmec</strong> (resistência), escolhendo o item certo no inventário. A fase final é uma disputa contra o tempo.', en: 'In the last two levels everything blends together: Max switches between three personalities, <strong>Sarah</strong> (innocence), <strong>Grimwall</strong> (strength) and <strong>Olmec</strong> (endurance), by picking the right item in the inventory. The final level is a race against the clock.' } },
    { h: { pt: 'Para apreciar', en: 'To appreciate' } },
    { ul: [ { pt: '<strong>A música combina com o lugar:</strong> há faixas com nome de lugares, como "Circus of Fools", "The Big Tent", "Freak Beach", "House of Horrors", "The Cave" e "The Mansion".', en: '<strong>The music matches the place:</strong> there are tracks named after places, such as "Circus of Fools", "The Big Tent", "Freak Beach", "House of Horrors", "The Cave" and "The Mansion".' }, { pt: '<strong>O som é pontual:</strong> foi o primeiro jogo da DreamForge com som estéreo de fontes pontuais, e cada fase soa natural, como se o som viesse de dentro dela.', en: '<strong>The sound is positional:</strong> it was DreamForge\'s first game with stereo, point-sourced sound, and each level sounds natural, as if the sound came from inside it.' }, { pt: '<strong>Real ou imaginado:</strong> a fronteira entre o que acontece de verdade e o que Max imagina fica sempre borrada, e isso faz parte do clima de horror.', en: '<strong>Real or imagined:</strong> the line between what is real and what Max imagines is always blurred, and that is part of the horror.' } ] },
    { destaque: { pt: '<strong>Veja também:</strong> a aba Guia traz o passo a passo de cada fase, e Trilha sonora lista as faixas.', en: '<strong>See also:</strong> the Guide tab has the step-by-step of each level, and Soundtrack lists the tracks.' } },
    { p: { pt: '<strong>Fontes consultadas:</strong> Wikipedia, guia da Steam (Myrkol), Game Developer (Postmortem da DreamForge), Adventure Game Database e Gamefond. A ordem das fases segue o guia da Steam.', en: '<strong>Sources consulted:</strong> Wikipedia, Steam guide (Myrkol), Game Developer (DreamForge postmortem), Adventure Game Database and Gamefond. Level order follows the Steam guide.' } }
  ],   // Mundos (rotulada); slot História do grupo O jogo
  enigmas: [
        { id: 'queimar-a-mother', setor: 'Fase 2', img: '', t: { pt: 'Como derrotar a Mother', en: 'How to defeat Mother' }, d: { pt: 'Gerador, cabo e uma cruz de metal.', en: 'A generator, a cable and a metal cross.' }, legCapa: { pt: '', en: '' },
      corpo: [
        { destaque: { pt: '<strong>Spoilers:</strong> esta parte mostra a solução.', en: '<strong>Spoilers:</strong> this part shows the solution.' } },
        { p: { pt: 'A Mother é uma planta alienígena, então um fogo comum não adianta. A saída é eletrocutá-la com o gerador da cidade.', en: 'Mother is an alien plant, so ordinary fire will not work. The way out is to electrocute her with the town\'s generator.' } },
        { ul: [ { pt: 'Pegue a chave inglesa (<strong>wrench</strong>) que cai no celeiro depois da conversa com a Mother.', en: 'Take the <strong>wrench</strong> that drops in the barn after the talk with Mother.' }, { pt: 'Pegue o cabo de ligação (<strong>jumper cable</strong>) sob o capô do trator.', en: 'Take the <strong>jumper cable</strong> from under the tractor hood.' }, { pt: 'Com a chave inglesa na torneira da prefeitura, solte a mangueira de plástico, e com ela e a lata vazia tire gasolina do carro batido.', en: 'With the wrench on the Town Hall nozzle, free the plastic hose, and with it and the empty can draw gas from the wrecked car.' }, { pt: 'Prenda a cruz metálica no cometa, ligue o cabo ao gerador e à cruz, abasteça o gerador e puxe a alavanca.', en: 'Attach the metallic cross to the comet, connect the cable to the generator and the cross, refuel the generator and pull the lever.' } ] }
      ] },
        { id: 'cadeado-da-cerca', setor: 'Fase 2', img: '', t: { pt: 'O cadeado de 3 dígitos', en: 'The 3-digit padlock' }, d: { pt: 'O código está na placa da igreja.', en: 'The code is on the church sign.' }, legCapa: { pt: '', en: '' },
      corpo: [
        { destaque: { pt: '<strong>Spoilers:</strong> esta parte mostra a solução.', en: '<strong>Spoilers:</strong> this part shows the solution.' } },
        { p: { pt: 'O portão do campo de abóboras tem um cadeado com uma corrente. O padre o colocou, então a pista está ligada à igreja: a placa diz "Psalm 4, verse 51", e o código é <strong>451</strong>.', en: 'The gate to the pumpkin patch has a padlock on a chain. The priest put it there, so the clue is tied to the church: the sign reads "Psalm 4, verse 51", and the code is <strong>451</strong>.' } }
      ] },
        { id: 'sistema-de-agua', setor: 'Fase 3', img: '', t: { pt: 'O sistema de água', en: 'The water system' }, d: { pt: 'Levar a água até a fonte da gárgula.', en: 'Bring water to the gargoyle fountain.' }, legCapa: { pt: '', en: '' },
      corpo: [
        { destaque: { pt: '<strong>Spoilers:</strong> esta parte mostra a solução.', en: '<strong>Spoilers:</strong> this part shows the solution.' } },
        { p: { pt: 'É preciso ajustar os nós do sistema de água para que o fluido das quatro saídas superiores convirja para o cano central, ligado à entrada da piscina. Quando o medidor enche, puxe a corrente do lado direito.', en: 'You must set the water system\'s nodes so the fluid from the four top outlets converges into the central pipe, connected to the pool inlet. When the meter fills, pull the chain on the right side.' } }
      ] },
        { id: 'rochedo-e-travas', setor: 'Fase 7', img: '', t: { pt: 'As oito travas do rochedo', en: 'The boulder\'s eight locks' }, d: { pt: 'Uma máquina de alavanca e roda.', en: 'A lever-and-wheel machine.' }, legCapa: { pt: '', en: '' },
      corpo: [
        { destaque: { pt: '<strong>Spoilers:</strong> esta parte mostra a solução.', en: '<strong>Spoilers:</strong> this part shows the solution.' } },
        { p: { pt: 'Cada puxada solta as travas ligadas às esferas, mas só dá para soltar três por vez. Um guia dá esta sequência:', en: 'Each pull releases the locks touching the spheres, but only three can be released at a time. One guide gives this sequence:' } },
        { ul: [ { pt: 'Puxe a alavanca para a direita.', en: 'Pull the lever to the right.' }, { pt: 'Gire a roda para a direita quatro vezes.', en: 'Turn the wheel right four times.' }, { pt: 'Puxe a alavanca de novo.', en: 'Pull the lever again.' }, { pt: 'Gire a roda para a direita uma vez e puxe a alavanca.', en: 'Turn the wheel right once and pull the lever.' }, { pt: 'Repita o padrão até soltar o rochedo.', en: 'Repeat the pattern until the boulder is released.' } ] }
      ] },
        { id: 'frase-secreta', setor: 'Fase 7', img: '', t: { pt: 'A frase no laboratório', en: 'The sentence in the laboratory' }, d: { pt: 'Três quadros-negros e um anagrama.', en: 'Three chalkboards and an anagram.' }, legCapa: { pt: '', en: '' },
      corpo: [
        { destaque: { pt: '<strong>Spoilers:</strong> esta parte mostra a solução.', en: '<strong>Spoilers:</strong> this part shows the solution.' } },
        { p: { pt: 'O código de voz da porta eletrônica está nos três quadros-negros. Cada um tem palavras em maiúsculas que formam anagramas: <strong>SALVATION</strong>, <strong>THE YOUTH</strong> e <strong>KEY HIDES TO</strong>. A frase é <strong>"YOUTH HIDES THE KEY TO SALVATION"</strong>, dita ao travar a porta.', en: 'The voice code for the electronic door is in the three chalkboards. Each has capitalized words that form anagrams: <strong>SALVATION</strong>, <strong>THE YOUTH</strong> and <strong>KEY HIDES TO</strong>. The sentence is <strong>"YOUTH HIDES THE KEY TO SALVATION"</strong>, spoken to the lock.' } }
      ] },
        { id: 'melodia-da-colmeia', setor: 'Fase 8', img: '', t: { pt: 'A melodia da colmeia', en: 'The hive melody' }, d: { pt: 'Uma conquista que só vale na primeira tentativa.', en: 'An achievement that only counts on the first try.' }, legCapa: { pt: '', en: '' },
      corpo: [
        { destaque: { pt: '<strong>Spoilers:</strong> esta parte mostra a solução.', en: '<strong>Spoilers:</strong> this part shows the solution.' } },
        { p: { pt: 'Para abrir o elevador, é preciso reproduzir a canção das larvas. Contando a esfera de cima como 1 e seguindo no sentido anti-horário, a ordem é <strong>2-5-3-1-4</strong>. Para a melodia no fim da fase, a ordem de direções é esquerda, direita, direita, baixo, esquerda, cima, baixo, direita. Um guia da Steam avisa que tocar a boa melodia na primeira tentativa vale uma conquista, então salve antes. Um comentário no guia diz que a informação do quebra-cabeça de som pode estar errada, então confira jogando.', en: 'To unlock the elevator, you must reproduce the larvae\'s song. Counting the top sphere as 1 and going counter-clockwise, the order is <strong>2-5-3-1-4</strong>. For the melody at the end of the level, the order of directions is left, right, right, down, left, up, down, right. A Steam guide warns that playing the good melody on the first try earns an achievement, so save beforehand. A comment on the guide says the sound puzzle info may be wrong, so check in play.' } }
      ] },
        { id: 'calendario-asteca', setor: 'Fase 9', img: '', t: { pt: 'O calendário asteca', en: 'The Aztec calendar' }, d: { pt: 'Cinco símbolos formam o código.', en: 'Five symbols form the code.' }, legCapa: { pt: '', en: '' },
      corpo: [
        { destaque: { pt: '<strong>Spoilers:</strong> esta parte mostra a solução.', en: '<strong>Spoilers:</strong> this part shows the solution.' } },
        { p: { pt: 'Um guia a descreve como montanha, sol grande, sol pequeno, olho e pirâmide. Outro usa os nomes "Twin Mountains", "Sunrise", "Sun in the Valley", "Eye" e "Symbol of the Trinity". Cada símbolo tem duas metades que precisam combinar.', en: 'One guide describes it as mountain, big sun, small sun, eye and pyramid. Another uses the names "Twin Mountains", "Sunrise", "Sun in the Valley", "Eye" and "Symbol of the Trinity". Each symbol has two halves that must match.' } }
      ] },
        { id: 'guerreiros-da-aldeia', setor: 'Fase 10', img: '', t: { pt: 'A ordem dos guerreiros', en: 'The order of the warriors' }, d: { pt: 'Do mais jovem ao mais velho.', en: 'From youngest to oldest.' }, legCapa: { pt: '', en: '' },
      corpo: [
        { destaque: { pt: '<strong>Spoilers:</strong> esta parte mostra a solução.', en: '<strong>Spoilers:</strong> this part shows the solution.' } },
        { p: { pt: 'O pedreiro pede os nomes dos guerreiros, do mais novo ao mais velho: <strong>Xilonen, Ometoch, Tepictoc, Centeotl, Huitzilop, Mixcoatl</strong>. Com isso, a armadura de Olmec é reforçada para atravessar o lago de lava.', en: 'The mason asks for the warriors\' names, from youngest to oldest: <strong>Xilonen, Ometoch, Tepictoc, Centeotl, Huitzilop, Mixcoatl</strong>. With that, Olmec\'s armor is strengthened to cross the lava lake.' } }
      ] },
        { id: 'pescador-e-jaguar', setor: 'Fase 10', img: '', t: { pt: 'A porta do pescador e o totem do jaguar', en: 'The fisherman\'s door and the jaguar totem' }, d: { pt: 'Duas sequências de símbolos.', en: 'Two symbol sequences.' }, legCapa: { pt: '', en: '' },
      corpo: [
        { destaque: { pt: '<strong>Spoilers:</strong> esta parte mostra a solução.', en: '<strong>Spoilers:</strong> this part shows the solution.' } },
        { p: { pt: 'A porta do Templo da Água pede, na ordem: sol, lança, ondas, peixes, cesta e pescador, e ela fica aberta por poucos segundos. Já a trava do túmulo de Quetzalcoatl pede: touro, lua, infinito, máscara da morte, brilho, peixe e mira.', en: 'The Water Temple door asks, in order: sun, spear, waves, fishes, basket and fisherman, and it stays open for only a few seconds. The lock of Quetzalcoatl\'s tomb asks: taurus, moon, infinity, death mask, sparkle, fish and crosshair.' } }
      ] },
        { id: 'troca-de-formas', setor: 'Fase 12', img: '', t: { pt: 'Trocar de forma', en: 'Switching forms' }, d: { pt: 'Sarah, Grimwall e Olmec no mesmo lugar.', en: 'Sarah, Grimwall and Olmec in the same place.' }, legCapa: { pt: '', en: '' },
      corpo: [
        { destaque: { pt: '<strong>Spoilers:</strong> esta parte mostra a solução.', en: '<strong>Spoilers:</strong> this part shows the solution.' } },
        { p: { pt: 'Na penúltima fase, Max alterna entre três personalidades escolhendo no inventário a <strong>boneca da Sarah</strong>, a <strong>estátua do Olmec</strong> ou a <strong>revista do Grimwall</strong>. Os dentes do palhaço, por exemplo, pedem vermelho, amarelo, verde e azul, nessa ordem, e as placas do chão da estátua, a segunda, quinta, terceira, primeira e quarta.', en: 'In the next-to-last level, Max switches between three personalities by choosing <strong>Sarah\'s doll</strong>, <strong>Olmec\'s statue</strong> or the <strong>Grimwall comic book</strong> in the inventory. The clown\'s teeth, for instance, ask for red, yellow, green and blue in that order, and the floor panels of the statue, the second, fifth, third, first and fourth.' } }
      ] }
  ],   // Enigmas
  negocios: [
    { destaque: { pt: '<strong>Spoilers leves:</strong> cada item diz onde aparece e para que serve, sem dar a solução completa. As soluções estão em Enigmas.', en: '<strong>Light spoilers:</strong> each item says where it appears and what it is for, without giving the full solution. The solutions are in Puzzles.' } },
    { img: '', razao: '21 / 9', alt: { pt: 'O inventário do Sanitarium', en: 'The Sanitarium inventory' }, leg: { pt: 'Cada item guarda uma peça do que aconteceu com Max.', en: 'Each item holds a piece of what happened to Max.' } },
    { p: { pt: 'Em <strong>Sanitarium</strong> o inventário é o centro do jogo: quase tudo se resolve combinando um item com a pessoa ou o objeto certo. Esta lista reúne os itens principais, por fase.', en: 'In <strong>Sanitarium</strong> the inventory is the heart of the game: almost everything is solved by combining an item with the right person or object. This list gathers the main items, by level.' } },
    { h: { pt: 'Fase 1: The Tower Cells', en: 'Level 1: The Tower Cells' } },
    { ul: [ { pt: '<strong>Aztec Key:</strong> sai do cofre da sala de controle e é inserida na base da Estátua do Anjo para sair do asilo.', en: '<strong>Aztec Key:</strong> comes from the control room safe and goes into the Angel Statue\'s base to leave the asylum.' } ] },
    { h: { pt: 'Fase 2: The Innocent Abandoned', en: 'Level 2: The Innocent Abandoned' } },
    { ul: [ { pt: '<strong>Spring Pig:</strong> o brinquedo de mola da praça. Jogado na água perto da ponte quebrada, serve de apoio para chegar ao campo de abóboras.', en: '<strong>Spring Pig:</strong> the spring toy in the square. Thrown in the water by the broken bridge, it works as a step to reach the pumpkin patch.' }, { pt: '<strong>Crowbar:</strong> fica na cabana do cemitério e abre a porta lacrada da escola.', en: '<strong>Crowbar:</strong> found in the cemetery shack and opens the boarded-up schoolhouse door.' }, { pt: '<strong>Metallic Cross:</strong> vem do rio, com a linha de pesca. Atrai raios e entra no plano contra a Mother.', en: '<strong>Metallic Cross:</strong> comes from the river, with the fishing line. It attracts lightning and goes into the plan against Mother.' }, { pt: '<strong>Jumper cable e wrench:</strong> o cabo vem do trator e a chave inglesa fica no celeiro. Entram no plano de eletrocutar a Mother.', en: '<strong>Jumper cable and wrench:</strong> the cable comes from the tractor and the wrench is left in the barn. Both go into the plan to electrocute Mother.' } ] },
    { h: { pt: 'Fase 3: The Courtyard and Chapel', en: 'Level 3: The Courtyard and Chapel' } },
    { ul: [ { pt: '<strong>Belladonna in A Flat:</strong> disco no escritório do Dr. Morgan. Tocado no fonógrafo, faz um paciente dançar e revela a cruz de ouro.', en: '<strong>Belladonna in A Flat:</strong> a record in Dr. Morgan\'s office. Played on the phonograph, it makes a patient dance and reveals the gold cross.' } ] },
    { h: { pt: 'Fases 4 e 5: The Circus of Fools e The Cave', en: 'Levels 4 and 5: The Circus of Fools and The Cave' } },
    { ul: [ { pt: '<strong>Flame Eater\'s Baton:</strong> dado por Jennifer. É a arma da fase seguinte.', en: '<strong>Flame Eater\'s Baton:</strong> given by Jennifer. It is the weapon for the next level.' }, { pt: '<strong>Piece of Mirror:</strong> vem da casa dos horrores. Sob o sol, acende o fogo do bastão na fase da caverna.', en: '<strong>Piece of Mirror:</strong> comes from the fun house. Under the sun, it lights the baton\'s fire in the cave level.' } ] },
    { h: { pt: 'Fase 6: The Mansion', en: 'Level 6: The Mansion' } },
    { ul: [ { pt: '<strong>Clown Doll:</strong> está no baú do sótão, aberto com a chave dourada. É entregue ao fantasma do próprio Max para fechar a fase.', en: '<strong>Clown Doll:</strong> is in the attic chest, opened with the gold key. It is handed to Max\'s own ghost to close the level.' } ] },
    { h: { pt: 'Fase 7: The Laboratory', en: 'Level 7: The Laboratory' } },
    { ul: [ { pt: '<strong>Valve:</strong> fica atrás do quadro no escritório do Morgan e liga a máquina do rochedo.', en: '<strong>Valve:</strong> is behind the painting in Morgan\'s office and powers the boulder machine.' } ] },
    { h: { pt: 'Fase 8: The Hive', en: 'Level 8: The Hive' } },
    { ul: [ { pt: '<strong>Biomechanical Limb:</strong> sai do forno depois de quebrar o cano com a marreta. Autoriza o upgrade do ID.', en: '<strong>Biomechanical Limb:</strong> comes out of the furnace after breaking the pipe with the sledgehammer. It authorizes the ID upgrade.' }, { pt: '<strong>Sound Generator:</strong> fica no armário da cabana do Gromna, aberto com uma chave sob o travesseiro. Abre o tubo da sala das larvas.', en: '<strong>Sound Generator:</strong> is in the cabinet of Gromna\'s hut, opened with a key under the pillow. It opens the tube in the larvae room.' } ] },
    { h: { pt: 'Fase 9: The Morgue and Cemetery', en: 'Level 9: The Morgue and Cemetery' } },
    { ul: [ { pt: '<strong>Green Prism:</strong> fica no cemitério, depois que a árvore sai do caminho. Sob o raio de sol ao lado do templo asteca, destranca a porta.', en: '<strong>Green Prism:</strong> is in the cemetery, after the tree moves aside. Under the sunbeam next to the Aztec temple, it unlocks the door.' } ] },
    { h: { pt: 'Fase 12: The Gauntlet', en: 'Level 12: The Gauntlet' } },
    { p: { pt: 'Nesta fase, três itens do inventário trocam a forma de Max:', en: 'In this level, three inventory items switch Max\'s form:' } },
    { ul: [ { pt: '<strong>Sarah\'s Doll:</strong> transforma Max em Sarah, a inocência.', en: '<strong>Sarah\'s Doll:</strong> turns Max into Sarah, innocence.' }, { pt: '<strong>Olmec\'s Statue:</strong> transforma Max em Olmec, a resistência.', en: '<strong>Olmec\'s Statue:</strong> turns Max into Olmec, endurance.' }, { pt: '<strong>Grimwall Comic Book:</strong> transforma Max em Grimwall, a força.', en: '<strong>Grimwall Comic Book:</strong> turns Max into Grimwall, strength.' } ] },
    { p: { pt: '<strong>Fontes consultadas:</strong> guia da Steam (Myrkol), GameFAQs (Evrain) e Just Adventure. A lista não é completa e só traz os itens que decidem o caminho.', en: '<strong>Sources consulted:</strong> Steam guide (Myrkol), GameFAQs (Evrain) and Just Adventure. The list is not complete and only includes the items that decide the way.' } }
  ],   // Itens (rotulada)
  inspiracoes: [
        { nome: { pt: 'The Twilight Zone', en: 'The Twilight Zone' }, tipo: { pt: 'Série de TV', en: 'TV series' }, imgs: [], d: { pt: 'A ideia era unir o terror psicológico clássico ao contemporâneo, e a série entra na lista de inspirações do jogo.', en: 'The idea was to combine classic and contemporary psychological horror, and the series is on the game\'s list of inspirations.' }, pontos: [ { pt: 'Histórias de mundos estranhos onde a realidade se dobra.', en: 'Stories of strange worlds where reality bends.' } ], fonte: { pt: 'Filfre (The Digital Antiquarian)', en: 'Filfre (The Digital Antiquarian)' } },
        { nome: { pt: 'The Outer Limits', en: 'The Outer Limits' }, tipo: { pt: 'Série de TV', en: 'TV series' }, imgs: [], d: { pt: 'Outra série da lista de inspirações do jogo.', en: 'Another series on the game\'s list of inspirations.' }, pontos: [ { pt: 'Alienígenas, estranheza e um tom de ficção científica.', en: 'Aliens, strangeness and a science-fiction tone.' } ], fonte: { pt: 'Filfre (The Digital Antiquarian)', en: 'Filfre (The Digital Antiquarian)' } },
        { nome: { pt: 'Jacob\'s Ladder', en: 'Jacob\'s Ladder' }, tipo: { pt: 'Filme', en: 'Film' }, imgs: [], d: { pt: 'O filme de 1990 sobre um homem que vive entre a realidade e alucinações entra na lista.', en: 'The 1990 film about a man who lives between reality and hallucination is on the list.' }, pontos: [ { pt: 'Realidade e delírio misturados, como na jornada de Max.', en: 'Reality and delirium mixed together, like Max\'s journey.' } ], fonte: { pt: 'Filfre (The Digital Antiquarian)', en: 'Filfre (The Digital Antiquarian)' } },
        { nome: { pt: 'Se7en', en: 'Se7en' }, tipo: { pt: 'Filme', en: 'Film' }, imgs: [], d: { pt: 'O thriller de 1995 também aparece na lista de inspirações.', en: 'The 1995 thriller also appears on the list of inspirations.' }, pontos: [ { pt: 'Um clima sombrio e perturbador.', en: 'A dark and disturbing mood.' } ], fonte: { pt: 'Filfre (The Digital Antiquarian)', en: 'Filfre (The Digital Antiquarian)' } },
        { nome: { pt: '12 Monkeys', en: '12 Monkeys' }, tipo: { pt: 'Filme', en: 'Film' }, imgs: [], d: { pt: 'O filme de 1995, com viagens no tempo e dúvida sobre o que é real, completa a lista.', en: 'The 1995 film, with time travel and doubt about what is real, completes the list.' }, pontos: [ { pt: 'A dúvida sobre o que é real e o que é loucura.', en: 'The doubt about what is real and what is madness.' } ], fonte: { pt: 'Filfre (The Digital Antiquarian)', en: 'Filfre (The Digital Antiquarian)' } }
  ],   // Inspirações
  vozes: [   // elenco conforme IMDb e Metacritic; Olmec (David Fielding) conforme a Tropedia
    { nome: 'Frank Schurter', papel: { pt: 'Max Laughton', en: 'Max Laughton' } },
    { nome: 'Frank Schurter', papel: { pt: 'Grimwall', en: 'Grimwall' } },
    { nome: 'Frank Schurter', papel: { pt: 'Oliver Tweed', en: 'Oliver Tweed' } },
    { nome: 'Frank Schurter', papel: { pt: 'Pret-zool', en: 'Pret-zool' } },
    { nome: 'Frank Schurter', papel: { pt: 'Tepictoc', en: 'Tepictoc' } },
    { nome: 'Stephen Bennett', papel: { pt: 'Dennis O\'Toole', en: 'Dennis O\'Toole' } },
    { nome: 'Stephen Bennett', papel: { pt: 'Simple Simon', en: 'Simple Simon' } },
    { nome: 'Stephen Bennett', papel: { pt: 'Garvin', en: 'Garvin' } },
    { nome: 'Stephen Bennett', papel: { pt: 'Chik-Tok', en: 'Chik-Tok' } },
    { nome: 'Stephen Bennett', papel: { pt: 'Xilonen', en: 'Xilonen' } },
    { nome: 'Brad Broman', papel: { pt: 'Timothy O\'Toole', en: 'Timothy O\'Toole' } },
    { nome: 'Amanda Crocker', papel: { pt: 'Jessie Hatcher', en: 'Jessie Hatcher' } },
    { nome: 'Amanda Crocker', papel: { pt: 'Sarah Laughton', en: 'Sarah Laughton' } },
    { nome: 'Paul Crocker', papel: { pt: 'Lumpy Driscoll', en: 'Lumpy Driscoll' } },
    { nome: 'Paul Crocker', papel: { pt: 'Marcus Williams', en: 'Marcus Williams' } },
    { nome: 'Paul Crocker', papel: { pt: 'Young Max', en: 'Young Max' } },
    { nome: 'Kevin Delaney', papel: { pt: 'Scotty Havel', en: 'Scotty Havel' } },
    { nome: 'Kevin Delaney', papel: { pt: 'Hector Vasquez', en: 'Hector Vasquez' } },
    { nome: 'Kevin Delaney', papel: { pt: 'Frank Rizzo', en: 'Frank Rizzo' } },
    { nome: 'Kevin Delaney', papel: { pt: 'Ometoch', en: 'Ometoch' } },
    { nome: 'Kevin Delaney', papel: { pt: 'Priest', en: 'Priest' } },
    { nome: 'Kevin Delaney', papel: { pt: 'Newscaster', en: 'Newscaster' } },
    { nome: 'Bob Hartley', papel: { pt: 'Stan Drumbowski', en: 'Stan Drumbowski' } },
    { nome: 'Bob Hartley', papel: { pt: 'Wilbur Smith', en: 'Wilbur Smith' } },
    { nome: 'Bob Hartley', papel: { pt: 'Zippy', en: 'Zippy' } },
    { nome: 'Bob Hartley', papel: { pt: 'Collin O\'Leary', en: 'Collin O\'Leary' } },
    { nome: 'Bob Hartley', papel: { pt: 'Centeotl', en: 'Centeotl' } },
    { nome: 'Kestrel Michaud', papel: { pt: 'Eileen Daily', en: 'Eileen Daily' } },
    { nome: 'Kestrel Michaud', papel: { pt: 'Coatlicue', en: 'Coatlicue' } },
    { nome: 'Mike Nicholson', papel: { pt: 'Redd Nairling', en: 'Redd Nairling' } },
    { nome: 'Randy Oliva', papel: { pt: 'Bruce Chambers', en: 'Bruce Chambers' } },
    { nome: 'Randy Oliva', papel: { pt: '\'Meano\' Geno McGirk', en: '\'Meano\' Geno McGirk' } },
    { nome: 'Randy Oliva', papel: { pt: 'Laughin\' Larry', en: 'Laughin\' Larry' } },
    { nome: 'Randy Oliva', papel: { pt: 'Stephen Laughton', en: 'Stephen Laughton' } },
    { nome: 'Randy Oliva', papel: { pt: 'Quetzalcoatl', en: 'Quetzalcoatl' } },
    { nome: 'Randy Oliva', papel: { pt: 'Carnival Barker', en: 'Carnival Barker' } },
    { nome: 'Chris Pasetto', papel: { pt: 'Norman Kresh', en: 'Norman Kresh' } },
    { nome: 'Chris Pasetto', papel: { pt: 'Matt Olsen', en: 'Matt Olsen' } },
    { nome: 'Shirley Ratner', papel: { pt: 'Vera Stark', en: 'Vera Stark' } },
    { nome: 'Shirley Ratner', papel: { pt: 'Lady Ivanna', en: 'Lady Ivanna' } },
    { nome: 'Shirley Ratner', papel: { pt: 'Diane Laughton', en: 'Diane Laughton' } },
    { nome: 'Shirley Ratner', papel: { pt: 'Teteo Innan', en: 'Teteo Innan' } },
    { nome: 'David Fielding', papel: { pt: 'Olmec', en: 'Olmec' } }
  ],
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
  ocultas: ['modos', 'bestiario', 'equipamentos', 'armaduras', 'trofeus', 'perdiveis', 'dlcs'],   // abas escondidas do menu
  rotulos: { historia: { pt: 'Mundos', en: 'Worlds' }, negocios: { pt: 'Itens', en: 'Items' } },
  secoesExtra: ['historia', 'enigmas', 'negocios', 'inspiracoes', 'teorias'],               // abas opcionais ligadas neste jogo
  descoberto: { roteiro: 0 },
  notas: {},
  refs: {}
}
