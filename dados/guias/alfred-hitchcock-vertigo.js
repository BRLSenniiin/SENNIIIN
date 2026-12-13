'use strict'

// ═══════════════════════════════════════
// GUIA DESTE ARQUIVO — Alfred Hitchcock – Vertigo (Pendulo Studios / Microids; PC 2021, consoles 2022), criado a partir do modelo novo-jogo.js.
// BASE: a lista completa dos 32 troféus já está aqui, com os 4 perdíveis confirmados. O roteiro cena a cena e os "como fazer" dos demais troféus entram aos poucos.
// FONTES: PlatPursuit e MetaGame.guide (nomes, descrições e taxas dos troféus), guia de troféus do PSNProfiles (Trozenator: dificuldade 2/10, 1 jogatina, ~10 h, perdíveis),
//   PS Store (premissa, 1 jogador, offline) e Wikipedia (estúdio, direção, apresentação). Onde as fontes divergem, o texto diz isso em vez de escolher um lado.
// NOMES DOS TROFÉUS: ficam no original em inglês (como nos outros guias); só as descrições foram traduzidas. Não achei lista oficial em português.
// Abas escondidas (ocultas) porque o jogo não precisa delas: modos, vozes, equipamentos, armaduras, bestiario, mapas, dlcs, detalhes.
// Para ligar uma, tire o nome da lista ocultas no fim do arquivo.
// ═══════════════════════════════════════
JOGOS['alfred-hitchcock-vertigo'] = {
  atualizado: '2026-12-09',
  img: '',                       // capa: 'imagens/alfred-hitchcock-vertigo.jpg'. Vazio = capa colorida com a primeira letra
  abertura: [
    { pt: '<strong>Alfred Hitchcock – Vertigo</strong> (Pendulo Studios, Microids) é uma aventura narrativa inspirada no clássico de Hitchcock: uma história original sobre obsessão, manipulação e loucura, que começa com o escritor <strong>Ed Miller</strong> saindo ileso de um acidente de carro no Brody Canyon, na Califórnia. A platina tem <strong>32 troféus</strong>, todos offline, e sai em <strong>uma única jogatina</strong> de cerca de 10 horas. Este guia está em <strong>base</strong>: a lista completa de troféus e os perdíveis já estão aqui, e o roteiro entra aos poucos.', en: '<strong>Alfred Hitchcock – Vertigo</strong> (Pendulo Studios, Microids) is a narrative adventure inspired by Hitchcock\'s classic: an original story about obsession, manipulation and madness that starts with the writer <strong>Ed Miller</strong> walking away unscathed from a car crash in Brody Canyon, California. The platinum has <strong>32 trophies</strong>, all offline, and comes in <strong>a single playthrough</strong> of about 10 hours. This guide is a <strong>base</strong>: the full trophy list and the missables are already here, and the walkthrough is added little by little.' }
  ],
  visaoGeral: [
    { h: { pt: 'O jogo em poucas linhas', en: 'The game in a few lines' } },
    { p: { pt: '<strong>Alfred Hitchcock – Vertigo</strong> é uma aventura narrativa em que você acompanha o escritor <strong>Ed Miller</strong>, que saiu ileso de uma queda de carro no Brody Canyon. A história é original e fala de obsessão, manipulação e loucura, com homenagem às técnicas visuais e de narrativa do suspense. Os troféus mostram que o jogo se divide em <strong>cinco sessões de terapia</strong> do Ed.', en: '<strong>Alfred Hitchcock – Vertigo</strong> is a narrative adventure in which you follow the writer <strong>Ed Miller</strong>, who walked away unscathed from a car crash in Brody Canyon. The story is original and deals with obsession, manipulation and madness, paying tribute to the visual and storytelling techniques of the thriller. The trophies show that the game is split into <strong>five therapy sessions</strong> for Ed.' } },
    { h: { pt: 'Ficha técnica', en: 'Fact sheet' } },
    { ul: [
      { pt: '<strong>Desenvolvimento:</strong> Pendulo Studios, estúdio espanhol. <strong>Publicação:</strong> Microids.', en: '<strong>Developer:</strong> Pendulo Studios, a Spanish studio. <strong>Publisher:</strong> Microids.' },
      { pt: '<strong>Direção:</strong> Ramón Hernáez.', en: '<strong>Director:</strong> Ramón Hernáez.' },
      { pt: '<strong>Lançamento:</strong> PC em 2021 (as primeiras análises saíram em dezembro) e consoles em 2022. As datas exatas variam entre as fontes.', en: '<strong>Release:</strong> PC in 2021 (the first reviews came out in December) and consoles in 2022. Exact dates vary between sources.' },
      { pt: '<strong>Plataformas:</strong> PS4, PS5, Xbox e PC. <strong>Modo:</strong> 1 jogador, com jogo offline.', en: '<strong>Platforms:</strong> PS4, PS5, Xbox and PC. <strong>Mode:</strong> 1 player, with offline play.' },
      { pt: '<strong>Troféus:</strong> 32 (1 platina, 6 ouros, 9 pratas e 16 bronzes). Todos pela história e por escolhas dentro dela: nenhum exige online.', en: '<strong>Trophies:</strong> 32 (1 platinum, 6 gold, 9 silver and 16 bronze). All come from the story and choices within it: none needs online play.' }
    ] },
    { h: { pt: 'O que importa para a platina', en: 'What matters for the platinum' } },
    { ul: [
      { pt: '<strong>Uma jogatina basta.</strong> O guia do PSNProfiles dá dificuldade 2/10 e cerca de 10 horas, e diz que dá para platinar sem usar o chapter select.', en: '<strong>One playthrough is enough.</strong> The PSNProfiles guide rates it 2/10 and about 10 hours, and says you can platinum without using chapter select.' },
      { pt: 'Metade dos troféus vem direto da história. A maioria dos perdíveis são escolhas simples de um único evento, e quase nenhuma escolha de diálogo muda o resultado (guia em vídeo do Playzocker, no PlayStationTrophies).', en: 'Half of the trophies come straight from the story. Most missables are simple single-choice events, and almost no dialogue choice changes the outcome (Playzocker video guide, on PlayStationTrophies).' },
      { pt: '<strong>Perdíveis confirmados:</strong> Hand, Figurines, Brotherhood e Romance. A Romance é a única que, segundo o PSNProfiles, o chapter select não recupera. Veja a aba Perdíveis.', en: '<strong>Confirmed missables:</strong> Hand, Figurines, Brotherhood and Romance. Per PSNProfiles, Romance is the only one chapter select cannot recover. See the Missables tab.' },
      { pt: 'Em algumas cenas o jogo só deixa avançar depois de você interagir com tudo ("sempre no último lugar que você procura"). Se travar, examine todos os pontos da cena.', en: 'In some scenes the game only lets you move on after you interact with everything ("it is always in the last place you look"). If you get stuck, examine every spot in the scene.' }
    ] }
  ],
  modos: [   // aba "Modos de jogo": MESMA estrutura da jogabilidade, para TODOS os jogos. Por modo, repita o trio: título, imagem, texto leve. Troque o "Exemplo:" pelo real
    { h: { pt: 'Exemplo: nome do modo', en: 'Example: mode name' } },
    { img: '', razao: '21 / 9', alt: { pt: 'Exemplo: nome do modo', en: 'Example: mode name' }, leg: { pt: 'Exemplo: legenda da imagem do modo.', en: 'Example: caption for the mode image.' } },
    { p: { pt: 'Exemplo: um ou dois parágrafos curtos dizendo o que muda neste modo. Use <strong>negrito</strong> só no essencial.', en: 'Example: one or two short paragraphs saying what changes in this mode. Use <strong>bold</strong> only for what matters.' } }
  ],
  jogabilidade: [
    { h: { pt: 'Como o jogo funciona', en: 'How the game works' } },
    { p: { pt: 'É uma <strong>aventura narrativa</strong> para um jogador: você explora as cenas, interage com objetos e personagens e faz escolhas em diálogos e em eventos pontuais. O PSNProfiles classifica o jogo como aventura, quebra-cabeça e visual novel.', en: 'It is a single-player <strong>narrative adventure</strong>: you explore scenes, interact with objects and characters and make choices in dialogues and in one-off events. PSNProfiles tags the game as adventure, puzzle and visual novel.' } },
    { ul: [
      { pt: 'Os troféus <strong>One</strong> a <strong>Five</strong> marcam a conclusão de cada uma das cinco sessões de terapia do Ed. São os cinco ouros "de história".', en: 'The <strong>One</strong> to <strong>Five</strong> trophies mark the end of each of Ed\'s five therapy sessions. They are the five story gold trophies.' },
      { pt: 'Os troféus de bronze e prata "de tarefa" (encher a tigela do Petronius, não deixar a Faye sentir frio, consertar um carro) acontecem dentro das cenas.', en: 'The bronze and silver "task" trophies (filling Petronius\' bowl, not letting Faye get cold, fixing a car) happen inside the scenes.' }
    ] },
    { h: { pt: 'Escolhas e diálogos', en: 'Choices and dialogue' } },
    { p: { pt: 'Segundo o guia em vídeo do Playzocker, cerca de 90% das escolhas de diálogo não influenciam o avanço da história nem os troféus, e só <strong>um</strong> troféu atravessa várias cenas (o guia do PSNProfiles aponta o Brotherhood como o de preparo longo). Os troféus de escolha dependem de decisões pontuais, listadas na aba Perdíveis.', en: 'According to the Playzocker video guide, about 90% of dialogue choices affect neither story progress nor trophies, and only <strong>one</strong> trophy spans multiple scenes (the PSNProfiles guide points to Brotherhood as the long-setup one). The choice trophies depend on specific decisions, listed in the Missables tab.' } },
    { h: { pt: 'Chapter select e "Carregar"', en: 'Chapter select and "Load"' } },
    { p: { pt: '<strong>As fontes divergem aqui, então confira no seu jogo.</strong> O guia do PSNProfiles diz que todos os perdíveis dá para refazer pelo chapter select, menos a Romance. No fórum do mesmo site, um jogador diz que o chapter select abre depois de zerar o jogo, em Carregar (Load) no título ou no menu de pausa; outro diz que ele já está disponível desde o começo; e um guia em vídeo mais antigo afirma que o jogo não tem chapter select.', en: '<strong>The sources disagree here, so check in your own game.</strong> The PSNProfiles guide says every missable can be redone through chapter select, except Romance. On the same site\'s forum, one player says chapter select opens after you finish the game, under Load on the title screen or the pause menu; another says it is available from the start; and an older video guide claims the game has no chapter select.' } }
  ],
  roteiro: [                     // aba "Guia": o roteiro em etapas; status 'base' = rascunho
    { id: 'etapa-1-historia', setor: { pt: 'Etapa 1', en: 'Step 1' }, status: 'base', img: '',
      t: { pt: 'Etapa 1: jogue a história inteira', en: 'Step 1: play the whole story' },
      d: { pt: 'Uma jogatina até o fim libera quase tudo, incluindo as cinco sessões de terapia (One a Five). O trabalho é vigiar os quatro perdíveis.', en: 'One playthrough to the end unlocks almost everything, including the five therapy sessions (One to Five). The work is watching the four missables.' },
      legCapa: { pt: '', en: '' },
      corpo: [
        { h: { pt: 'O que fazer', en: 'What to do' } },
        { p: { pt: 'Jogue a história na ordem, sem pular cenas, e interaja com tudo em cada cena: o jogo costuma só liberar o avanço depois disso. Os troféus de tarefa (Feed, Blanket, Melody, Engine, Host e outros) aparecem no caminho.', en: 'Play the story in order without skipping scenes, and interact with everything in each scene: the game usually only lets you move on after that. The task trophies (Feed, Blanket, Melody, Engine, Host and others) show up along the way.' } },
        { h: { pt: 'Perdíveis para vigiar', en: 'Missables to watch' } },
        { ul: [
          { pt: '<strong>Hand:</strong> logo quando o Ed encontra a Julia.', en: '<strong>Hand:</strong> right when Ed meets Julia.' },
          { pt: '<strong>Figurines:</strong> os espiões do Capitão Roberts, perto do começo (as fontes divergem no ponto exato).', en: '<strong>Figurines:</strong> Captain Roberts\' spies, near the start (sources disagree on the exact spot).' },
          { pt: '<strong>Brotherhood:</strong> preparo do meio do jogo até o fim.', en: '<strong>Brotherhood:</strong> setup from the middle of the game to the end.' },
          { pt: '<strong>Romance:</strong> uma escolha no Necrotério, no fim. Não passe sem fazê-la.', en: '<strong>Romance:</strong> a choice in the Morgue, at the end. Do not pass it without making it.' }
        ] }
      ] },
    { id: 'etapa-2-recuperar', setor: { pt: 'Etapa 2', en: 'Step 2' }, status: 'base', img: '',
      t: { pt: 'Etapa 2: recuperar o que escapou', en: 'Step 2: recover what slipped' },
      d: { pt: 'Se algum perdível ficou para trás, refaça a cena pelo chapter select. A exceção é a Romance.', en: 'If a missable slipped, redo the scene through chapter select. The exception is Romance.' },
      legCapa: { pt: '', en: '' },
      corpo: [
        { h: { pt: 'Como refazer', en: 'How to redo it' } },
        { p: { pt: 'Use Carregar (Load) no título ou no menu de pausa. Cada capítulo pode ser longo por causa das cenas, então vale confirmar qual deles guarda o troféu que faltou. Veja a aba Jogabilidade: as fontes divergem sobre quando o chapter select aparece.', en: 'Use Load on the title screen or the pause menu. Each chapter can be long because of the cutscenes, so it is worth confirming which one holds the missing trophy. See the Gameplay tab: sources disagree on when chapter select appears.' } },
        { p: { pt: 'Com os outros 31 troféus, a platina <strong>Thief</strong> libera sozinha.', en: 'With the other 31 trophies, the <strong>Thief</strong> platinum unlocks on its own.' } }
      ] }
  ],
  mapas: [],
  bestiario: [],
  personagens: [   // elenco de voz (inglês) conforme o IMDb; resumos só com o que a sinopse oficial e os troféus mostram
    { id: 'ed-miller', nome: 'Ed Miller', funcao: { pt: 'Protagonista', en: 'Protagonist' }, img: '', voz: 'Florian Hutter',
      resumo: { pt: 'Escritor que saiu ileso de uma queda de carro no Brody Canyon, na Califórnia.', en: 'A writer who walked away unharmed from a car crash into Brody Canyon, California.' },
      tags: [ { pt: 'Escritor', en: 'Writer' }, { pt: 'Vertigem', en: 'Vertigo' }, { pt: 'Em terapia', en: 'In therapy' } ],
      descricao: { pt: 'Ninguém foi encontrado nos destroços, mas o Ed insiste que viajava com a esposa e a filha. Traumatizado, passa a sofrer de vertigem forte e entra em terapia para descobrir o que aconteceu naquele dia. A história avança pelas cinco sessões de terapia dele (troféus One a Five).', en: 'No one was found in the wreckage, but Ed insists he was traveling with his wife and daughter. Traumatized, he starts suffering from severe vertigo and enters therapy to find out what happened that day. The story moves through his five therapy sessions (trophies One to Five).' },
      jogo: [ { rot: { pt: 'Troféus ligados', en: 'Related trophies' }, v: { pt: 'One, Two, Three, Four e Five', en: 'One, Two, Three, Four and Five' } }, { rot: { pt: 'Fonte da sinopse e da voz', en: 'Synopsis and voice source' }, v: { pt: 'Microids e IMDb', en: 'Microids and IMDb' } } ] },
    { id: 'julia-lomas', nome: 'Julia Lomas', funcao: { pt: 'Personagem da história', en: 'Story character' }, img: '', voz: 'Margeaux Lampley',
      resumo: { pt: 'O Ed a encontra logo no começo do jogo, num aperto de mão que vale troféu.', en: 'Ed meets her right at the start of the game, in a handshake that earns a trophy.' },
      tags: [ { pt: 'Troféu: Hand', en: 'Trophy: Hand' }, { pt: 'Troféu: Tree', en: 'Trophy: Tree' }, { pt: 'Troféu: Romance', en: 'Trophy: Romance' } ],
      descricao: { pt: 'A Julia aparece em três troféus: Hand (fazer o Ed apertar a mão dela), Tree (mergulhar no passado da Julia e do Nick) e Romance (unir os dois, uma escolha no Necrotério). O Hand e o Romance são perdíveis.', en: 'Julia appears in three trophies: Hand (get Ed to shake her hand), Tree (dive into Julia and Nick\'s past) and Romance (get the two together, a choice in the Morgue). Hand and Romance are missable.' },
      jogo: [ { rot: { pt: 'Fonte da voz', en: 'Voice source' }, v: { pt: 'IMDb', en: 'IMDb' } } ] },
    { id: 'nick-reyes', nome: 'Nick Reyes', funcao: { pt: 'Personagem da história', en: 'Story character' }, img: '', voz: 'David Coburn',
      resumo: { pt: 'Aparece ao lado da Julia nos troféus Tree e Romance.', en: 'Appears alongside Julia in the Tree and Romance trophies.' },
      tags: [ { pt: 'Troféu: Tree', en: 'Trophy: Tree' }, { pt: 'Troféu: Romance', en: 'Trophy: Romance' } ],
      descricao: { pt: 'O passado do Nick e da Julia é o tema do troféu Tree, e unir os dois é o troféu Romance. A trilha sonora do jogo tem uma faixa chamada "Theme for Julia and Nick".', en: 'Nick and Julia\'s past is the subject of the Tree trophy, and getting the two together is the Romance trophy. The game\'s soundtrack has a track called "Theme for Julia and Nick".' },
      jogo: [ { rot: { pt: 'Fonte da voz', en: 'Voice source' }, v: { pt: 'IMDb', en: 'IMDb' } } ] },
    { id: 'faye', nome: 'Faye', funcao: { pt: 'Personagem da história', en: 'Story character' }, img: '', voz: 'Tiffany Hofstetter',
      resumo: { pt: 'Ligada a dois troféus de tarefa: Blanket e Melody.', en: 'Tied to two task trophies: Blanket and Melody.' },
      tags: [ { pt: 'Troféu: Blanket', en: 'Trophy: Blanket' }, { pt: 'Troféu: Melody', en: 'Trophy: Melody' } ],
      descricao: { pt: 'No Blanket, o objetivo é não deixar a Faye sentir frio. No Melody, é ouvir a música dela até o fim.', en: 'In Blanket, the goal is to not let Faye get cold. In Melody, it is to listen to her song all the way through.' },
      jogo: [ { rot: { pt: 'Fonte da voz', en: 'Voice source' }, v: { pt: 'IMDb', en: 'IMDb' } } ] },
    { id: 'adam-franklin', nome: 'Adam Franklin', funcao: { pt: 'Personagem da história', en: 'Story character' }, img: '', voz: 'David Gasman', spoiler: true,
      resumo: { pt: 'É a pessoa que você precisa convencer no troféu Pliers.', en: 'He is the person you must convince in the Pliers trophy.' },
      tags: [ { pt: 'Troféu: Pliers', en: 'Trophy: Pliers' } ],
      descricao: { pt: 'O troféu Pliers pede que você convença o Adam a libertar você.', en: 'The Pliers trophy asks you to convince Adam to release you.' },
      jogo: [ { rot: { pt: 'Fonte da voz', en: 'Voice source' }, v: { pt: 'IMDb', en: 'IMDb' } } ] },
    { id: 'eddie-miller', nome: 'Eddie Miller', funcao: { pt: 'Ed criança', en: 'Ed as a child' }, img: '', voz: 'Matias Luoto Meister',
      resumo: { pt: 'Listado no elenco como Eddie Miller (criança), ao lado do Ed Miller adulto.', en: 'Listed in the cast as Eddie Miller (child), next to the adult Ed Miller.' },
      tags: [ { pt: 'Troféu: MVP', en: 'Trophy: MVP' } ],
      descricao: { pt: 'O troféu MVP pede que você ajude o Eddie Miller a ser o herói da temporada.', en: 'The MVP trophy asks you to help Eddie Miller become the season\'s hero.' },
      jogo: [ { rot: { pt: 'Fonte da voz', en: 'Voice source' }, v: { pt: 'IMDb', en: 'IMDb' } } ] }
  ],
  equipamentos: [],
  armaduras: [],
  trofeus: [
    { ex: 'thief', tipo: 'platina', nome: 'Thief', desc: { pt: 'Conquiste todos os troféus do jogo.', en: 'Get all trophies in the game.' }, pct: 16.7, rar: 'raro', img: 'https://psnobj.prod.dl.playstation.net/psnobj/NPWR23019_00/77231b1e-4dde-441f-b936-599cca40e4af.png' },
    { ex: 'melody', tipo: 'bronze', nome: 'Melody', desc: { pt: 'Ouça a música da Faye até o fim.', en: 'Listen to Faye\'s song all the way through.' }, pct: 69.3, rar: 'comum', img: 'https://psnobj.prod.dl.playstation.net/psnobj/NPWR23019_00/b6987840-3ef7-4326-8440-2b3ec782230a.png' },
    { ex: 'feed', tipo: 'bronze', nome: 'Feed', desc: { pt: 'Encha a tigela do Petronius.', en: 'Fill Petronius\' bowl.' }, pct: 68.3, rar: 'comum', img: 'https://psnobj.prod.dl.playstation.net/psnobj/NPWR23019_00/49d0f1f0-2534-4e78-83d8-048fa5a310e5.png' },
    { ex: 'hand', tipo: 'bronze', nome: 'Hand', desc: { pt: 'Faça o Ed apertar a mão da Julia.', en: 'Get Ed to shake Julia\'s hand.' }, perdivel: true, pct: 68.2, rar: 'comum', img: 'https://psnobj.prod.dl.playstation.net/psnobj/NPWR23019_00/c40a4c6a-0bfe-4d4e-ae8a-6fbec52c359c.png', como: { pt: 'Pode ser liberado logo quando o Ed encontra a Julia. Se essa cena passar sem o aperto de mão, o troféu só volta em outra tentativa.', en: 'It can be unlocked right when Ed meets Julia. If that scene passes without the handshake, the trophy only comes back on another attempt.' }, dica: { pt: 'Perdível (segundo o guia do PSNProfiles). Fique atento já no primeiro encontro dos dois.', en: 'Missable (per the PSNProfiles guide). Watch for it at their very first meeting.' } },
    { ex: 'blanket', tipo: 'bronze', nome: 'Blanket', desc: { pt: 'Não deixe a Faye sentir frio.', en: 'Do not let Faye get cold.' }, pct: 65.1, rar: 'comum', img: 'https://psnobj.prod.dl.playstation.net/psnobj/NPWR23019_00/e832df86-79ae-47af-93fc-4fbebb25da27.png' },
    { ex: 'one', tipo: 'ouro', nome: 'One', desc: { pt: 'Complete a primeira sessão de terapia do Ed.', en: 'Complete Ed\'s first therapy session.' }, pct: 64.7, rar: 'comum', img: 'https://psnobj.prod.dl.playstation.net/psnobj/NPWR23019_00/1f6dc117-b611-4108-a0eb-3a3236620d28.png' },
    { ex: 'sam', tipo: 'bronze', nome: 'Sam', desc: { pt: 'Encontre Samuel Franklin.', en: 'Find Samuel Franklin.' }, pct: 57.3, rar: 'incomum', img: 'https://psnobj.prod.dl.playstation.net/psnobj/NPWR23019_00/f5c180a2-5b98-4a73-a340-1f495c4d8bd0.png' },
    { ex: 'two', tipo: 'ouro', nome: 'Two', desc: { pt: 'Complete a segunda sessão de terapia do Ed.', en: 'Complete Ed\'s second therapy session.' }, pct: 51.1, rar: 'incomum', img: 'https://psnobj.prod.dl.playstation.net/psnobj/NPWR23019_00/8706f794-07f9-4912-b7ea-4b7220b31d88.png' },
    { ex: 'groceries', tipo: 'prata', nome: 'Groceries', desc: { pt: 'Receba os parabéns da mãe por guardar as compras rápido.', en: 'Get mom\'s congratulations for storing the groceries quickly.' }, pct: 50.1, rar: 'incomum', img: 'https://psnobj.prod.dl.playstation.net/psnobj/NPWR23019_00/18f69abf-0de8-4ccb-a56c-46a546db4e23.png' },
    { ex: 'support', tipo: 'bronze', nome: 'Support', desc: { pt: 'Console o Robert.', en: 'Comfort Robert.' }, pct: 50.0, rar: 'incomum', img: 'https://psnobj.prod.dl.playstation.net/psnobj/NPWR23019_00/c7be5f40-3810-4f20-901a-ad8c5e346401.png' },
    { ex: 'gun', tipo: 'bronze', nome: 'Gun', desc: { pt: 'Encontre provas contra o Ed Miller.', en: 'Find evidence against Ed Miller.' }, pct: 49.2, rar: 'incomum', img: 'https://psnobj.prod.dl.playstation.net/psnobj/NPWR23019_00/15f07e49-8152-4e2f-ad55-c9fb469ea80a.png' },
    { ex: 'three', tipo: 'ouro', nome: 'Three', desc: { pt: 'Complete a terceira sessão de terapia do Ed.', en: 'Complete Ed\'s third therapy session.' }, pct: 48.4, rar: 'incomum', img: 'https://psnobj.prod.dl.playstation.net/psnobj/NPWR23019_00/3a1ca060-d3b4-4506-ae9d-62d31853e636.png' },
    { ex: 'four', tipo: 'ouro', nome: 'Four', desc: { pt: 'Complete a quarta sessão de terapia do Ed.', en: 'Complete Ed\'s fourth therapy session.' }, pct: 46.6, rar: 'incomum', img: 'https://psnobj.prod.dl.playstation.net/psnobj/NPWR23019_00/860e59fb-7471-4459-9976-8210b3313799.png' },
    { ex: 'tree', tipo: 'bronze', nome: 'Tree', desc: { pt: 'Mergulhe no passado da Julia e do Nick.', en: 'Dive into Julia and Nick\'s past.' }, pct: 46.4, rar: 'incomum', img: 'https://psnobj.prod.dl.playstation.net/psnobj/NPWR23019_00/1bb18435-1624-475f-bef7-db1515d4b659.png' },
    { ex: 'five', tipo: 'ouro', nome: 'Five', desc: { pt: 'Complete a quinta sessão de terapia do Ed.', en: 'Complete Ed\'s fifth therapy session.' }, pct: 45.0, rar: 'incomum', img: 'https://psnobj.prod.dl.playstation.net/psnobj/NPWR23019_00/ca622553-0f63-4cf0-bba8-8fd2fe42f327.png' },
    { ex: 'engine', tipo: 'bronze', nome: 'Engine', desc: { pt: 'Conserte um carro.', en: 'Fix a car.' }, pct: 44.6, rar: 'incomum', img: 'https://psnobj.prod.dl.playstation.net/psnobj/NPWR23019_00/5866a7fd-131d-4d8f-b760-f8811e65089a.png' },
    { ex: 'jenny', tipo: 'bronze', nome: 'Jenny', desc: { pt: 'Confirme a existência da filha do Ed.', en: 'Confirm the existence of Ed\'s daughter.' }, pct: 44.1, rar: 'incomum', img: 'https://psnobj.prod.dl.playstation.net/psnobj/NPWR23019_00/946deb38-8879-40d1-adf6-a6107a2fc020.png' },
    { ex: 'canyon', tipo: 'bronze', nome: 'Canyon', desc: { pt: 'Jogue o carro do Ed penhasco abaixo.', en: 'Throw Ed\'s car down the cliff.' }, pct: 43.9, rar: 'incomum', img: 'https://psnobj.prod.dl.playstation.net/psnobj/NPWR23019_00/57732932-0d70-424a-b655-c0873a35d2b6.png' },
    { ex: 'bff', tipo: 'prata', nome: 'BFF', desc: { pt: 'Mate a Lisa Horowitz.', en: 'Kill Lisa Horowitz.' }, pct: 43.6, rar: 'incomum', img: 'https://psnobj.prod.dl.playstation.net/psnobj/NPWR23019_00/ed1d26cb-f988-4799-8b1d-f627094e7d04.png' },
    { ex: 'host', tipo: 'bronze', nome: 'Host', desc: { pt: 'Garanta que o Ed não fique com sede.', en: 'Make sure Ed doesn\'t get thirsty.' }, pct: 43.4, rar: 'incomum', img: 'https://psnobj.prod.dl.playstation.net/psnobj/NPWR23019_00/e0c2977f-4910-445c-aba7-5396ef5f2d9a.png' },
    { ex: 'orphan', tipo: 'prata', nome: 'Orphan', desc: { pt: 'Livre-se da influência do seu pai.', en: 'Get rid of your father\'s influence.' }, pct: 43.2, rar: 'incomum', img: 'https://psnobj.prod.dl.playstation.net/psnobj/NPWR23019_00/c0648014-447f-4894-86af-07eacc399133.png' },
    { ex: 'scar', tipo: 'bronze', nome: 'Scar', desc: { pt: 'Sente-se.', en: 'Take a seat.' }, pct: 43.0, rar: 'incomum', img: 'https://psnobj.prod.dl.playstation.net/psnobj/NPWR23019_00/87001dbf-50ea-444b-8ff6-fff8312631fa.png' },
    { ex: 'pliers', tipo: 'prata', nome: 'Pliers', desc: { pt: 'Convença o Adam a libertar você.', en: 'Convince Adam to release you.' }, pct: 42.9, rar: 'incomum', img: 'https://psnobj.prod.dl.playstation.net/psnobj/NPWR23019_00/c3d0b8f7-72db-401f-92f6-d7c277393650.png' },
    { ex: 'vertigo', tipo: 'ouro', nome: 'Vertigo', desc: { pt: 'Supere o Vertigo salvando Esther Franklin e Jenny.', en: 'Overcome Vertigo by saving Esther Franklin and Jenny.' }, pct: 42.9, rar: 'incomum', img: 'https://psnobj.prod.dl.playstation.net/psnobj/NPWR23019_00/a7c132be-8db2-473f-ba85-21e7c5ead4b7.png' },
    { ex: 'flamingo', tipo: 'bronze', nome: 'Flamingo', desc: { pt: 'Despeça-se de um amigo de infância.', en: 'Say goodbye to a childhood friend.' }, pct: 41.8, rar: 'incomum', img: 'https://psnobj.prod.dl.playstation.net/psnobj/NPWR23019_00/8ccf773b-c1b6-42d4-a98c-eb4f74f34d12.png' },
    { ex: 'restaurant', tipo: 'prata', nome: 'Restaurant', desc: { pt: 'Jante no Mamma Louise.', en: 'Dine at Mamma Louise.' }, pct: 41.5, rar: 'incomum', img: 'https://psnobj.prod.dl.playstation.net/psnobj/NPWR23019_00/730e62ee-2f41-4273-b759-f9cb1b0716c3.png' },
    { ex: 'romance', tipo: 'prata', nome: 'Romance', desc: { pt: 'Una a Julia e o Nick.', en: 'Get Julia and Nick together.' }, perdivel: true, pct: 39.9, rar: 'incomum', img: 'https://psnobj.prod.dl.playstation.net/psnobj/NPWR23019_00/16f855dc-7c05-40dd-9169-f0edc7d50ca2.png', como: { pt: 'No fim do jogo, na cena do Necrotério (Morgue), depois que a Julia e o Nick se beijam, escolha a opção "I\'m leaving Lou" (em inglês no guia de origem).', en: 'At the end of the game, in the Morgue scene, after Julia and Nick kiss, pick the option "I\'m leaving Lou".' }, dica: { pt: 'Perdível e, segundo o guia do PSNProfiles, a única que o chapter select não recupera: não passe pelo final sem essa escolha.', en: 'Missable and, per the PSNProfiles guide, the only one chapter select cannot recover: do not pass the ending without this choice.' } },
    { ex: 'feast', tipo: 'prata', nome: 'Feast', desc: { pt: 'Dê de comer ao Frankie Laine como ele merece.', en: 'Feed Frankie Laine just like he deserves.' }, pct: 34.9, rar: 'incomum', img: 'https://psnobj.prod.dl.playstation.net/psnobj/NPWR23019_00/aae84cd0-4151-4d66-8165-5c58a6332f58.png' },
    { ex: 'mvp', tipo: 'bronze', nome: 'MVP', desc: { pt: 'Ajude o Eddie Miller a ser o herói da temporada.', en: 'Help Eddie Miller become the season\'s hero.' }, pct: 29.6, rar: 'raro', img: 'https://psnobj.prod.dl.playstation.net/psnobj/NPWR23019_00/4188f347-1bca-4cab-ae9b-9188ecbbbff1.png' },
    { ex: 'stone', tipo: 'bronze', nome: 'Stone', desc: { pt: 'Acesse uma das memórias de infância da Julia.', en: 'Access one of Julia\'s childhood memories.' }, pct: 28.9, rar: 'raro', img: 'https://psnobj.prod.dl.playstation.net/psnobj/NPWR23019_00/5f83e7c5-7b17-4647-b88c-8caac44c43d3.png', dica: { pt: 'Relato de jogador (fórum do PSNProfiles): foi um dos dois troféus perdidos e depois recuperados com Carregar (Load) no menu de pausa. Não consta como perdível na lista oficial.', en: 'Player report (PSNProfiles forum): one of two trophies missed and later recovered with Load from the pause menu. Not flagged as missable on the official list.' } },
    { ex: 'brotherhood', tipo: 'prata', nome: 'Brotherhood', desc: { pt: 'Complete o aperto de mão secreto da Irmandade Pirata.', en: 'Complete the Pirate Brotherhood\'s secret handshake.' }, perdivel: true, pct: 28.3, rar: 'raro', img: 'https://psnobj.prod.dl.playstation.net/psnobj/NPWR23019_00/460bfa51-5cb7-4e4b-9b9f-3815ad2cf0e3.png', como: { pt: 'Pede preparo desde o meio do jogo até o fim, por isso conta como perdível de verdade, mesmo podendo ser refeito pelo chapter select. Segundo o PSNProfiles, é a conquista de preparo mais longo.', en: 'It needs setup from the middle of the game to the very end, which is why it counts as properly missable even though it can be retried through chapter select. Per PSNProfiles, it is the longest setup.' }, dica: { pt: 'Perdível. Um jogador no fórum do PSNProfiles relatou ter perdido este e o Stone e recuperado os dois com Carregar (Load), no menu de pausa.', en: 'Missable. A player on the PSNProfiles forum reported missing this one and Stone and recovering both with Load from the pause menu.' } },
    { ex: 'figurines', tipo: 'prata', nome: 'Figurines', desc: { pt: 'Encontre todos os espiões do Capitão Roberts.', en: 'Find all of Captain Roberts\' spies.' }, perdivel: true, pct: 22.7, rar: 'raro', img: 'https://psnobj.prod.dl.playstation.net/psnobj/NPWR23019_00/4b64a009-4bee-4320-81fd-2417c49782cf.png', como: { pt: 'Procure todos os espiões do Capitão Roberts (as figurinhas espalhadas pelo cenário). O guia do PSNProfiles diz que dá para liberar logo depois do Hand, ainda do lado de fora; outro site coloca a busca no primeiro dia, nas memórias de infância do Ed, e pede para achar todas antes de falar com o pai dele. As fontes divergem no ponto exato: confira no jogo.', en: 'Look for all of Captain Roberts\' spies (the figurines scattered around the scene). The PSNProfiles guide says you can unlock it right after Hand, still outside; another site puts the hunt on day one, in Ed\'s childhood memories, and says to find them all before talking to his father. The sources disagree on the exact spot: check in the game.' }, dica: { pt: 'Perdível e é o troféu com a menor taxa da lista (cerca de 23% na PSN).', en: 'Missable, and the trophy with the lowest rate on the list (about 23% on PSN).' } }
  ],
  perdiveis: [
    { cor: 'rose', onde: { pt: 'Primeiro encontro com a Julia', en: 'First meeting with Julia' },
      t: { pt: 'Hand: o aperto de mão', en: 'Hand: the handshake' },
      d: { pt: 'Logo quando o Ed encontra a Julia, faça-o apertar a mão dela. É o primeiro perdível do jogo.', en: 'Right when Ed meets Julia, get him to shake her hand. It is the first missable of the game.' },
      trofeus: ['hand'],
      passos: [
        { cap: { pt: 'Quando', en: 'When' }, t: { pt: 'Logo no primeiro encontro entre o Ed e a Julia.', en: 'Right at Ed and Julia\'s first meeting.' } },
        { cap: { pt: 'Se perder', en: 'If you miss it' }, t: { pt: 'Dá para tentar de novo pelo chapter select (veja a aba Jogabilidade: as fontes divergem sobre como acessá-lo).', en: 'You can try again through chapter select (see the Gameplay tab: sources disagree on how to access it).' } }
      ],
      fonte: { pt: 'Guia de troféus do PSNProfiles (Trozenator).', en: 'PSNProfiles trophy guide (Trozenator).' } },
    { cor: 'rose', onde: { pt: 'Cenário do começo', en: 'Opening location' },
      t: { pt: 'Figurines: os espiões do Capitão Roberts', en: 'Figurines: Captain Roberts\' spies' },
      d: { pt: 'Encontre todas as figurinhas dos espiões do Capitão Roberts. É o troféu mais raro da lista.', en: 'Find all of Captain Roberts\' spy figurines. It is the rarest trophy on the list.' },
      trofeus: ['figurines'],
      passos: [
        { cap: { pt: 'Quando', en: 'When' }, t: { pt: 'O PSNProfiles diz que logo depois do Hand, ainda do lado de fora. Outro site coloca a busca no primeiro dia, nas memórias de infância do Ed, antes de falar com o pai dele.', en: 'PSNProfiles says right after Hand, still outside. Another site puts the hunt on day one, in Ed\'s childhood memories, before talking to his father.' } },
        { cap: { pt: 'Atenção', en: 'Heads-up' }, t: { pt: 'As duas fontes não batem no ponto exato. Examine bem a cena inteira antes de seguir e confirme no jogo.', en: 'The two sources do not match on the exact spot. Check the whole scene before moving on and confirm in the game.' } }
      ],
      fonte: { pt: 'PSNProfiles e uma lista de troféus de terceiros; divergem no ponto exato.', en: 'PSNProfiles and a third-party trophy list; they disagree on the exact spot.' } },
    { cor: 'rose', onde: { pt: 'Meio do jogo até o fim', en: 'Midgame to the end' },
      t: { pt: 'Brotherhood: o aperto de mão secreto', en: 'Brotherhood: the secret handshake' },
      d: { pt: 'Completar o aperto de mão secreto da Irmandade Pirata exige preparo desde o meio da história até o final.', en: 'Completing the Pirate Brotherhood\'s secret handshake takes setup from the middle of the story to the end.' },
      trofeus: ['brotherhood'],
      passos: [
        { cap: { pt: 'Quando', en: 'When' }, t: { pt: 'Começa no meio do jogo e só fecha perto do fim.', en: 'It starts in the middle of the game and only closes near the end.' } },
        { cap: { pt: 'Por que é perdível', en: 'Why it is missable' }, t: { pt: 'É o único com preparo longo, por isso o guia o marca como perdível de verdade, mesmo podendo ser refeito pelo chapter select.', en: 'It is the only one with a long setup, which is why the guide marks it as properly missable even though it can be redone through chapter select.' } }
      ],
      fonte: { pt: 'Guia de troféus do PSNProfiles (Trozenator).', en: 'PSNProfiles trophy guide (Trozenator).' } },
    { cor: 'rose', onde: { pt: 'Final do jogo · Necrotério', en: 'End of the game · Morgue' },
      t: { pt: 'Romance: a escolha final', en: 'Romance: the final choice' },
      d: { pt: 'No fim, depois do beijo da Julia e do Nick, uma única escolha libera o troféu. É a única que o chapter select não recupera.', en: 'At the end, after Julia and Nick kiss, a single choice unlocks the trophy. It is the only one chapter select cannot recover.' },
      trofeus: ['romance'],
      passos: [
        { cap: { pt: 'Quando', en: 'When' }, t: { pt: 'No fim do jogo, na cena do Necrotério (Morgue), logo depois do beijo.', en: 'At the end of the game, in the Morgue scene, right after the kiss.' } },
        { cap: { pt: 'O que fazer', en: 'What to do' }, t: { pt: 'Escolha a opção "I\'m leaving Lou" ("Estou deixando o Lou").', en: 'Pick the option "I\'m leaving Lou".' } },
        { cap: { pt: 'Por que importa', en: 'Why it matters' }, t: { pt: 'Segundo o guia do PSNProfiles, todos os perdíveis dá para refazer pelo chapter select, menos este. Se passar, só em outra partida.', en: 'Per the PSNProfiles guide, every missable can be redone through chapter select except this one. If you pass it, only on another playthrough.' } }
      ],
      fonte: { pt: 'Guia de troféus do PSNProfiles (Trozenator), página do troféu Romance.', en: 'PSNProfiles trophy guide (Trozenator), Romance trophy page.' } }
  ],
  novidades: [
    { id: 'novas-paginas', badge: 'atualizado', data: '2026-12-09', img: '',
      t: { pt: 'Novas páginas no guia', en: 'New pages in the guide' }, d: { pt: 'Personagens, Trilha sonora, Inspirações, Atividades, Colecionáveis e Missões entram no menu, e a página de Desenvolvedores ganha o compositor e o artista.', en: 'Characters, Soundtrack, Inspirations, Activities, Collectibles and Missions join the menu, and the Developers page gains the composer and the artist.' },
      corpo: [ { h: { pt: 'O que entrou', en: 'What was added' } }, { ul: [
        { pt: '<strong>Personagens:</strong> seis fichas, com a voz do elenco original em inglês (IMDb).', en: '<strong>Characters:</strong> six profiles, with the original English voice cast (IMDb).' },
        { pt: '<strong>Trilha sonora:</strong> as 33 faixas do álbum oficial, de Juan Miguel Martín.', en: '<strong>Soundtrack:</strong> the 33 tracks of the official album, by Juan Miguel Martín.' },
        { pt: '<strong>Inspirações, Atividades, Colecionáveis e Missões:</strong> só com o que as fontes e as listas de troféus confirmam; o resto entra aos poucos.', en: '<strong>Inspirations, Activities, Collectibles and Missions:</strong> only with what the sources and trophy lists confirm; the rest comes in over time.' }
      ] } ] },
    { id: 'guia-criado', badge: 'novo', data: '2026-12-02', img: '',
      t: { pt: 'Guia criado', en: 'Guide created' }, d: { pt: 'Base do guia do Alfred Hitchcock – Vertigo no ar: Visão geral, Jogabilidade, Guia, Troféus (os 32) e Perdíveis.', en: 'Alfred Hitchcock – Vertigo guide base is live: Overview, Gameplay, Guide, Trophies (all 32) and Missables.' }, legCapa: { pt: '', en: '' },
      corpo: [ { h: { pt: 'O que já existe', en: 'What already exists' } }, { p: { pt: 'A lista completa dos 32 troféus, com a raridade da PSN, e os quatro perdíveis confirmados. O "como fazer" dos demais troféus e o roteiro cena a cena entram nas próximas atualizações.', en: 'The full list of the 32 trophies, with PSN rarity, and the four confirmed missables. The "how to" for the other trophies and the scene-by-scene walkthrough come in the next updates.' } } ] }
  ],
  trilhaTexto: [
    { p: { pt: 'A trilha original é do compositor <strong>Juan Miguel Martín</strong>, o mesmo de Blacksad: Under the Skin e Yesterday Origins. Segundo o diário de desenvolvimento publicado pela Microids, ele se cercou de doze músicos para capturar o estilo de Bernard Herrmann, o compositor favorito do Hitchcock. A lista abaixo segue o álbum oficial (33 faixas, lançado em 14/01/2022), na ordem em que aparece no Spotify, segundo o pressakey.com.', en: 'The original score is by composer <strong>Juan Miguel Martín</strong>, the same as Blacksad: Under the Skin and Yesterday Origins. According to the developer diary published by Microids, he surrounded himself with twelve musicians to capture the style of Bernard Herrmann, Hitchcock\'s favorite composer. The list below follows the official album (33 tracks, released on 01/14/2022), in the order it appears on Spotify, according to pressakey.com.' } }
  ],
  trilha: [   // álbum oficial; sem audio/youtube o play fica desativado ('Áudio em breve')
    { t: 'Main Theme', por: 'Juan Miguel Martín', dur: '3:48' },
    { t: 'Wake Up', por: 'Juan Miguel Martín', dur: '1:51' },
    { t: 'My Favorite Movie', por: 'Juan Miguel Martín', dur: '1:08' },
    { t: 'The Call', por: 'Juan Miguel Martín', dur: '1:54' },
    { t: 'Let\'s Remember', por: 'Juan Miguel Martín', dur: '1:08' },
    { t: 'Face to the Ground', por: 'Juan Miguel Martín', dur: '1:12' },
    { t: 'The Bitch in Me', por: 'Juan Miguel Martín', dur: '2:02' },
    { t: 'Hypnosis', por: 'Juan Miguel Martín', dur: '1:04' },
    { t: 'The Neighbor', por: 'Juan Miguel Martín', dur: '3:52' },
    { t: 'Find Samuel', por: 'Juan Miguel Martín', dur: '2:07' },
    { t: 'The Lake', por: 'Juan Miguel Martín', dur: '1:18' },
    { t: 'Captain Roberts', por: 'Juan Miguel Martín', dur: '2:44' },
    { t: 'What Happened', por: 'Juan Miguel Martín', dur: '2:01' },
    { t: 'Brody Canyon Bridge', por: 'Juan Miguel Martín', dur: '2:09' },
    { t: 'Agent Miller', por: 'Juan Miguel Martín', dur: '2:46' },
    { t: 'Fucking Happiness', por: 'Juan Miguel Martín', dur: '1:29' },
    { t: 'Jenny\'s Nightmare', por: 'Juan Miguel Martín', dur: '2:16' },
    { t: 'The Bitch in You', por: 'Juan Miguel Martín', dur: '1:01' },
    { t: 'She Was Never There', por: 'Juan Miguel Martín', dur: '3:09' },
    { t: 'Who Is Veronica?', por: 'Juan Miguel Martín', dur: '3:14' },
    { t: 'Are We Best Friends or Not?', por: 'Juan Miguel Martín', dur: '2:21' },
    { t: 'The Monster\'s Not Here', por: 'Juan Miguel Martín', dur: '1:06' },
    { t: 'So Close', por: 'Juan Miguel Martín', dur: '1:56' },
    { t: 'Theme for Julia and Nick', por: 'Juan Miguel Martín', dur: '1:23' },
    { t: 'A Good Host', por: 'Juan Miguel Martín', dur: '2:15' },
    { t: 'The Fight', por: 'Juan Miguel Martín', dur: '1:45' },
    { t: 'Childhood', por: 'Juan Miguel Martín', dur: '2:05' },
    { t: 'V for Veronica', por: 'Juan Miguel Martín', dur: '2:09' },
    { t: 'Why?', por: 'Juan Miguel Martín', dur: '2:08' },
    { t: 'She Died Twice', por: 'Juan Miguel Martín', dur: '1:54' },
    { t: 'Saving Esther', por: 'Juan Miguel Martín', dur: '1:55' },
    { t: { pt: 'Leave Her Johnny (faixa bônus)', en: 'Leave Her Johnny (bonus track)' }, por: 'Juan Miguel Martín', dur: '2:27' },
    { t: { pt: 'Suspiction (faixa bônus)', en: 'Suspiction (bonus track)' }, por: 'Juan Miguel Martín', dur: '0:48' }
  ],
  detalhes: [],
  curiosidades: [
    { t: { pt: 'Mostrado na E3 de 2021', en: 'Shown at E3 2021' }, d: { pt: 'O jogo apareceu pela primeira vez no Guerrilla Collective Showcase, durante a E3, em junho de 2021.', en: 'The game was first shown at the Guerrilla Collective Showcase, during E3, in June 2021.' } },
    { t: { pt: 'Consoles adiados para 2022', en: 'Consoles pushed to 2022' }, d: { pt: 'Em agosto de 2021 noticiou-se que as versões de console ficariam para 2022. Elas chegaram naquele ano, ao PS4 e ao PS5.', en: 'In August 2021 it was reported that the console versions would slip to 2022. They arrived that year, on PS4 and PS5.' } },
    { t: { pt: '"Livremente inspirado" no filme', en: '"Freely inspired" by the film' }, d: { pt: 'O designer narrativo Josué Monchan descreveu o jogo como "livremente inspirado" no filme Um Corpo que Cai (Vertigo), de Hitchcock, de 1958.', en: 'Narrative designer Josué Monchan described the game as "freely inspired" by Hitchcock\'s 1958 film Vertigo.' } },
    { t: { pt: 'Feito na Espanha', en: 'Made in Spain' }, d: { pt: 'A Pendulo Studios é uma desenvolvedora espanhola de aventuras; a Microids publica o jogo.', en: 'Pendulo Studios is a Spanish adventure developer; Microids publishes the game.' } }
  ],
  desenvolvedores: [
    { nome: 'Pendulo Studios', cargo: { pt: 'Desenvolvimento', en: 'Developer' }, neste: { pt: 'Estúdio espanhol que desenvolveu o jogo.', en: 'The Spanish studio that developed the game.' } },
    { nome: 'Microids', cargo: { pt: 'Publicação', en: 'Publisher' }, neste: { pt: 'Publicou o jogo.', en: 'Published the game.' } },
    { nome: 'Ramón Hernáez', cargo: { pt: 'Direção', en: 'Director' }, neste: { pt: 'Dirigiu o jogo.', en: 'Directed the game.' } },
    { nome: 'Josué Monchan', cargo: { pt: 'Design narrativo', en: 'Narrative design' }, neste: { pt: 'Designer narrativo; falou do jogo como "livremente inspirado" no filme.', en: 'Narrative designer; described the game as "freely inspired" by the film.' } },
    { nome: 'Juan Miguel Martín', cargo: { pt: 'Trilha sonora', en: 'Music' }, neste: { pt: 'Compôs a trilha original, com doze músicos, no estilo de Bernard Herrmann (diário de desenvolvimento da Microids).', en: 'Composed the original score, with twelve musicians, in the style of Bernard Herrmann (Microids developer diary).' } },
    { nome: 'Alberto Lozando Domínguez', cargo: { pt: 'Arte', en: 'Art' }, neste: { pt: 'Artista creditado do jogo (Wikipédia).', en: 'Credited artist of the game (Wikipedia).' } }
  ],
  inspiracoes: [
    { nome: { pt: 'Um Corpo que Cai (Vertigo, 1958)', en: 'Vertigo (1958)' },
      tipo: { pt: 'Filme', en: 'Film' }, conf: 'dev', imgs: [],
      d: { pt: 'O jogo não adapta o filme: é uma história original, descrita pela Microids como "livremente inspirada" no clássico de 1958 do Hitchcock. O designer narrativo Josué Monchan disse que o Hitchcock teve uma influência profunda em todos os jogos do estúdio.', en: 'The game does not adapt the film: it is an original story, described by Microids as "freely inspired" by Hitchcock\'s 1958 classic. Narrative designer Josué Monchan said Hitchcock has had a deep influence on all of the studio\'s games.' },
      pontos: [ { pt: 'A edição Digital Deluxe traz filtros dentro do jogo inspirados no filme original.', en: 'The Digital Deluxe Edition includes in-game filters inspired by the original film.' } ],
      fonte: { pt: 'Microids e Epic Games Store', en: 'Microids and Epic Games Store' } },
    { nome: { pt: 'Bernard Herrmann', en: 'Bernard Herrmann' },
      tipo: { pt: 'Música', en: 'Music' }, conf: 'dev', imgs: [],
      d: { pt: 'Herrmann compôs a música do filme de 1958 e foi o compositor favorito do Hitchcock. No diário de desenvolvimento da trilha, a Microids conta que o compositor do jogo, Juan Miguel Martín, reuniu doze músicos para capturar o estilo dele.\n\nVeja a aba Trilha sonora para a lista completa de faixas.', en: 'Herrmann composed the music for the 1958 film and was Hitchcock\'s favorite composer. In the soundtrack developer diary, Microids says the game\'s composer, Juan Miguel Martín, brought together twelve musicians to capture his style.\n\nSee the Soundtrack tab for the full track list.' },
      fonte: { pt: 'Microids e Wikipédia', en: 'Microids and Wikipedia' } },
    { nome: { pt: 'O universo do Hitchcock e o thriller', en: 'Hitchcock\'s universe and the thriller' },
      tipo: { pt: 'Cinema', en: 'Cinema' }, conf: 'apontada', imgs: [],
      d: { pt: 'Além do Vertigo, a Epic Games Store descreve o jogo como livremente inspirado no universo do Hitchcock, e a Steam diz que ele homenageia as técnicas visuais e de narrativa do gênero thriller. A Wikipédia em inglês o resume como baseado de forma livre nos filmes do diretor, em particular no Vertigo.', en: 'Beyond Vertigo, the Epic Games Store describes the game as freely inspired by Hitchcock\'s universe, and Steam says it pays tribute to the visual and storytelling techniques of the thriller genre. English Wikipedia sums it up as loosely based on the director\'s films, particularly Vertigo.' },
      fonte: { pt: 'Epic Games Store, Steam e Wikipédia', en: 'Epic Games Store, Steam and Wikipedia' } }
  ],
  atividades: [   // tarefas dentro das cenas que valem troféu (descrições dos troféus: PlatPursuit, MetaGame.guide, PSNProfiles)
    { id: 'tarefas-das-cenas', setor: { pt: 'Tarefas', en: 'Tasks' }, status: 'base', img: '',
      t: { pt: 'Tarefas que valem troféu', en: 'Tasks that earn trophies' },
      d: { pt: 'Pequenas tarefas dentro das cenas, sem relação com as sessões de terapia, cada uma com o seu troféu.', en: 'Small tasks inside the scenes, separate from the therapy sessions, each with its own trophy.' },
      legCapa: { pt: '', en: '' },
      corpo: [
        { h: { pt: 'Cuidar de quem está por perto', en: 'Looking after the people around' } },
        { ul: [
          { pt: '<strong>Feed:</strong> encher a tigela do Petronius.', en: '<strong>Feed:</strong> fill Petronius\' bowl.' },
          { pt: '<strong>Blanket:</strong> não deixar a Faye sentir frio.', en: '<strong>Blanket:</strong> do not let Faye get cold.' },
          { pt: '<strong>Host:</strong> garantir que o Ed não fique com sede.', en: '<strong>Host:</strong> make sure Ed does not get thirsty.' },
          { pt: '<strong>Groceries:</strong> guardar as compras rápido e receber os parabéns da mãe.', en: '<strong>Groceries:</strong> store the groceries quickly and get mom\'s congratulations.' }
        ] },
        { h: { pt: 'Mão na massa', en: 'Hands-on' } },
        { ul: [
          { pt: '<strong>Engine:</strong> consertar um carro.', en: '<strong>Engine:</strong> fix a car.' },
          { pt: '<strong>Melody:</strong> ouvir a música da Faye até o fim.', en: '<strong>Melody:</strong> listen to Faye\'s song all the way through.' },
          { pt: '<strong>Restaurant:</strong> jantar no Mamma Louise.', en: '<strong>Restaurant:</strong> dine at Mamma Louise.' },
          { pt: '<strong>Feast:</strong> dar de comer ao Frankie Laine como ele merece.', en: '<strong>Feast:</strong> feed Frankie Laine just like he deserves.' }
        ] },
        { p: { pt: 'As descrições vêm das listas de troféus. O ponto exato de cada tarefa ainda não foi conferido no jogo.', en: 'The descriptions come from the trophy lists. The exact spot of each task has not been checked in the game yet.' } }
      ] }
  ],
  colecionaveis: [
    { nome: { pt: 'Espiões do Capitão Roberts', en: 'Captain Roberts\' spies' }, cat: 'desafio', nota: { pt: 'Troféu Figurines: encontre todos os espiões do Capitão Roberts. É o troféu mais raro da lista e é perdível (veja a aba Perdíveis).', en: 'Figurines trophy: find all of Captain Roberts\' spies. It is the rarest trophy on the list and it is missable (see the Missables tab).' } }
  ],
  missoes: [   // as cinco sessões de terapia do Ed; raridade = taxa da PSN (PS5) segundo o PlatPursuit, em 02/12/2026
    { n: 1, t: { pt: 'Sessão 1: One', en: 'Session 1: One' }, d: { pt: 'Primeira sessão de terapia do Ed. Concluí-la libera o troféu One (ouro), que 64,7% dos jogadores têm.', en: 'Ed\'s first therapy session. Completing it unlocks the One trophy (gold), which 64.7% of players have.' } },
    { n: 2, t: { pt: 'Sessão 2: Two', en: 'Session 2: Two' }, d: { pt: 'Segunda sessão de terapia do Ed. Libera o troféu Two (ouro), com 51,1% dos jogadores.', en: 'Ed\'s second therapy session. Unlocks the Two trophy (gold), held by 51.1% of players.' } },
    { n: 3, t: { pt: 'Sessão 3: Three', en: 'Session 3: Three' }, d: { pt: 'Terceira sessão de terapia do Ed. Libera o troféu Three (ouro), com 48,4% dos jogadores.', en: 'Ed\'s third therapy session. Unlocks the Three trophy (gold), held by 48.4% of players.' } },
    { n: 4, t: { pt: 'Sessão 4: Four', en: 'Session 4: Four' }, d: { pt: 'Quarta sessão de terapia do Ed. Libera o troféu Four (ouro), com 46,6% dos jogadores.', en: 'Ed\'s fourth therapy session. Unlocks the Four trophy (gold), held by 46.6% of players.' } },
    { n: 5, t: { pt: 'Sessão 5: Five', en: 'Session 5: Five' }, d: { pt: 'Quinta e última sessão de terapia do Ed. Libera o troféu Five (ouro), com 45,0% dos jogadores. O troféu Vertigo (ouro, salvar Esther Franklin e Jenny) é outro marco da reta final.', en: 'Ed\'s fifth and last therapy session. Unlocks the Five trophy (gold), held by 45.0% of players. The Vertigo trophy (gold, saving Esther Franklin and Jenny) is another milestone of the final stretch.' } }
  ],
  secoesExtra: ['atividades', 'colecionaveis', 'missoes', 'inspiracoes'],   // abas opcionais ligadas neste jogo
  ocultas: ['modos', 'vozes', 'equipamentos', 'armaduras', 'bestiario', 'mapas', 'dlcs', 'detalhes'],   // abas escondidas do menu
  descoberto: { jogabilidade: 40, roteiro: 30, trofeus: 55, perdiveis: 50 },
  notas: {
    trofeus: { pt: 'Nomes e descrições conferidos em PlatPursuit, MetaGame.guide e PSNProfiles (32 troféus). Nomes no original; descrições traduzidas do inglês. Raridade: taxa da PSN (PS5) segundo o PlatPursuit, em 02/12/2026. O "como fazer" só aparece onde há fonte.', en: 'Names and descriptions checked against PlatPursuit, MetaGame.guide and PSNProfiles (32 trophies). Names in the original; descriptions translated from English. Rarity: PSN rate (PS5) per PlatPursuit, on 02/12/2026. The "how to" only appears where there is a source.' }
  },
  refs: {}
}
