'use strict'

// ═══════════════════════════════════════
// GUIA DESTE ARQUIVO — Subnautica (Unknown Worlds Entertainment, 2018; PS4 em 2018, PS5 em 2021), criado a partir do modelo novo-jogo.js.
// BASE: a lista completa dos 18 troféus (nomes e descrições em PT-BR), o roteiro em 4 etapas e os 3 pontos de atenção estão aqui.
// O que ainda falta: ícones e raridade dos troféus, e o passo a passo detalhado de cada local.
// FONTES: lista PT-BR do Exophase (nomes e descrições, via cópia na imprensa), lista em inglês da PSU (tipos: 1 platina, 9 ouros, 7 pratas, 1 bronze),
//   guia de troféus do Gamepressure (onde cada troféu libera), wiki do jogo (locais, cápsula do tempo, cura), PS Store (datas, modos, 1 jogador),
//   PlatPursuit (dificuldade 4/10, ~35 h). Onde as fontes divergem, o texto diz isso em vez de escolher um lado.
// NÃO CONFERIDO: Exophase, PSNProfiles e PlayStationTrophies bloquearam o acesso automático, então a checagem de perdíveis nesses sites não foi feita.
// NOMES DE ITENS E LOCAIS: ficam em inglês (Seamoth, Cyclops, Alien Containment...). Não achei a lista oficial dos nomes em português.
// Abas escondidas (ocultas) porque o jogo não precisa delas por enquanto: modos, vozes, equipamentos, armaduras, bestiario, personagens, mapas, dlcs, trilha, detalhes.
// Para ligar uma, tire o nome da lista ocultas no fim do arquivo.
// ═══════════════════════════════════════
JOGOS['subnautica'] = {
  atualizado: '2026-12-03',
  img: '',                       // capa: 'imagens/subnautica.jpg'. Vazio = capa colorida com a primeira letra
  abertura: [
    { pt: '<strong>Subnautica</strong> (Unknown Worlds Entertainment) é uma aventura de sobrevivência em mundo aberto submarino: depois de cair num planeta oceânico alienígena, o único caminho é para baixo. A platina tem <strong>18 troféus</strong>, quase todos por marcos da história, e cabe em <strong>uma jogatina</strong>. O cuidado principal é um só: o lançamento do foguete <strong>Neptune</strong> encerra o jogo, então faça tudo o que falta antes dele.', en: '<strong>Subnautica</strong> (Unknown Worlds Entertainment) is an open-world underwater survival adventure: after crash-landing on an alien ocean planet, the only way to go is down. The platinum has <strong>18 trophies</strong>, almost all from story milestones, and fits in <strong>one playthrough</strong>. The main caution is a single one: launching the <strong>Neptune</strong> rocket ends the game, so do everything that is left before it.' }
  ],
  visaoGeral: [
    { h: { pt: 'O jogo em poucas linhas', en: 'The game in a few lines' } },
    { p: { pt: '<strong>Subnautica</strong> é um jogo de exploração e sobrevivência em primeira pessoa. Você cai no oceano de um planeta desconhecido, controla o estoque de oxigênio, procura água e comida e constrói o equipamento para ir cada vez mais fundo, enquanto descobre o que aconteceu com a nave <strong>Aurora</strong> e com o planeta.', en: '<strong>Subnautica</strong> is a first-person exploration and survival game. You land in the ocean of an unknown planet, manage your oxygen supply, look for water and food and build the gear to go deeper and deeper, while you uncover what happened to the ship <strong>Aurora</strong> and to the planet.' } },
    { h: { pt: 'Ficha técnica', en: 'Fact sheet' } },
    { ul: [
      { pt: '<strong>Desenvolvimento:</strong> Unknown Worlds Entertainment. <strong>Direção:</strong> Charlie Cleveland.', en: '<strong>Developer:</strong> Unknown Worlds Entertainment. <strong>Director:</strong> Charlie Cleveland.' },
      { pt: '<strong>Lançamento:</strong> PS4 em 4 de dezembro de 2018 e PS5 em 13 de maio de 2021. Também saiu para Xbox One, Switch e PC.', en: '<strong>Release:</strong> PS4 on December 4, 2018 and PS5 on May 13, 2021. It also came out on Xbox One, Switch and PC.' },
      { pt: '<strong>Modo:</strong> 1 jogador, com suporte a Remote Play. Textos em português do Brasil.', en: '<strong>Mode:</strong> 1 player, with Remote Play support. Text in Brazilian Portuguese.' },
      { pt: '<strong>Troféus:</strong> 18 (1 platina, 9 ouros, 7 pratas e 1 bronze). A platina existe só nas versões de PlayStation.', en: '<strong>Trophies:</strong> 18 (1 platinum, 9 gold, 7 silver and 1 bronze). The platinum exists only on the PlayStation versions.' },
      { pt: '<strong>Dificuldade e tempo:</strong> cerca de 4/10 e uns 35 horas, pelas notas da comunidade. Provisório: confirme no seu ritmo.', en: '<strong>Difficulty and time:</strong> around 4/10 and about 35 hours, from community ratings. Provisional: check against your own pace.' }
    ] },
    { h: { pt: 'O que importa para a platina', en: 'What matters for the platinum' } },
    { ul: [
      { pt: '<strong>Uma jogatina basta.</strong> Nenhum troféu pede combate ou habilidade: todos vêm de marcos, como achar locais, construir coisas e avançar na história.', en: '<strong>One playthrough is enough.</strong> No trophy asks for combat or skill: all of them come from milestones, such as finding places, building things and advancing the story.' },
      { pt: 'Dos 17 troféus além da platina: <strong>7</strong> são de achar locais (quatro instalações alienígenas e três bases Degasi), <strong>4</strong> são de construir (habitat, Seamoth, Cyclops e PRAWN), <strong>4</strong> são de história (Aurora, cura, foguete e cápsula do tempo), 1 é o primeiro mergulho e 1 é chocar e soltar um Cuddlefish.', en: 'Of the 17 trophies besides the platinum, <strong>7</strong> are about finding places (four alien facilities and three Degasi bases), <strong>4</strong> are about building (habitat, Seamoth, Cyclops and PRAWN), <strong>4</strong> are story (Aurora, cure, rocket and time capsule), 1 is the first dive and 1 is hatching and releasing a Cuddlefish.' },
      { pt: '<strong>Ponto sem volta:</strong> lançar o foguete Neptune dá o fim do jogo. Antes de lançar, deixe pronto tudo o que faltar. A cápsula do tempo é implantada nesse mesmo lançamento.', en: '<strong>Point of no return:</strong> launching the Neptune rocket ends the game. Before launching, finish everything that is left. The time capsule is deployed in that same launch.' },
      { pt: 'Nenhuma fonte que consultei marca um troféu como perdível permanente. Três pedem cuidado e estão na aba Perdíveis: a Aurora, o Cuddlefish e o lançamento.', en: 'No source I checked marks a trophy as permanently missable. Three need care and are in the Missables tab: the Aurora, the Cuddlefish and the launch.' },
      { pt: '<strong>Online:</strong> nenhuma fonte aponta troféu que exija conexão. Mas a cápsula do tempo é enviada a um servidor no lançamento, e eu não consegui confirmar se isso afeta o troféu. Na dúvida, lance com o console conectado.', en: '<strong>Online:</strong> no source points to a trophy that needs a connection. But the time capsule is sent to a server at launch, and I could not confirm whether that affects the trophy. When in doubt, launch with the console connected.' }
    ] }
  ],
  modos: [   // aba "Modos de jogo": MESMA estrutura da jogabilidade, para TODOS os jogos. Por modo, repita o trio: título, imagem, texto leve. Troque o "Exemplo:" pelo real
    { h: { pt: 'Exemplo: nome do modo', en: 'Example: mode name' } },
    { img: '', razao: '21 / 9', alt: { pt: 'Exemplo: nome do modo', en: 'Example: mode name' }, leg: { pt: 'Exemplo: legenda da imagem do modo.', en: 'Example: caption for the mode image.' } },
    { p: { pt: 'Exemplo: um ou dois parágrafos curtos dizendo o que muda neste modo. Use <strong>negrito</strong> só no essencial.', en: 'Example: one or two short paragraphs saying what changes in this mode. Use <strong>bold</strong> only for what matters.' } }
  ],
  jogabilidade: [
    { h: { pt: 'Como o jogo funciona', en: 'How the game works' } },
    { p: { pt: 'Você explora um oceano enorme com um estoque limitado de <strong>oxigênio</strong>. O relógio corre para achar água, comida e desenvolver o equipamento que permite ir mais fundo, e a água está cheia de vida, em parte útil e em parte perigosa, com predadores misteriosos.', en: 'You explore a huge ocean with a limited <strong>oxygen</strong> supply. The clock is ticking to find water and food and to develop the gear that lets you go deeper, and the water is full of life, partly useful and partly dangerous, with mysterious predators.' } },
    { ul: [
      { pt: '<strong>Construção:</strong> bases (com o Habitat Builder) e veículos (Seamoth, Cyclops e traje PRAWN). Os projetos vêm de escanear fragmentos e de caixas de dados espalhadas, algumas em bases Degasi, cápsulas salva-vidas e destroços da Aurora.', en: '<strong>Building:</strong> bases (with the Habitat Builder) and vehicles (Seamoth, Cyclops and PRAWN suit). Blueprints come from scanning fragments and from scattered data boxes, some in Degasi bases, lifepods and Aurora wrecks.' },
      { pt: '<strong>PDA e rádio:</strong> o PDA guarda os registros e as transmissões de rádio. Uma delas traz o código para os aposentos do capitão da Aurora, onde está o projeto do foguete.', en: '<strong>PDA and radio:</strong> the PDA keeps the logs and radio transmissions. One of them gives the code to the Aurora captain\'s quarters, where the rocket blueprint is.' }
    ] },
    { h: { pt: 'A Aurora e a radiação', en: 'The Aurora and the radiation' } },
    { p: { pt: 'Alguns dias depois do começo, o núcleo da Aurora explode e a área em volta fica com radiação. Sem o <strong>Traje de Radiação</strong> não dá para chegar perto, e o interior da nave só fica acessível depois da explosão. Sele as brechas do núcleo para a radiação baixar e para liberar o troféu.', en: 'A few days after the start, the Aurora\'s drive core explodes and the area around it fills with radiation. Without the <strong>Radiation Suit</strong> you cannot get close, and the inside of the ship is only accessible after the explosion. Seal the core\'s breaches to bring the radiation down and to unlock the trophy.' } },
    { h: { pt: 'Modos de jogo', en: 'Game modes' } },
    { p: { pt: 'O jogo tem quatro modos: <strong>Survival</strong>, <strong>Freedom</strong>, <strong>Hardcore</strong> e <strong>Creative</strong>, com níveis de dificuldade diferentes (o Hardcore é o mais difícil). Não achei fonte que diga qual deles libera troféus, então confirme no seu jogo. Na dúvida, jogue em Survival.', en: 'The game has four modes: <strong>Survival</strong>, <strong>Freedom</strong>, <strong>Hardcore</strong> and <strong>Creative</strong>, with different difficulty levels (Hardcore is the hardest). I found no source saying which of them unlock trophies, so check in your game. When in doubt, play in Survival.' } }
  ],
  roteiro: [                     // aba "Guia": o roteiro em 4 etapas; status 'base' = rascunho
    { id: 'etapa-1-primeiros-dias', setor: { pt: 'Etapa 1', en: 'Step 1' }, status: 'base', img: '',
      t: { pt: 'Etapa 1: primeiros dias, base e Seamoth', en: 'Step 1: first days, base and Seamoth' },
      d: { pt: 'Três troféus de início: sair da cápsula, construir um módulo de base e o Seamoth.', en: 'Three early trophies: leaving the pod, building a base module and the Seamoth.' },
      legCapa: { pt: '', en: '' },
      corpo: [
        { h: { pt: 'O que fazer', en: 'What to do' } },
        { ul: [
          { pt: '<strong>Molhando Os Pés:</strong> saia da cápsula salva-vidas e mergulhe.', en: '<strong>Getting Your Feet Wet:</strong> leave the lifepod and dive.' },
          { pt: '<strong>Estabelecendo-se Para Uma Longa Estadia:</strong> construa um módulo de base com o Habitat Builder.', en: '<strong>Settling in for the Long Haul:</strong> build a base module with the Habitat Builder.' },
          { pt: '<strong>Propulsão Pessoal:</strong> construa o Seamoth, o submarino pequeno.', en: '<strong>Personal Propulsion:</strong> build the Seamoth, the small submarine.' }
        ] },
        { p: { pt: 'Monte a base antes da explosão da Aurora: depois dela, a área do pouso fica com radiação.', en: 'Set up your base before the Aurora explodes: after that, the landing area is full of radiation.' } }
      ] },
    { id: 'etapa-2-aurora-e-degasi', setor: { pt: 'Etapa 2', en: 'Step 2' }, status: 'base', img: '',
      t: { pt: 'Etapa 2: Aurora e as bases Degasi', en: 'Step 2: Aurora and the Degasi bases' },
      d: { pt: 'Sele o núcleo da Aurora, ache as três bases Degasi e construa o PRAWN e o Cyclops.', en: 'Seal the Aurora\'s core, find the three Degasi bases and build the PRAWN and the Cyclops.' },
      legCapa: { pt: '', en: '' },
      corpo: [
        { h: { pt: 'O que fazer', en: 'What to do' } },
        { ul: [
          { pt: '<strong>Evento de Extinção Evitado:</strong> depois da explosão, entre na Aurora e sele as brechas do núcleo (veja a aba Perdíveis).', en: '<strong>Extinction Event Avoided:</strong> after the explosion, enter the Aurora and seal the core\'s breaches (see the Missables tab).' },
          { pt: '<strong>Três bases Degasi:</strong> Floating Island (Vivendo a Beira-Mar...), Jellyshroom Caves (Siga a Degasi) e Deep Grand Reef (Monstros Marinhos). Em cada uma, pegue os registros (PDAs).', en: '<strong>Three Degasi bases:</strong> Floating Island (Seaside Living...), Jellyshroom Caves (Follow the Degasi) and Deep Grand Reef (Seamonsters). In each one, pick up the logs (PDAs).' },
          { pt: '<strong>Encomendado o P.R.A.W.N e Submarino de 40-Pés Para Um:</strong> construa o PRAWN e o Cyclops. O Cyclops pede materiais raros e algum avanço no jogo.', en: '<strong>Ordered the Prawn and 40-foot Sub For One:</strong> build the PRAWN and the Cyclops. The Cyclops needs rare materials and some progress in the game.' },
          { pt: '<strong>Melhor Amigo do Homem:</strong> comece cedo a procurar o ovo do Cuddlefish, que leva dias para chocar.', en: '<strong>Man\'s Best Friend:</strong> start early on the Cuddlefish egg hunt, which takes days to hatch.' }
        ] }
      ] },
    { id: 'etapa-3-instalacoes-e-cura', setor: { pt: 'Etapa 3', en: 'Step 3' }, status: 'base', img: '',
      t: { pt: 'Etapa 3: instalações alienígenas e a cura', en: 'Step 3: alien facilities and the cure' },
      d: { pt: 'Quatro instalações para achar e a cura da infecção, com os ovos do Sea Emperor.', en: 'Four facilities to find and the cure for the infection, with the Sea Emperor eggs.' },
      legCapa: { pt: '', en: '' },
      corpo: [
        { h: { pt: 'Locais para achar', en: 'Places to find' } },
        { ul: [
          { pt: '<strong>Tecnologias Antigas:</strong> a Quarantine Enforcement Platform, na Mountain Island.', en: '<strong>Ancient Technologies:</strong> the Quarantine Enforcement Platform, on the Mountain Island.' },
          { pt: '<strong>Siga pelo Rio Perdido:</strong> a Disease Research Facility, no Lost River.', en: '<strong>Find the Lost River:</strong> the Disease Research Facility, in the Lost River.' },
          { pt: '<strong>Atividade Térmica:</strong> a Alien Thermal Plant, dentro do Lava Castle.', en: '<strong>Thermal Activity:</strong> the Alien Thermal Plant, inside the Lava Castle.' },
          { pt: '<strong>Quatorze Mil Léguas Submarinas:</strong> a Primary Containment Facility, em Lava Lakes.', en: '<strong>Fourteen Thousand Leagues Under the Sea:</strong> the Primary Containment Facility, in Lava Lakes.' }
        ] },
        { h: { pt: 'A cura (Saudável)', en: 'The cure (Optimal Health)' } },
        { ul: [
          { pt: 'Na Primary Containment Facility, fale com o Sea Emperor Leviathan. Ele pede ajuda para chocar cinco filhotes.', en: 'In the Primary Containment Facility, talk to the Sea Emperor Leviathan. It asks for help hatching five juveniles.' },
          { pt: 'Faça o Hatching Enzyme num fabricador. Pelos guias de jogadores, a receita usa uma Eye Stalk Seed, uma Sea Crown Seed (perto do Moonpool da instalação) e uma amostra de Bulb Bush. Confira a receita no jogo.', en: 'Make the Hatching Enzyme at a fabricator. Per player guides, the recipe uses an Eye Stalk Seed, a Sea Crown Seed (near the facility\'s Moonpool) and a Bulb Bush sample. Check the recipe in the game.' },
          { pt: 'Leve o Hatching Enzyme de volta à instalação. Os ovos chocam, os filhotes soltam a Enzyme 42 e você interage com ela. Assista à cena inteira: o troféu só libera no fim dela.', en: 'Take the Hatching Enzyme back to the facility. The eggs hatch, the juveniles release Enzyme 42 and you interact with it. Watch the whole scene: the trophy only unlocks at the end of it.' }
        ] }
      ] },
    { id: 'etapa-4-foguete', setor: { pt: 'Etapa 4', en: 'Step 4' }, status: 'base', img: '',
      t: { pt: 'Etapa 4: foguete, cápsula do tempo e lançamento', en: 'Step 4: rocket, time capsule and launch' },
      d: { pt: 'Feche tudo o que faltar, monte a cápsula do tempo e lance o Neptune por último.', en: 'Close everything that is left, set up the time capsule and launch the Neptune last.' },
      legCapa: { pt: '', en: '' },
      corpo: [
        { h: { pt: 'O que fazer', en: 'What to do' } },
        { ul: [
          { pt: 'O projeto do foguete está nos aposentos do capitão da Aurora. A Neptune Launch Platform vem primeiro, depois Gantry, Boosters, Fuel Reserve e Cockpit.', en: 'The rocket blueprint is in the Aurora captain\'s quarters. The Neptune Launch Platform comes first, then Gantry, Boosters, Fuel Reserve and Cockpit.' },
          { pt: 'O foguete só lança com a Quarantine Enforcement Platform desativada.', en: 'The rocket only launches with the Quarantine Enforcement Platform disabled.' },
          { pt: '<strong>Deixe Apenas Cápsulas do Tempo:</strong> no Cockpit há o console da cápsula. Ponha ao menos uma mensagem, imagem ou item; a cápsula é implantada quando você lança.', en: '<strong>Leave Only Time Capsules:</strong> the Cockpit has the capsule console. Put in at least one message, image or item; the capsule is deployed when you launch.' },
          { pt: '<strong>Além das Estrelas:</strong> lance o foguete só quando os outros 15 troféus (fora a cápsula, que sai no lançamento) já estiverem prontos.', en: '<strong>Go Among the Stars:</strong> launch the rocket only when the other 15 trophies (besides the capsule, which comes at launch) are already done.' }
        ] },
        { p: { pt: 'A platina libera quando os outros 17 troféus estiverem completos.', en: 'The platinum unlocks once the other 17 trophies are complete.' } }
      ] }
  ],
  mapas: [],
  bestiario: [],
  personagens: [],
  equipamentos: [],
  armaduras: [],
  // Troféus: sem ícone (img) e sem raridade (pct) por enquanto; o site mostra "sem dados" nesses campos.
  // nome PT-BR = lista PT-BR do Exophase; nome EN = lista em inglês. Tipos conferidos em duas fontes (9 ouros, 7 pratas, 1 bronze, 1 platina = 1.335 pontos).
  trofeus: [
    { ex: 'platinum', tipo: 'platina', nome: { pt: 'Troféu de Platina', en: 'Platinum Trophy' }, desc: { pt: 'Colete todos os demais troféus.', en: 'Collect all other trophies.' } },
    { ex: 'getting-your-feet-wet', tipo: 'bronze', nome: { pt: 'Molhando Os Pés', en: 'Getting Your Feet Wet' }, desc: { pt: 'Mergulhe pela primeira vez.', en: 'Dive for the very first time.' },
      como: { pt: 'Libera ao sair da cápsula salva-vidas (Lifepod 5), pela escotilha de baixo ou pulando na água pela de cima.', en: 'Unlocks when you leave the lifepod (Lifepod 5), through the bottom hatch or by jumping into the water through the top one.' } },
    { ex: 'settling-in-for-the-long-haul', tipo: 'prata', nome: { pt: 'Estabelecendo-se Para Uma Longa Estadia', en: 'Settling in for the Long Haul' }, desc: { pt: 'Construa um habitat.', en: 'Build a habitat.' },
      como: { pt: 'Construa um módulo de base com o Habitat Builder. Um guia cita a Hatch (escotilha) como o módulo que libera.', en: 'Build a base module with the Habitat Builder. One guide names the Hatch as the module that unlocks it.' } },
    { ex: 'personal-propulsion', tipo: 'prata', nome: { pt: 'Propulsão Pessoal', en: 'Personal Propulsion' }, desc: { pt: 'Construa um Seamoth.', en: 'Build a Seamoth.' },
      como: { pt: 'Construa o Seamoth, o submarino pequeno de um lugar.', en: 'Build the Seamoth, the small one-seat submarine.' } },
    { ex: 'extinction-event-avoided', tipo: 'ouro', nome: { pt: 'Evento de Extinção Evitado', en: 'Extinction Event Avoided' }, desc: { pt: 'Conserte o reator da Aurora.', en: 'Repair the Aurora reactor.' }, perdivel: 'atencao',
      como: { pt: 'Depois da explosão, entre na Aurora, chegue à sala do núcleo e sele as brechas com o Repair Tool. Libera ao selar a última. Detalhes na aba Perdíveis.', en: 'After the explosion, enter the Aurora, reach the drive room and seal the breaches with the Repair Tool. It unlocks when you seal the last one. Details in the Missables tab.' } },
    { ex: 'seaside-living-with-an-ocean-view', tipo: 'prata', nome: { pt: 'Vivendo a Beira-Mar com Vista Para o Oceano', en: 'Seaside Living with an Ocean View' }, desc: { pt: 'Encontre o habitat da Degasi na ilha flutuante.', en: 'Find the Degasi habitat on the floating island.' },
      como: { pt: 'Vá à Floating Island, ache a base Degasi e pegue os registros (PDAs) de lá. Um guia diz que libera ao pegar o Degasi Voice Log #2 - Storm!', en: 'Go to the Floating Island, find the Degasi base and pick up the logs (PDAs) there. One guide says it unlocks on the Degasi Voice Log #2 - Storm!' } },
    { ex: 'follow-the-degasi', tipo: 'ouro', nome: { pt: 'Siga a Degasi', en: 'Follow the Degasi' }, desc: { pt: 'Encontre o habitat da Degasi nas cavernas de coguléia.', en: 'Find the Degasi habitat in the jellyshroom caves.' },
      como: { pt: 'Ache a base Degasi nas Jellyshroom Caves e pegue os registros (PDAs). Um guia diz que libera ao pegar o registro do Bart Torgal, o log #2 - Stalker Teeth.', en: 'Find the Degasi base in the Jellyshroom Caves and pick up the logs (PDAs). One guide says it unlocks on Bart Torgal\'s log #2 - Stalker Teeth.' } },
    { ex: 'seamonsters', tipo: 'ouro', nome: { pt: 'Monstros Marinhos', en: 'Seamonsters' }, desc: { pt: 'Encontre o habitat da Degasi nas profundezas dos grandes recifes.', en: 'Find the Degasi habitat in the deep grand reef.' },
      como: { pt: 'Ache a base Degasi no Deep Grand Reef e pegue os PDAs de lá. Um guia diz que libera ao pegar o Degasi Voice Log #8 - Risk Taking.', en: 'Find the Degasi base in the Deep Grand Reef and pick up the PDAs there. One guide says it unlocks on the Degasi Voice Log #8 - Risk Taking.' } },
    { ex: 'ordered-the-prawn', tipo: 'prata', nome: { pt: 'Encomendado o P.R.A.W.N', en: 'Ordered the Prawn' }, desc: { pt: 'Construa um Traje P.R.A.W.N.', en: 'Build a prawn suit.' },
      como: { pt: 'Construa o traje mecânico PRAWN (Prawn Suit).', en: 'Build the PRAWN mech suit (Prawn Suit).' } },
    { ex: 'mans-best-friend', tipo: 'prata', nome: { pt: '"Melhor Amigo do Homem"', en: '"Man\'s Best Friend"' }, desc: { pt: 'Incube e devolva ao mar um Peixe Fofo.', en: 'Hatch and release a Cuddlefish.' }, perdivel: 'atencao',
      como: { pt: 'Ache um ovo de Cuddlefish, choque na Alien Containment e solte o bicho fora da base. Só chocar não basta. Detalhes na aba Perdíveis.', en: 'Find a Cuddlefish egg, hatch it in the Alien Containment and release the creature outside the base. Hatching alone is not enough. Details in the Missables tab.' } },
    { ex: 'ancient-technologies', tipo: 'prata', nome: { pt: 'Tecnologias Antigas', en: 'Ancient Technologies' }, desc: { pt: 'Encontre a Plataforma de Execução.', en: 'Find the Enforcement Platform.' },
      como: { pt: 'Vá à Mountain Island e ache a Quarantine Enforcement Platform. Libera ao interagir com o terminal de dados da instalação.', en: 'Go to the Mountain Island and find the Quarantine Enforcement Platform. It unlocks when you interact with the facility\'s data terminal.' } },
    { ex: 'fourty-foot-sub-for-one', tipo: 'prata', nome: { pt: 'Submarino de 40-Pés Para Um', en: '40-foot Sub For One' }, desc: { pt: 'Construa um Cyclops.', en: 'Build a Cyclops.' },
      como: { pt: 'Construa o Cyclops, o submarino grande. Ele pede materiais raros e algum avanço no jogo.', en: 'Build the Cyclops, the big submarine. It needs rare materials and some progress in the game.' } },
    { ex: 'find-the-lost-river', tipo: 'ouro', nome: { pt: 'Siga pelo Rio Perdido', en: 'Find the Lost River' }, desc: { pt: 'Encontre a Instalação de Pesquisa Sobre Doença.', en: 'Find the Disease Research Facility.' },
      como: { pt: 'Entre na Disease Research Facility, no Lost River. Libera ao entrar.', en: 'Enter the Disease Research Facility, in the Lost River. It unlocks when you enter.' } },
    { ex: 'thermal-activity', tipo: 'ouro', nome: { pt: 'Atividade Térmica', en: 'Thermal Activity' }, desc: { pt: 'Encontre a Usina Térmica.', en: 'Find the Thermal Plant.' },
      como: { pt: 'Ache a Alien Thermal Plant, dentro do Lava Castle. Um guia diz que libera ao descer cerca de 1.300 m abaixo do nível do mar.', en: 'Find the Alien Thermal Plant, inside the Lava Castle. One guide says it unlocks once you descend about 1,300 m below sea level.' } },
    { ex: 'fourteen-thousand-leagues-under-the-sea', tipo: 'ouro', nome: { pt: 'Quatorze Mil Léguas Submarinas', en: 'Fourteen Thousand Leagues Under the Sea' }, desc: { pt: 'Encontre a Instalação de Contenção Primária.', en: 'Find the Primary Containment Facility.' },
      como: { pt: 'Ache e entre na Primary Containment Facility, em Lava Lakes. As fontes divergem no ponto exato: uma diz que basta entrar, outra que libera ao achar os ovos do Sea Emperor lá dentro.', en: 'Find and enter the Primary Containment Facility, in Lava Lakes. Sources disagree on the exact point: one says entering is enough, another says it unlocks when you find the Sea Emperor eggs inside.' } },
    { ex: 'optimal-health', tipo: 'ouro', nome: { pt: 'Saudável', en: 'Optimal Health' }, desc: { pt: 'Cure a infecção.', en: 'Cure the infection.' },
      como: { pt: 'Fale com o Sea Emperor, faça o Hatching Enzyme, choque os ovos e interaja com a Enzyme 42. Assista à cena de cura inteira: só ela libera o troféu.', en: 'Talk to the Sea Emperor, make the Hatching Enzyme, hatch the eggs and interact with the Enzyme 42. Watch the whole healing scene: only it unlocks the trophy.' } },
    { ex: 'go-among-the-stars', tipo: 'ouro', nome: { pt: 'Além das Estrelas', en: 'Go Among the Stars' }, desc: { pt: 'Lance o foguete Neptune.', en: 'Launch the Neptune rocket.' }, perdivel: 'atencao',
      como: { pt: 'Ache o projeto, construa o foguete e lance. Só lança com a Quarantine Enforcement Platform desativada. Lançar encerra o jogo: faça o resto antes.', en: 'Find the blueprint, build the rocket and launch. It only launches with the Quarantine Enforcement Platform disabled. Launching ends the game: do the rest first.' } },
    { ex: 'leave-only-time-capsules', tipo: 'ouro', nome: { pt: 'Deixe Apenas Cápsulas do Tempo', en: 'Leave Only Time Capsules' }, desc: { pt: 'Crie e utilize uma cápsula do tempo.', en: 'Create and deploy a time capsule.' }, perdivel: 'atencao',
      como: { pt: 'A cápsula é um componente do Cockpit do foguete, com console próprio. Ponha ao menos uma mensagem, imagem ou item e lance o foguete: ela é implantada no lançamento.', en: 'The capsule is a component of the rocket Cockpit, with its own console. Put in at least one message, image or item and launch the rocket: it is deployed at launch.' },
      dica: { pt: 'A cápsula é enviada a um servidor do jogo. Não consegui confirmar se o troféu depende de conexão, então lance com o console online.', en: 'The capsule is sent to a game server. I could not confirm whether the trophy depends on a connection, so launch with the console online.' } }
  ],
  perdiveis: [
    { cor: 'butter', onde: { pt: 'Aurora · sala do núcleo', en: 'Aurora · core room' },
      t: { pt: 'Evento de Extinção Evitado: o núcleo da Aurora', en: 'Extinction Event Avoided: the Aurora\'s core' },
      d: { pt: 'Selar as brechas do núcleo da Aurora. Não se perde para sempre, mas é fácil de esquecer, e o projeto do foguete está dentro da nave.', en: 'Sealing the Aurora core\'s breaches. It is not lost for good, but it is easy to forget, and the rocket blueprint is inside the ship.' },
      trofeus: ['extinction-event-avoided'],
      passos: [
        { cap: { pt: 'Quando', en: 'When' }, t: { pt: 'Depois que o núcleo explode, alguns dias depois do começo. O interior da Aurora só fica acessível depois da explosão.', en: 'After the core explodes, a few days after the start. The inside of the Aurora is only accessible after the explosion.' } },
        { cap: { pt: 'Leve', en: 'Bring' }, t: { pt: 'O Traje de Radiação e um Repair Tool carregado. O Laser Cutter e o Propulsion Cannon ajudam a abrir caminho, e extintores ajudam nos incêndios.', en: 'The Radiation Suit and a charged Repair Tool. The Laser Cutter and the Propulsion Cannon help clear the way, and fire extinguishers help with fires.' } },
        { cap: { pt: 'Na sala do núcleo', en: 'In the drive room' }, t: { pt: 'Use o Repair Tool nas aberturas com faíscas, sob a água. Relatos de jogadores falam em cerca de 10. O troféu libera ao selar a última.', en: 'Use the Repair Tool on the sparking openings, underwater. Player reports mention around 10. The trophy unlocks when you seal the last one.' } },
        { cap: { pt: 'Por que vigiar', en: 'Why watch it' }, t: { pt: 'Um jogador relata ter chegado ao fim do jogo sem o troféu por nunca ter selado o núcleo. Sem selar, a radiação continua em volta da Aurora.', en: 'One player reports reaching the end of the game without the trophy for never sealing the core. Without sealing it, the radiation stays around the Aurora.' } }
      ],
      fonte: { pt: 'Análise própria.', en: 'Own analysis.' } },
    { cor: 'butter', onde: 'Base · Alien Containment',
      t: { pt: 'Melhor Amigo do Homem: o Cuddlefish', en: 'Man\'s Best Friend: the Cuddlefish' },
      d: { pt: 'Chocar o ovo não basta: o filhote precisa ser solto fora da base. Exige preparo, porque o ovo só choca na Alien Containment.', en: 'Hatching the egg is not enough: the creature must be released outside the base. It needs preparation, because the egg only hatches in the Alien Containment.' },
      trofeus: ['mans-best-friend'],
      passos: [
        { cap: { pt: 'Alien Containment', en: 'Alien Containment' }, t: { pt: 'O projeto vem de caixas de dados em bases Degasi, cápsulas salva-vidas ou destroços da Aurora. Ela só é construída dentro do Multipurpose Room de uma base, e você precisa de uma Hatch para entrar.', en: 'The blueprint comes from data boxes in Degasi bases, lifepods or Aurora wrecks. It can only be built inside a base\'s Multipurpose Room, and you need a Hatch to get in.' } },
        { cap: { pt: 'O ovo', en: 'The egg' }, t: { pt: 'Um guia de ovos lista estes lugares: Lost River Laboratory, a base Degasi do Deep Grand Reef, o sinkhole das Dunes e as cavernas da Mushroom Forest. Vem de uma fonte só, então confirme no jogo.', en: 'An egg guide lists these places: Lost River Laboratory, the Deep Grand Reef Degasi base, the Dunes sinkhole and the Mushroom Forest caves. It comes from a single source, so check in the game.' } },
        { cap: { pt: 'Chocar', en: 'Hatch' }, t: { pt: 'Coloque o ovo na Alien Containment e espere. Leva alguns dias de jogo.', en: 'Put the egg in the Alien Containment and wait. It takes a few in-game days.' } },
        { cap: { pt: 'Soltar', en: 'Release' }, t: { pt: 'Pegue o filhote e solte-o fora da base. Jogadores relatam que chocar vários ovos sem soltar não liberou o troféu.', en: 'Pick up the creature and release it outside the base. Players report that hatching several eggs without releasing did not unlock the trophy.' } }
      ],
      fonte: { pt: 'Análise própria.', en: 'Own analysis.' } },
    { cor: 'butter', onde: { pt: 'Fim do jogo · foguete Neptune', en: 'End of the game · Neptune rocket' },
      t: { pt: 'Além das Estrelas e Cápsula do Tempo: o lançamento', en: 'Go Among the Stars and Time Capsule: the launch' },
      d: { pt: 'Lançar o foguete encerra o jogo e implanta a cápsula do tempo. Deixe tudo pronto antes de lançar.', en: 'Launching the rocket ends the game and deploys the time capsule. Have everything ready before you launch.' },
      trofeus: ['go-among-the-stars', 'leave-only-time-capsules'],
      passos: [
        { cap: { pt: 'Quando', en: 'When' }, t: { pt: 'No fim. O foguete só lança com a Quarantine Enforcement Platform desativada.', en: 'At the end. The rocket only launches with the Quarantine Enforcement Platform disabled.' } },
        { cap: { pt: 'Antes de lançar', en: 'Before launching' }, t: { pt: 'Termine os outros 15 troféus (todos menos a platina, o foguete e a cápsula). A platina só sai depois.', en: 'Finish the other 15 trophies (all but the platinum, the rocket and the capsule). The platinum only comes after.' } },
        { cap: { pt: 'Cápsula do tempo', en: 'Time capsule' }, t: { pt: 'O console fica no Cockpit. A cápsula precisa de ao menos uma mensagem, imagem ou item. Vazia, o status mostra NOT VALID e ela não vale.', en: 'The console is in the Cockpit. The capsule needs at least one message, image or item. Empty, the status shows NOT VALID and it does not count.' } },
        { cap: { pt: 'Os dois juntos', en: 'Both together' }, t: { pt: 'A cápsula é implantada no lançamento. As duas taxas de conclusão têm o mesmo valor numa lista de jogador que consultei, o que sugere que os dois troféus saem juntos.', en: 'The capsule is deployed at launch. The two completion rates have the same value in a player list I checked, which suggests the two trophies come together.' } },
        { cap: { pt: 'Atenção', en: 'Heads-up' }, t: { pt: 'Não consegui confirmar se dá para continuar jogando depois do final a partir de um save antigo. Guarde um save separado antes do lançamento. Também não confirmei se a cápsula exige conexão.', en: 'I could not confirm whether you can keep playing after the ending from an older save. Keep a separate save before launching. I also did not confirm whether the capsule needs a connection.' } }
      ],
      fonte: { pt: 'Análise própria.', en: 'Own analysis.' } }
  ],
  novidades: [
    { id: 'guia-criado', badge: 'novo', data: '2026-12-03', img: '',
      t: { pt: 'Guia criado', en: 'Guide created' }, d: { pt: 'Base do guia do Subnautica no ar: Visão geral, Jogabilidade, Guia, Troféus (os 18) e Perdíveis.', en: 'Subnautica guide base is live: Overview, Gameplay, Guide, Trophies (all 18) and Missables.' }, legCapa: { pt: '', en: '' },
      corpo: [ { h: { pt: 'O que já existe', en: 'What already exists' } }, { p: { pt: 'A lista completa dos 18 troféus com o "como fazer" de cada um, o roteiro em 4 etapas e três pontos de atenção. Ícones, raridade e o passo a passo detalhado de cada local entram nas próximas atualizações.', en: 'The full list of the 18 trophies with the "how to" for each, the 4-step walkthrough and three heads-up points. Icons, rarity and the detailed step by step for each place come in the next updates.' } } ] }
  ],
  trilha: [],
  detalhes: [],
  curiosidades: [
    { t: { pt: 'O Cuddlefish já foi "Cute Fish"', en: 'The Cuddlefish was once "Cute Fish"' }, d: { pt: 'O nome original do bicho era Cute Fish (peixe fofo), mas era só um nome de trabalho. Em português, o troféu mantém o "Peixe Fofo".', en: 'The creature\'s original name was Cute Fish, but it was only a working name. In Portuguese, the trophy keeps "Peixe Fofo".' } },
    { t: { pt: 'O foguete ia voar para a Terra', en: 'The rocket was meant to fly to Earth' }, d: { pt: 'Pelas falas guardadas nos arquivos do jogo, o Neptune ia voar até a Terra com propulsores de "matéria escura". No jogo final, ele usa propulsores de íons e segue para um portal de fase.', en: 'According to the dialogue left in the game files, the Neptune was meant to fly to Earth with "dark matter" thrusters. In the final game, it uses ion boosters and heads to a phasegate.' } },
    { t: { pt: 'Cápsulas do tempo de outros jogadores', en: 'Other players\' time capsules' }, d: { pt: 'A cápsula que você deixa foi pensada para ser achada por outros jogadores no fundo do mar. O jogo pode gerar até 40 cápsulas de outros jogadores, em lugares pré-definidos.', en: 'The capsule you leave was designed to be found by other players on the seabed. The game can spawn up to 40 capsules from other players, in preset locations.' } },
    { t: { pt: 'De graça no PS4 em 2021', en: 'Free on PS4 in 2021' }, d: { pt: 'Entre março e abril de 2021, o jogo foi liberado de graça no PS4 pelo programa Play at Home, da Sony.', en: 'Between March and April 2021, the game was given away free on PS4 through Sony\'s Play at Home program.' } }
  ],
  desenvolvedores: [
    { nome: 'Unknown Worlds Entertainment', cargo: { pt: 'Desenvolvimento e publicação', en: 'Developer and publisher' }, neste: { pt: 'Estúdio que criou e publicou o jogo.', en: 'The studio that created and published the game.' } },
    { nome: 'Charlie Cleveland', cargo: { pt: 'Direção e design', en: 'Director and designer' }, neste: { pt: 'Dirigiu o jogo e assina o design.', en: 'Directed the game and is credited with the design.' } },
    { nome: 'Tom Jubert', cargo: { pt: 'Roteiro', en: 'Writer' }, neste: { pt: 'Escreveu a história.', en: 'Wrote the story.' } },
    { nome: 'Simon Chylinski', cargo: { pt: 'Composição', en: 'Composer' }, neste: { pt: 'Compôs a trilha sonora.', en: 'Composed the soundtrack.' } },
    { nome: 'Hugh Jeremy', cargo: { pt: 'Produção', en: 'Producer' }, neste: { pt: 'Produtor do jogo.', en: 'Producer of the game.' } },
    { nome: 'Cory Strader', cargo: { pt: 'Diretor de arte', en: 'Art director' } },
    { nome: 'Brian Cummings', cargo: { pt: 'Artista', en: 'Artist' } },
    { nome: 'Scott MacDonald', cargo: { pt: 'Programador e artista 3D', en: 'Programmer and 3D artist' } },
    { nome: 'Steven An', cargo: { pt: 'Programador', en: 'Programmer' } },
    { nome: 'Max McGuire', cargo: { pt: 'Programador', en: 'Programmer' } },
    { nome: 'Jonas Bötel', cargo: { pt: 'Programador', en: 'Programmer' } },
  ],
  ocultas: ['modos', 'vozes', 'equipamentos', 'armaduras', 'bestiario', 'personagens', 'mapas', 'dlcs', 'trilha', 'detalhes'],   // abas escondidas do menu
  descoberto: { jogabilidade: 45, roteiro: 40, trofeus: 70, perdiveis: 55 },
  notas: {
    trofeus: { pt: 'Nomes e descrições em português de listas em PT-BR; nomes de itens e locais no original, em inglês. Tipos e quantidade (1 platina, 9 ouros, 7 pratas e 1 bronze) conferidos em mais de uma fonte. Sem ícones nem raridade por enquanto: a taxa da PSN varia muito entre versões e não achei uma fonte única. O "como fazer" é análise própria; onde as fontes divergem, o texto diz.', en: 'Names and descriptions in Portuguese from PT-BR lists; item and place names in the original English. Types and count (1 platinum, 9 gold, 7 silver and 1 bronze) checked against more than one source. No icons or rarity for now: PSN rate varies a lot between versions and I found no single source. The "how to" is own analysis; where sources disagree, the text says so.' },
    perdiveis: { pt: 'Nenhum dos três é perdível permanente confirmado, por isso aparecem como Atenção. Toque no card para abrir o passo a passo. Nomes de itens e locais estão em inglês, como no jogo; no jogo em português o texto pode variar.', en: 'None of the three is a confirmed permanent missable, so they show as Heads-up. Tap a card to open its step by step. Item and place names are in English, as in the game; in the Portuguese game the text may vary.' }
  },
  refs: {}
}
