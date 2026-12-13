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
  ocultas: ['modos', 'mapas', 'bestiario', 'equipamentos', 'armaduras', 'trofeus', 'perdiveis', 'dlcs', 'trilha', 'detalhes', 'curiosidades', 'vozes'],   // abas escondidas do menu
  secoesExtra: [],               // abas opcionais ligadas neste jogo
  descoberto: { roteiro: 0 },
  notas: {},
  refs: {}
}
