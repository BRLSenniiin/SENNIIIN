'use strict'

// ══════════════════════════════════════════════════════════════════════════
// GUIA DESTE ARQUIVO — conteúdo do jogo Silent Hill 2 (remake de 2024, PS5 e PC), criado a partir do modelo novo-jogo.js
// Troféus: 44 (1 platina, 3 ouros, 12 pratas, 28 bronzes), todos offline. Os NOMES estão no original em inglês; as descrições em português e em inglês são RESUMOS escritos para este guia, não o texto oficial do PS5.
// Ainda sem % de raridade, EXP e ícones: os troféus aparecem com "sem dados" nesses campos. Para preencher, copie do Exophase/PSNProfiles para pct, exp, rar ('comum' | 'incomum' | 'raro' | 'muito-raro') e img em cada troféu.
// Perdíveis: 18 troféus pedem atenção (6 perdíveis de verdade e o resto depende de fazer tudo na mesma partida). A classificação é minha, a partir das fontes consultadas.
// ATENÇÃO: o conteúdo foi montado a partir de guias públicos e precisa ser conferido jogando. Principais pontos para testar: receitas dos finais (guias divergem sobre foto e carta da Mary), "Inner Sanctum" (perdível ou não), contador de Merciless e Party Like It's 2001.
// Abas sem conteúdo ficam em ocultas, para o visitante não ver "em preparo" no lugar de guia.
// Páginas ligadas em secoesExtra: Comparações, Enigmas, Finais, New Game+, Segredos, Documentos, Simbolismo, Teorias, Rádio, Rabiscos e Comportamentos. Armas = a aba Equipamentos com outro nome (rotulos).
// Enigmas, Finais e Segredos usam o sistema de partes (como o Guia); as demais páginas de texto usam blocos { h, p, ul, destaque, ir }.
// ══════════════════════════════════════════════════════════════════════════
JOGOS['silent-hill-2'] = {
  atualizado: '2026-11-30',
  img: '',                       // capa: 'imagens/silent-hill-2.jpg'. Vazio = capa colorida com a primeira letra
  abertura: [
    { pt: '<strong>Silent Hill 2</strong> (remake de 2024, para PS5 e PC) tem <strong>44 troféus</strong>, com platina, todos offline. A dificuldade é baixa e nenhum troféu depende da dificuldade escolhida, mas muita coisa se perde se você não fizer tudo na mesma partida.',
      en: '<strong>Silent Hill 2</strong> (2024 remake, for PS5 and PC) has <strong>44 trophies</strong>, including a platinum, all offline. Difficulty is low and no trophy depends on the difficulty you choose, but a lot is lost if you do not do everything in the same run.' },
    { pt: 'A platina pede <strong>pelo menos duas partidas</strong>: a primeira para os coletáveis, o combate e três finais, e o <strong>Novo Jogo+</strong> para os outros finais e o jogo limpo. O guia já tem o <strong>roteiro em três etapas</strong>, os <strong>perdíveis</strong> e os <strong>44 troféus</strong>.',
      en: 'The platinum needs <strong>at least two runs</strong>: the first for collectibles, combat and three endings, and <strong>New Game+</strong> for the other endings and the clean run. The guide already has the <strong>three-step roadmap</strong>, the <strong>missables</strong> and the <strong>44 trophies</strong>.' }
  ],
  visaoGeral: [
    { h: { pt: 'O jogo em poucas linhas', en: 'The game in a few lines' } },
    { p: { pt: '<strong>Silent Hill 2</strong> é um jogo de terror psicológico. Você controla o <strong>James Sunderland</strong>, que recebe uma carta da esposa, Mary, morta há três anos, pedindo que ele a encontre em Silent Hill. Esta versão é o <strong>remake de 2024</strong>, feito pela Bloober Team e publicado pela Konami, do jogo original de 2001.', en: '<strong>Silent Hill 2</strong> is a psychological horror game. You control <strong>James Sunderland</strong>, who gets a letter from his wife, Mary, who died three years ago, asking him to find her in Silent Hill. This is the <strong>2024 remake</strong>, made by Bloober Team and published by Konami, of the original 2001 game.' } },
    { h: { pt: 'Ficha técnica', en: 'Fact sheet' } },
    { ul: [
      { pt: '<strong>Desenvolvimento:</strong> Bloober Team. <strong>Publicação:</strong> Konami.', en: '<strong>Developer:</strong> Bloober Team. <strong>Publisher:</strong> Konami.' },
      { pt: '<strong>Lançamento:</strong> 8 de outubro de 2024, para PS5 e PC (a edição Deluxe teve acesso antecipado em 6 de outubro).', en: '<strong>Release:</strong> October 8, 2024, for PS5 and PC (the Deluxe edition had early access on October 6).' },
      { pt: '<strong>Gênero:</strong> terror psicológico e de sobrevivência, só para um jogador.', en: '<strong>Genre:</strong> psychological and survival horror, single-player only.' },
      { pt: '<strong>Troféus:</strong> 44, com platina, todos offline.', en: '<strong>Trophies:</strong> 44, including a platinum, all offline.' }
    ] },
    { h: { pt: 'Como se joga', en: 'How it plays' } },
    { p: { pt: 'Você explora a cidade e os lugares do Outro Mundo, resolve enigmas, junta itens e enfrenta criaturas com armas corpo a corpo e de fogo. A dificuldade de combate e a de enigmas são separadas, e <strong>nenhum troféu depende delas</strong>: dá para fazer tudo no modo mais fácil.', en: 'You explore the town and the Otherworld locations, solve puzzles, gather items and fight creatures with melee and firearms. Combat difficulty and puzzle difficulty are separate, and <strong>no trophy depends on them</strong>: you can do everything on the easiest setting.' } },
    { h: { pt: 'O que importa para a platina', en: 'What matters for the platinum' } },
    { ul: [
      { pt: 'Não há seleção de capítulo nem volta livre depois da história: por isso quase tudo é perdível dentro de cada partida.', en: 'There is no chapter select or free roam after the story, so almost everything is missable within each run.' },
      { pt: 'Os finais não são escolhidos em um menu: dependem de como você joga, do que examina e das moedas, maçãs e ovos que escolhe.', en: 'Endings are not picked from a menu: they depend on how you play, what you examine and the coins, apples and eggs you choose.' },
      { pt: 'O Novo Jogo+ não passa itens, mas libera itens exclusivos para três finais e a motosserra.', en: 'New Game+ carries no items over, but unlocks exclusive items for three endings and the chainsaw.' }
    ] }
  ],
  modos: [   // aba "Modos de jogo": MESMA estrutura da jogabilidade, para TODOS os jogos. Por modo, repita o trio: título, imagem, texto leve. Troque o "Exemplo:" pelo real
    { h: { pt: 'Exemplo: nome do modo', en: 'Example: mode name' } },
    { img: '', razao: '21 / 9', alt: { pt: 'Exemplo: nome do modo', en: 'Example: mode name' }, leg: { pt: 'Exemplo: legenda da imagem do modo.', en: 'Example: caption for the mode image.' } },
    { p: { pt: 'Exemplo: um ou dois parágrafos curtos dizendo o que muda neste modo. Use <strong>negrito</strong> só no essencial.', en: 'Example: one or two short paragraphs saying what changes in this mode. Use <strong>bold</strong> only for what matters.' } }
  ],
  jogabilidade: [
    { h: { pt: 'Saves', en: 'Saves' } },
    { p: { pt: 'Há 10 slots de save manual. Em um jogo cheio de coisas perdíveis, a regra é <strong>salvar em um slot diferente em cada local importante</strong>, girando entre os 10. Assim você pode recarregar se algo escapar.', en: 'There are 10 manual save slots. In a game full of missables, the rule is to <strong>save to a different slot at each main location</strong>, rotating through all 10. That way you can reload if something slips.' } },
    { h: { pt: 'Rádio', en: 'Radio' } },
    { p: { pt: 'O rádio avisa que há inimigos por perto. Dá para desligá-lo no menu de Itens-chave, e o troféu Radio Silence pede terminar o jogo assim.', en: 'The radio warns you when enemies are nearby. You can turn it off in the Key Items menu, and the Radio Silence trophy asks you to finish the game that way.' } },
    { h: { pt: 'Finais', en: 'Endings' } },
    { ul: [
      { pt: 'Primeira partida: Leave, Maria e In Water.', en: 'First run: Leave, Maria and In Water.' },
      { pt: 'Novo Jogo+: Rebirth, Dog e UFO, cada um com itens exclusivos.', en: 'New Game+: Rebirth, Dog and UFO, each with exclusive items.' },
      { pt: 'O remake também tem finais novos (Bliss e Stillness), sem troféu ligado. Eles exigem Novo Jogo+, e o Stillness pede já ter visto o final In Water.', en: 'The remake also has new endings (Bliss and Stillness), with no trophy tied to them. They need New Game+, and Stillness asks you to have already seen the In Water ending.' }
    ] },
    { h: { pt: 'Combate', en: 'Combat' } },
    { p: { pt: 'Os troféus de combate contam mortes por tipo de arma, pisões em inimigos caídos, portas trancadas e janelas quebradas. Quase todos saem de forma natural durante a primeira partida.', en: 'The combat trophies count kills by weapon type, stomps on downed enemies, locked doors and broken windows. Almost all of them come naturally during the first run.' } }
  ],
  roteiro: [                     // aba "Guia": o roteiro em 3 etapas
    { id: 'etapa-1-primeira-partida', setor: { pt: 'Jogatina 1', en: 'Playthrough 1' }, status: 'base', img: '',
      t: { pt: 'Etapa 1: primeira partida', en: 'Step 1: first run' },
      d: { pt: 'Novo Jogo: colete tudo, junte os troféus de progresso e de combate e veja os três finais da primeira partida.', en: 'New Game: collect everything, get the progress and combat trophies and see the three first-run endings.' },
      legCapa: { pt: '', en: '' },
      corpo: [
        { h: { pt: 'O que fazer', en: 'What to do' } },
        { p: { pt: 'Jogue do começo ao fim com calma e <strong>faça saves manuais</strong> em cada local importante, girando entre os 10 slots. Quase tudo que se perde nesta partida se resolve recarregando um save anterior.', en: 'Play from start to finish at a steady pace and <strong>make manual saves</strong> at each main location, rotating through the 10 slots. Almost everything you can miss in this run is fixed by reloading an earlier save.' } },
        { ul: [ { pt: 'Perdíveis do caminho: No Turning Back Now, Let\'s NOT Party!, All Seems in Order, Leftovers, Scourge of Toluca Lake e It\'s Bread.', en: 'Missables along the way: No Turning Back Now, Let\'s NOT Party!, All Seems in Order, Leftovers, Scourge of Toluca Lake and It\'s Bread.' }, { pt: 'Coletáveis na mesma partida: 26 fotos (Pieces Unarranged), 68 memorandos (Archivist) e 26 vislumbres (Echoes).', en: 'Collectibles in the same run: 26 photos (Pieces Unarranged), 68 memos (Archivist) and 26 glimpses (Echoes).' }, { pt: 'Combate: 75 mortes com armas de fogo (No Big Deal), 75 com armas corpo a corpo (Blunt Force Trauma), 50 pisões (Merciless), 50 portas trancadas, 50 janelas e uma morte com cada arma (James of All Trades).', en: 'Combat: 75 firearm kills (No Big Deal), 75 melee kills (Blunt Force Trauma), 50 stomps (Merciless), 50 locked doors, 50 windows and one kill with each weapon (James of All Trades).' }, { pt: 'Desligue o rádio no menu de Itens-chave depois do primeiro inimigo (Radio Silence).', en: 'Turn the radio off in the Key Items menu after the first enemy (Radio Silence).' } ] },
        { h: { pt: 'Os três finais da primeira partida', en: 'The three first-run endings' } },
        { p: { pt: 'Leave, Maria e In Water saem nesta partida. Faça um save manual no último ponto de save antes do trecho final e use-o para ver um final de cada vez. A receita de cada um está na aba Perdíveis (card Finais).', en: 'Leave, Maria and In Water come in this run. Make a manual save at the last save point before the final stretch and use it to see one ending at a time. The recipe for each is in the Missables tab (Endings card).' } },
        { ul: [ { pt: 'Troféus: Making Peace, Vicious Circle e Only Way Out.', en: 'Trophies: Making Peace, Vicious Circle and Only Way Out.' } ] }
      ] },
    { id: 'etapa-2-novo-jogo-mais', setor: { pt: 'Jogatina 2', en: 'Playthrough 2' }, status: 'base', img: '',
      t: { pt: 'Etapa 2: Novo Jogo+', en: 'Step 2: New Game+' },
      d: { pt: 'Finais Rebirth, Dog e UFO, e o jogo limpo: rádio desligado, sem armas à distância e em menos de 10 horas.', en: 'Rebirth, Dog and UFO endings, plus the clean run: radio off, no ranged weapons and under 10 hours.' },
      legCapa: { pt: '', en: '' },
      corpo: [
        { h: { pt: 'O que muda', en: 'What changes' } },
        { p: { pt: 'O Novo Jogo+ não passa itens da partida anterior e libera itens exclusivos para os finais Rebirth, Dog e UFO, além da <strong>motosserra</strong> (troféu Lumberjack), que fica no Silent Hill Ranch. Os coletáveis não são levados.', en: 'New Game+ carries no items over and unlocks exclusive items for the Rebirth, Dog and UFO endings, plus the <strong>chainsaw</strong> (Lumberjack trophy), which sits at Silent Hill Ranch. Collectibles do not carry over.' } },
        { h: { pt: 'O jogo limpo', en: 'The clean run' } },
        { ul: [ { pt: 'Rádio desligado (Radio Silence), sem matar com armas à distância (As Close as You Like) e em menos de 10 horas (Faster Than Fog).', en: 'Radio off (Radio Silence), no ranged kills (As Close as You Like) and under 10 hours (Faster Than Fog).' }, { pt: 'A motosserra deixa tudo bem mais fácil. Termine a partida: I Saw That Town libera ao concluir o Novo Jogo+.', en: 'The chainsaw makes everything much easier. Finish the run: I Saw That Town unlocks when you complete New Game+.' } ] },
        { h: { pt: 'Final Rebirth (Defy Even Death)', en: 'Rebirth ending (Defy Even Death)' } },
        { ul: [ { pt: 'Junte quatro itens: Crimson Ceremony (cemitério de Toluca), White Chrism (varanda da frente da Baldwin Mansion), Obsidian Goblet (Sociedade Histórica) e o livro Lost Memories (achados e perdidos do Lakeview Hotel).', en: 'Collect four items: Crimson Ceremony (Toluca Graveyard), White Chrism (Baldwin Mansion front porch), Obsidian Goblet (Historical Society) and the Lost Memories book (Lakeview Hotel Lost and Found).' }, { pt: 'Termine o jogo normalmente: o final acontece sozinho.', en: 'Finish the game normally: the ending triggers on its own.' } ] },
        { h: { pt: 'Final Dog (The Goodest Boi)', en: 'Dog ending (The Goodest Boi)' } },
        { ul: [ { pt: 'Pegue uma metade da Broken Key na loja de animais (Pet Center, leste de South Vale) e a outra no quintal de uma casa da Katz St.', en: 'Get one half of the Broken Key from the Pet Center (east South Vale) and the other from a backyard on Katz St.' }, { pt: 'Una as duas e use a chave na sala de observação, no terceiro andar do Lakeview Hotel (perto do quarto 312).', en: 'Combine them and use the key on the observation room on the third floor of the Lakeview Hotel (near Room 312).' } ] },
        { h: { pt: 'Final UFO (Tinfoil Hat)', en: 'UFO ending (Tinfoil Hat)' } },
        { ul: [ { pt: 'Pegue a Blue Gem na joalheria (leste de South Vale).', en: 'Get the Blue Gem from the Jewelry Shop (east South Vale).' }, { pt: 'No menu de Itens-chave, investigue a gema nestes quatro lugares, onde ela brilha no ponto certo: terraço do Saul Street Apartments, píer do Rosewater Park (antes de conhecer a Maria), píer perto do Lakeview Hotel (depois de remar) e quarto 312 do hotel.', en: 'In the Key Items menu, investigate the gem at these four places, where it glows at the right spot: Saul Street Apartments rooftop, Rosewater Park pier (before meeting Maria), the pier near the Lakeview Hotel (after rowing) and Room 312 of the hotel.' } ] },
        { h: { pt: 'Ordem sugerida', en: 'Suggested order' } },
        { p: { pt: 'Faça um save antes do quarto 312 e antes do último item do Rebirth. Veja primeiro o UFO e o Dog, e por último o Rebirth. Os finais Leave, Maria e In Water que faltarem também podem ser feitos aqui.', en: 'Save before Room 312 and before the last Rebirth item. See UFO and Dog first, and Rebirth last. Any of the Leave, Maria and In Water endings you are missing can also be done here.' } }
      ] },
    { id: 'etapa-3-limpeza', setor: { pt: 'Limpeza', en: 'Cleanup' }, status: 'base', img: '',
      t: { pt: 'Etapa 3: limpeza (opcional)', en: 'Step 3: cleanup (optional)' },
      d: { pt: 'Uma partida extra para o que ficou faltando.', en: 'An extra run for anything left over.' },
      legCapa: { pt: '', en: '' },
      corpo: [
        { h: { pt: 'O que fazer', en: 'What to do' } },
        { p: { pt: 'Se algo ficou para trás (memorandos, fotos, vislumbres ou algum final), jogue de novo. Esses coletáveis precisam estar completos <strong>na mesma partida</strong>, e não há seleção de capítulo nem volta depois da história.', en: 'If anything was left behind (memos, photos, glimpses or an ending), play again. Those collectibles must be complete <strong>in the same run</strong>, and there is no chapter select or going back after the story.' } },
        { ul: [ { pt: 'Confira o contador de Party Like It\'s 2001 depois de cada final.', en: 'Check the Party Like It\'s 2001 tracker after each ending.' }, { pt: 'Quando todos os outros 43 troféus estiverem feitos, a platina You Made Me Happy libera sozinha.', en: 'When the other 43 trophies are done, the You Made Me Happy platinum unlocks on its own.' } ] }
      ] }
  ],
  mapas: [
    { t: { pt: 'South Vale (geral)', en: 'South Vale (overview)' }, d: { pt: 'Mapa geral da região de South Vale.', en: 'Overview map of the South Vale region.' }, href: '#jogo/silent-hill-2/mapas' },
    { t: { pt: 'South Vale · lado leste', en: 'South Vale · East side' }, d: { pt: 'Mapa externo, obtido em uma cena que não pode ser pulada, depois que o James pega a chave da loja de autopeças.', en: 'Outdoor map, gained in an unskippable cutscene after James gets the Auto Parts key.' }, href: '#jogo/silent-hill-2/mapas' },
    { t: { pt: 'South Vale · lado oeste', en: 'South Vale · West side' }, d: { pt: 'Mapa externo, obtido na mesma cena do lado leste.', en: 'Outdoor map, gained in the same cutscene as the East side.' }, href: '#jogo/silent-hill-2/mapas' },
    { t: { pt: 'Wood Side Apartments', en: 'Wood Side Apartments' }, d: { pt: 'Mapa do prédio, achado dentro do próprio local.', en: 'Building map, found inside the place itself.' }, href: '#jogo/silent-hill-2/mapas' },
    { t: { pt: 'Blue Creek Apartments', en: 'Blue Creek Apartments' }, d: { pt: 'Mapa do prédio, achado dentro do próprio local.', en: 'Building map, found inside the place itself.' }, href: '#jogo/silent-hill-2/mapas' },
    { t: { pt: 'Brookhaven Hospital', en: 'Brookhaven Hospital' }, d: { pt: 'Mapa do hospital, achado dentro do próprio local.', en: 'Hospital map, found inside the place itself.' }, href: '#jogo/silent-hill-2/mapas' },
    { t: { pt: 'Toluca Prison', en: 'Toluca Prison' }, d: { pt: 'Mapa da prisão, achado dentro do próprio local.', en: 'Prison map, found inside the place itself.' }, href: '#jogo/silent-hill-2/mapas' },
    { t: { pt: 'Labirinto (centro)', en: 'Labyrinth (center)' }, d: { pt: 'Começa como uma folha em branco que o James preenche à medida que explora.', en: 'Starts as a blank sheet that James fills in as he explores.' }, href: '#jogo/silent-hill-2/mapas' },
    { t: { pt: 'Lakeview Hotel · jardim', en: 'Lakeview Hotel · garden' }, d: { pt: 'Mapa do jardim do hotel.', en: 'Hotel garden map.' }, href: '#jogo/silent-hill-2/mapas' },
    { t: { pt: 'Lakeview Hotel · prédio principal', en: 'Lakeview Hotel · main building' }, d: { pt: 'Mapa do prédio principal do hotel.', en: 'Main building map of the hotel.' }, href: '#jogo/silent-hill-2/mapas' },
    { t: { pt: 'Lakeview Hotel · subsolo e área de funcionários', en: 'Lakeview Hotel · basement and employee area' }, d: { pt: 'Mapa do subsolo e da área de funcionários do hotel.', en: 'Map of the hotel basement and employee area.' }, href: '#jogo/silent-hill-2/mapas' }
  ],
  bestiario: [
    { id: 'lying-figure', tipo: 'criatura', nome: 'Lying Figure', img: '',
      resumo: { pt: 'Humanoide preso em um casulo de carne, que cospe ácido.', en: 'A humanoid encased in a fleshy cocoon that spits acid.' },
      info: [ { k: 'comportamento', gif: '', itens: [ { pt: 'Rasteja ou cambaleia na sua direção.', en: 'It crawls or stumbles toward you.' }, { pt: 'Cospe ácido pelas aberturas do peito.', en: 'It sprays acid from chest vents.' }, { pt: 'A versão do Outro Mundo tem espinhos e solta uma nuvem de líquido venenoso quando morre.', en: 'The Otherworld version has spikes and releases a cloud of poisonous liquid when it dies.' } ] } ] },
    { id: 'creeper', tipo: 'criatura', nome: 'Creeper', img: '',
      resumo: { pt: 'Pequeno, rápido e parecido com um inseto.', en: 'Small, fast and insect-like.' },
      info: [ { k: 'comportamento', gif: '', itens: [ { pt: 'Tem casca segmentada e pernas finas.', en: 'It has a segmented shell and spindly legs.' }, { pt: 'Corre pelo chão.', en: 'It scuttles across the ground.' } ] } ] },
    { id: 'mannequin', tipo: 'criatura', nome: 'Mannequin', img: '',
      resumo: { pt: 'Criatura sem cabeça, feita de dois pares de pernas femininas coladas e enfaixadas.', en: 'A headless creature made of two pairs of fused female legs wrapped in bandages.' },
      info: [ { k: 'comportamento', gif: '', itens: [ { pt: 'Fica parada no escuro e não aciona o rádio.', en: 'It stays still in the dark and does not trigger the radio.' }, { pt: 'Uma variante mais rápida anda pelas paredes e pelo teto e cai sobre o jogador, e aparece mais adiante no jogo.', en: 'A faster variant crawls along walls and ceilings and drops on the player from above, appearing later in the game.' } ] } ] },
    { id: 'bubble-head-nurse', tipo: 'criatura', nome: 'Bubble Head Nurse', img: '',
      resumo: { pt: 'Figura de uniforme de enfermeira manchado de sangue, com a cabeça inchada e sem rosto.', en: 'A figure in a blood-stained nurse\'s uniform with a swollen, featureless head.' },
      info: [ { k: 'comportamento', gif: '', itens: [ { pt: 'Avança cambaleando e golpeia com um cano enferrujado ou uma faca.', en: 'It lurches forward, swinging a rusty pipe or knife.' } ] } ] },
    { id: 'mandarin', tipo: 'criatura', nome: 'Mandarin', img: '',
      resumo: { pt: 'Criatura magra e parecida com um inseto, que fica pendurada sob grades.', en: 'An emaciated, insect-like creature that hangs beneath grates.' },
      info: [ { k: 'comportamento', gif: '', itens: [ { pt: 'Fica sob pisos ou tetos de grade e estica braços longos para cima.', en: 'It hangs beneath grated floors or ceilings and reaches upward with long arms.' }, { pt: 'Aparece só no Outro Mundo.', en: 'It appears only in the Otherworld.' } ] } ] },
    { id: 'flesh-lip', tipo: 'criatura', nome: 'Flesh Lip', img: '', locais: ['Brookhaven Hospital'],
      resumo: { pt: 'Chefe: criatura magra pendurada em uma estrutura de metal, com lábios inchados.', en: 'Boss: an emaciated creature hanging from a metal frame, with swollen lips.' },
      info: [ { k: 'comportamento', gif: '', itens: [ { pt: 'Balança para a frente para atacar.', en: 'It swings forward to attack.' }, { pt: 'Tem rosto sem traços e lábios inchados que tremem.', en: 'It has a featureless face and swollen, twitching lips.' } ] } ] },
    { id: 'abstract-daddy', tipo: 'criatura', nome: 'Abstract Daddy', img: '',
      resumo: { pt: 'Chefe: massa de carne presa a uma estrutura parecida com uma cama.', en: 'Boss: a fleshy mass bound to a bed-like frame.' },
      info: [ { k: 'comportamento', gif: '', itens: [ { pt: 'Formas humanas sem rosto, fundidas, formam o corpo.', en: 'Fused, faceless human forms make up its body.' }, { pt: 'Move-se em direção ao jogador com espasmos.', en: 'It moves toward the player with jerky spasms.' } ] } ] },
    { id: 'pyramid-head', tipo: 'criatura', nome: 'Pyramid Head', img: '',
      resumo: { pt: 'Chefe: figura imensa com roupa de carrasco e um grande capacete de pirâmide enferrujado.', en: 'Boss: a towering figure in an executioner\'s outfit with a large rusted pyramid helmet.' },
      info: [ { k: 'comportamento', gif: '', itens: [ { pt: 'Arrasta uma lâmina ou lança pesada pelo chão.', en: 'He drags a heavy blade or spear across the floor.' }, { pt: 'O Lakeview Hotel tem uma luta contra dois Pyramid Heads (troféu Obsolete).', en: 'The Lakeview Hotel has a fight against two Pyramid Heads (Obsolete trophy).' } ] } ] },
    { id: 'mary-boss', tipo: 'criatura', nome: 'Mary', img: '',
      resumo: { pt: 'Chefe final: versão deformada da Mary.', en: 'Final boss: a twisted version of Mary.' },
      info: [ { k: 'comportamento', gif: '', itens: [ { pt: 'Os movimentos alternam entre súplica e ataques rápidos.', en: 'Her movements shift between pleading and rapid attacks.' }, { pt: 'O final depende de como você jogou até aqui. Veja Comportamentos.', en: 'The ending depends on how you played up to here. See Behaviors.' } ] } ] }
  ],
  personagens: [
    { id: 'james', nome: 'James Sunderland', funcao: { pt: 'Protagonista', en: 'Protagonist' }, img: '',
      resumo: { pt: 'O viúvo que recebe uma carta da esposa falecida, Mary, e vai a Silent Hill.', en: 'The widower who gets a letter from his late wife, Mary, and goes to Silent Hill.' },
      tags: [ { pt: 'Você joga com ele', en: 'You play as him' } ], descricao: { pt: 'James Sunderland é o personagem que você controla. A saúde dele, o que ele examina e como se comporta mudam o final.', en: 'James Sunderland is the character you control. His health, what he examines and how he behaves change the ending.' },
      jogo: [ { rot: { pt: 'Papel', en: 'Role' }, v: { pt: 'Personagem jogável.', en: 'Playable character.' } } ] },
    { id: 'maria', nome: 'Maria', funcao: { pt: 'Mulher misteriosa', en: 'Mysterious woman' }, img: '',
      resumo: { pt: 'Parece a Mary e acompanha o James. É peça central nos finais.', en: 'She looks like Mary and accompanies James. She is central to the endings.' },
      tags: [ { pt: 'Troféu: Uncanny', en: 'Trophy: Uncanny' }, { pt: 'Final Maria', en: 'Maria ending' } ], descricao: { pt: 'Maria aparece cedo na história (troféu Uncanny). O tempo que você passa com ela e o dano que ela leva pesam nos finais Maria, Leave e In Water.', en: 'Maria appears early in the story (Uncanny trophy). The time you spend with her and the damage she takes weigh on the Maria, Leave and In Water endings.' },
      jogo: [ { rot: { pt: 'Papel', en: 'Role' }, v: { pt: 'Acompanhante em partes do jogo.', en: 'Companion in parts of the game.' } } ] },
    { id: 'angela', nome: 'Angela Orosco', funcao: { pt: 'Personagem encontrada na cidade', en: 'Character met in town' }, img: '',
      resumo: { pt: 'Uma jovem que o James encontra. A faca dela, no inventário, pesa no final In Water.', en: 'A young woman James meets. Her knife, in the inventory, weighs on the In Water ending.' },
      tags: [ { pt: 'Angela\'s Knife', en: 'Angela\'s Knife' } ], descricao: { pt: 'Angela Orosco é uma das pessoas que o James encontra. A Angela\'s Knife fica no seu inventário depois do Blue Creek Apartments, e examiná-la várias vezes empurra para o final In Water.', en: 'Angela Orosco is one of the people James meets. Angela\'s Knife enters your inventory after Blue Creek Apartments, and examining it several times pushes toward the In Water ending.' },
      jogo: [ { rot: { pt: 'Papel', en: 'Role' }, v: { pt: 'Encontrada na história.', en: 'Met during the story.' } } ] },
    { id: 'eddie', nome: 'Eddie Dombrowski', funcao: { pt: 'Personagem encontrado na cidade', en: 'Character met in town' }, img: '',
      resumo: { pt: 'Um dos moradores que o James encontra. Matá-lo vale o troféu A Human Being.', en: 'One of the people James meets. Killing him earns the A Human Being trophy.' },
      tags: [ { pt: 'Troféu: A Human Being', en: 'Trophy: A Human Being' } ], descricao: { pt: 'Eddie Dombrowski está ligado ao troféu A Human Being, que libera pela história.', en: 'Eddie Dombrowski is tied to the A Human Being trophy, which unlocks through the story.' },
      jogo: [ { rot: { pt: 'Papel', en: 'Role' }, v: { pt: 'Encontrado na história.', en: 'Met during the story.' } } ] },
    { id: 'pyramid-head', nome: 'Pyramid Head', funcao: { pt: 'Criatura', en: 'Creature' }, img: '',
      resumo: { pt: 'A figura que persegue o James. A primeira luta com ele conta para os finais.', en: 'The figure that stalks James. The first fight with him counts toward the endings.' },
      tags: [ { pt: 'Troféu: Obsolete', en: 'Trophy: Obsolete' } ], descricao: { pt: 'No Lakeview Hotel há uma luta contra dois Pyramid Heads (troféu Obsolete). Na primeira luta contra ele, fugir ou causar o máximo de dano muda o rumo dos finais Leave e In Water.', en: 'At the Lakeview Hotel there is a fight against two Pyramid Heads (Obsolete trophy). In your first fight against him, running away or dealing as much damage as possible shifts the Leave and In Water endings.' },
      jogo: [ { rot: { pt: 'Papel', en: 'Role' }, v: { pt: 'Inimigo e chefe.', en: 'Enemy and boss.' } } ] },
    { id: 'mary', nome: 'Mary', funcao: { pt: 'Esposa do James', en: 'James\'s wife' }, img: '',
      resumo: { pt: 'A mulher cuja carta leva o James a Silent Hill.', en: 'The woman whose letter brings James to Silent Hill.' },
      tags: [ { pt: 'Carta e foto', en: 'Letter and photo' } ], descricao: { pt: 'A carta e a foto da Mary ficam no inventário. Examinar esses itens e ouvir a conversa dela no corredor do Lakeview Hotel entram na lógica dos finais.', en: 'Mary\'s letter and photo stay in the inventory. Examining those items and listening to her conversation in the Lakeview Hotel corridor feed the ending logic.' },
      jogo: [ { rot: { pt: 'Papel', en: 'Role' }, v: { pt: 'Presente nas lembranças.', en: 'Present in memories.' } } ] },
    { id: 'laura', nome: 'Laura', funcao: { pt: 'Menina de Silent Hill', en: 'Girl in Silent Hill' }, img: '',
      resumo: { pt: 'Uma menina que o James encontra e que conhecia a Mary.', en: 'A girl James meets who knew Mary.' },
      tags: [ { pt: 'Lakeview Hotel', en: 'Lakeview Hotel' } ], descricao: { pt: 'Laura é uma criança que o James encontra em Silent Hill e que conheceu a Mary. O Laura\'s Letter é um dos memorandos do Lakeview Hotel.', en: 'Laura is a child James meets in Silent Hill who knew Mary. Laura\'s Letter is one of the Lakeview Hotel memos.' },
      jogo: [ { rot: { pt: 'Papel', en: 'Role' }, v: { pt: 'Personagem encontrada na história.', en: 'Character met during the story.' } } ] }
  ],
  equipamentos: [
    { cat: 'melee', nome: 'Wooden Plank', nota: { pt: 'Recebida automaticamente em uma cena, ao encontrar o primeiro monstro. Arma improvisada, com pregos.', en: 'Received automatically in a cutscene when meeting the first monster. An improvised weapon with nails.' } },
    { cat: 'melee', nome: 'Steel Pipe', nota: { pt: 'Recebida automaticamente em uma cena, ao fugir de monstros na Katz St., no oeste de South Vale. Substitui a tábua; tem cerca de 90 cm.', en: 'Received automatically in a cutscene while escaping monsters on Katz St. in West South Vale. Replaces the plank; about 3 feet long.' } },
    { cat: 'ranged', nome: 'Handgun', municao: 'Handgun Ammo', cap: 10, nota: { pt: 'Wood Side Apartments, dentro do carrinho de compras vermelho no apartamento 217. Pistola semiautomática leve: fácil de usar, mas com pouco poder de parada.', en: 'Wood Side Apartments, inside the red shopping cart in Apartment 217. A light semi-automatic pistol: easy to use but little stopping power.' } },
    { cat: 'ranged', nome: 'Shotgun', municao: 'Shotgun Shells', cap: 6, nota: { pt: 'Brookhaven Hospital, no armário aberto do vestiário feminino do 2º andar. Espingarda de ação por bombeamento, com disparo amplo: forte, mas pouco prática.', en: 'Brookhaven Hospital, in the open locker in the 2F Women\'s Locker Room. Pump-action with a wide blast: powerful but not very handy.' } },
    { cat: 'ranged', nome: 'Hunting Rifle', municao: 'Rifle Rounds', cap: 4, nota: { pt: 'Toluca Prison, no armário trancado da Armaria (exige a Armory Key). Rifle de longo alcance e grosso calibre: recarga lenta, mas cada tiro é forte.', en: 'Toluca Prison, in the locked cabinet in the Armory (requires the Armory Key). Long-range, high-caliber: slow to reload but each shot is powerful.' } },
    { cat: 'melee', nome: 'Chainsaw', nota: { pt: 'Só no New Game+. Silent Hill Ranch, presa em uma pilha de troncos em frente à placa do rancho. Movida a gasolina, com poder de ataque extremamente alto. Vale o troféu Lumberjack.', en: 'New Game+ only. Silent Hill Ranch, stuck on a pile of logs opposite the ranch sign. Gas-powered with extremely high attack power. Worth the Lumberjack trophy.' } }
  ],
  armaduras: [],
  perdiveis: [
    { cor: 'rose', onde: { pt: 'Início da partida', en: 'Start of the game' },
      t: { pt: 'No Turning Back Now: a estrada do começo', en: 'No Turning Back Now: the road at the start' },
      d: { pt: 'Logo depois de sair do banheiro, ande pela estrada até o James desistir. É a primeira coisa perdível do jogo.', en: 'Right after leaving the bathroom, walk down the road until James gives up. It is the first missable of the game.' },
      trofeus: ['no-turning-back-now'],
      passos: [
        { cap: { pt: 'Quando', en: 'When' }, t: { pt: 'Logo no começo, depois de sair do banheiro.', en: 'Right at the start, after leaving the bathroom.' } },
        { cap: { pt: 'O que fazer', en: 'What to do' }, t: { pt: 'Siga pela estrada à frente e continue andando até o James dar meia-volta sozinho.', en: 'Take the road ahead and keep walking until James turns back on his own.' } },
        { cap: { pt: 'Por que importa', en: 'Why it matters' }, t: { pt: 'Passada essa parte da história, o troféu só volta em uma nova partida.', en: 'Once you move past that part of the story, the trophy only comes back in a new run.' } }
      ] },
    { cor: 'rose', onde: 'Wood Side Apartments',
      t: { pt: 'Let\'s NOT Party!: os balões', en: 'Let\'s NOT Party!: the balloons' },
      d: { pt: 'Acerte todos os balões do Wood Side Apartments. O troféu se perde ao sair do prédio.', en: 'Shoot all the balloons in Wood Side Apartments. The trophy is lost when you leave the building.' },
      trofeus: ['lets-not-party'],
      passos: [
        { cap: { pt: 'O que fazer', en: 'What to do' }, t: { pt: 'Acerte todos os balões do Wood Side Apartments antes de sair do prédio.', en: 'Shoot all the balloons in Wood Side Apartments before you leave the building.' } },
        { cap: { pt: 'Proteção', en: 'Safety net' }, t: { pt: 'Faça um save manual antes de sair do prédio. Se algo escapar, você recarrega esse save.', en: 'Make a manual save before leaving the building. If anything slips, reload that save.' } }
      ] },
    { cor: 'rose', onde: { pt: 'Oeste de South Vale · Jacks Inn', en: 'West South Vale · Jacks Inn' },
      t: { pt: 'All Seems in Order: o quarto 106', en: 'All Seems in Order: Room 106' },
      d: { pt: 'O segredo do quarto 106 só pode ser descoberto na volta ao local, à noite, depois do Brookhaven Hospital.', en: 'The Room 106 secret can only be discovered when you return to the place at night, after Brookhaven Hospital.' },
      trofeus: ['all-seems-in-order'],
      passos: [
        { cap: { pt: 'Quando', en: 'When' }, t: { pt: 'Depois de sair do Brookhaven Hospital, quando a história leva você de volta a essa área, à noite.', en: 'After leaving Brookhaven Hospital, when the story takes you back to this area at night.' } },
        { cap: { pt: 'O que fazer', en: 'What to do' }, t: { pt: 'Volte ao quarto 106 do Jacks Inn e interaja com o símbolo revelado atrás do papel de parede rasgado.', en: 'Go back to Room 106 at Jacks Inn and interact with the symbol revealed behind the torn wallpaper.' } },
        { cap: { pt: 'Por que importa', en: 'Why it matters' }, t: { pt: 'Na primeira visita ao quarto não dá para pegar o troféu, e o guia de referência o descreve como perdível se você não voltar.', en: 'You cannot get the trophy on your first visit to the room, and the reference guide describes it as missable if you do not come back.' } },
        { cap: { pt: 'Proteção', en: 'Safety net' }, t: { pt: 'Faça um save manual antes de sair dessa parte da história.', en: 'Make a manual save before leaving that part of the story.' } }
      ] },
    { cor: 'rose', onde: 'South Vale · Pete\'s Bowl-O-Rama',
      t: { pt: 'Leftovers: a pizza do boliche', en: 'Leftovers: the bowling-alley pizza' },
      d: { pt: 'Encontre a pizza no Pete\'s Bowl-O-Rama, no oeste de South Vale, enquanto passa por ali.', en: 'Find the pizza in Pete\'s Bowl-O-Rama, in West South Vale, while you are there.' },
      trofeus: ['leftovers'],
      passos: [
        { cap: { pt: 'Onde', en: 'Where' }, t: { pt: 'Pete\'s Bowl-O-Rama, no oeste de South Vale.', en: 'Pete\'s Bowl-O-Rama, in West South Vale.' } },
        { cap: { pt: 'Proteção', en: 'Safety net' }, t: { pt: 'Faça um save manual antes de sair do local.', en: 'Make a manual save before you leave.' } }
      ] },
    { cor: 'butter', onde: { pt: 'Labirinto · nível inundado', en: 'Labyrinth · flooded level' },
      t: { pt: 'Inner Sanctum: o quarto Dele', en: 'Inner Sanctum: His room' },
      d: { pt: 'No nível inundado do Labirinto, entre no quarto "Dele". Não está claro se é perdível; trate como se fosse.', en: 'On the Labyrinth\'s flooded level, enter His room. It is unclear whether it is missable; treat it as if it were.' },
      trofeus: ['inner-sanctum'],
      passos: [
        { cap: { pt: 'O que fazer', en: 'What to do' }, t: { pt: 'Entre no quarto "Dele" no nível inundado do Labirinto.', en: 'Enter His room on the Labyrinth\'s flooded level.' } },
        { cap: { pt: 'Proteção', en: 'Safety net' }, t: { pt: 'Faça um save manual antes de sair desse trecho.', en: 'Make a manual save before leaving this stretch.' } }
      ] },
    { cor: 'rose', onde: { pt: 'Lago Toluca', en: 'Toluca Lake' },
      t: { pt: 'Scourge of Toluca Lake: 10 minutos no barco', en: 'Scourge of Toluca Lake: 10 minutes in the boat' },
      d: { pt: 'Enquanto rema pelo Lago Toluca, deixe o controle parado por 10 minutos. Só dá para fazer nessa travessia.', en: 'While rowing across Toluca Lake, leave the controller untouched for 10 minutes. You can only do it during that crossing.' },
      trofeus: ['scourge-of-toluca-lake'],
      passos: [
        { cap: { pt: 'O que fazer', en: 'What to do' }, t: { pt: 'Na travessia de barco, ponha o controle de lado e espere 10 minutos.', en: 'During the boat crossing, set the controller down and wait 10 minutes.' } },
        { cap: { pt: 'Cuidado', en: 'Careful' }, t: { pt: 'Faça isso na travessia de cada partida em que quiser o troféu; se terminar a travessia antes, o troféu fica para outra partida.', en: 'Do it during the crossing of each run in which you want the trophy; if you finish the crossing first, the trophy waits for another run.' } }
      ] },
    { cor: 'rose', onde: { pt: 'Lakeview Hotel · cozinha', en: 'Lakeview Hotel · kitchen' },
      t: { pt: 'It\'s Bread: a prateleira de pão', en: 'It\'s Bread: the bread shelf' },
      d: { pt: 'Na cozinha da área de funcionários do Lakeview Hotel, interaja com a prateleira de pão antes de sair do hotel.', en: 'In the Lakeview Hotel employee-area kitchen, interact with the bread shelf before you leave the hotel.' },
      trofeus: ['its-bread'],
      passos: [
        { cap: { pt: 'Onde', en: 'Where' }, t: { pt: 'Cozinha da área de funcionários do Lakeview Hotel.', en: 'Employee-area kitchen of the Lakeview Hotel.' } },
        { cap: { pt: 'Proteção', en: 'Safety net' }, t: { pt: 'Faça um save manual antes de sair do hotel.', en: 'Make a manual save before leaving the hotel.' } }
      ] },
    { cor: 'butter', onde: { pt: 'Toda a partida · coletáveis', en: 'Whole playthrough · collectibles' },
      t: { pt: 'Fotos, memorandos e vislumbres: tudo na mesma partida', en: 'Photos, memos and glimpses: all in the same run' },
      d: { pt: 'São 120 coletáveis (26 fotos, 68 memorandos e 26 vislumbres). Cada troféu exige todos na mesma jogatina, e não há seleção de capítulo nem volta depois da história.', en: 'There are 120 collectibles (26 photos, 68 memos and 26 glimpses). Each trophy needs all of them in the same run, and there is no chapter select or going back after the story.' },
      trofeus: ['pieces-unarranged', 'archivist', 'echoes'],
      passos: [
        { cap: { pt: 'Totais', en: 'Totals' }, t: { pt: '26 Strange Photos, 68 Memos e 26 Glimpses of the Past.', en: '26 Strange Photos, 68 Memos and 26 Glimpses of the Past.' } },
        { cap: { pt: 'Regra de ouro', en: 'Golden rule' }, t: { pt: 'Não dá para voltar a uma área depois de sair dela, e o progresso dos coletáveis não passa para o Novo Jogo+. Se perder um, recarregue o save mais próximo.', en: 'You cannot return to an area once you leave it, and collectible progress does not carry over to New Game+. If you miss one, reload the nearest save.' } },
        { cap: { pt: 'Saves', en: 'Saves' }, t: { pt: 'Use um slot de save manual diferente em cada ponto de save. São 10 slots, então vale girar entre eles.', en: 'Use a different manual save slot at each save point. There are 10 slots, so rotate through them.' } },
        { cap: { pt: 'Memorandos', en: 'Memos' }, t: { pt: 'Faça na primeira partida: no Novo Jogo+ um memorando muda, então o mais seguro é um jogo novo.', en: 'Do it in the first run: in New Game+ one memo changes, so a fresh game is the safest.' } },
        { cap: { pt: 'Fotos e vislumbres', en: 'Photos and glimpses' }, t: { pt: 'Podem ser feitos no Novo Jogo ou no Novo Jogo+.', en: 'They can be done on New Game or New Game+.' } },
        { cap: { pt: 'Dica de visão', en: 'Sight tip' }, t: { pt: 'O modo de alto contraste destaca memorandos e fotos, mas não os vislumbres, que são os mais difíceis de achar.', en: 'High Contrast mode highlights memos and photos, but not the glimpses, which are the hardest to find.' } }
      ] },
    { cor: 'butter', onde: { pt: 'Finais', en: 'Endings' },
      t: { pt: 'Os finais: cada um com sua receita', en: 'The endings: each with its own recipe' },
      d: { pt: 'O jogo não pergunta qual final você quer: ele depende de como você joga e do que examina. Leave, Maria e In Water saem na primeira partida; Rebirth, Dog e UFO exigem o Novo Jogo+.', en: 'The game never asks which ending you want: it depends on how you play and what you examine. Leave, Maria and In Water come in the first run; Rebirth, Dog and UFO need New Game+.' },
      trofeus: ['making-peace', 'vicious-circle', 'only-way-out', 'party-like-its-2001'],
      passos: [
        { cap: { pt: 'Antes de tudo', en: 'First of all' }, t: { pt: 'Faça um save manual perto do fim, antes do trecho final do jogo, e recarregue-o para ver os três finais da primeira partida.', en: 'Make a manual save near the end, before the final stretch of the game, and reload it to see the three first-run endings.' } },
        { cap: { pt: 'Leave', en: 'Leave' }, t: { pt: 'Cure o James sempre que puder, escolha a Snake Coin, use a Rotten Apple no quebra-cabeça do espelho do Lakeview Hotel e passe pela porta com o Rust-Colored Egg. Ouça a conversa inteira com a Mary no corredor, passe o mínimo de tempo com a Maria, não use a Angela\'s Knife no inventário e evite matar inimigos quando der.', en: 'Heal James whenever you can, pick the Snake Coin, use the Rotten Apple in the Lakeview Hotel mirror puzzle and go through the door with the Rust-Colored Egg. Listen to the full conversation with Mary in the corridor, spend as little time with Maria as possible, do not use Angela\'s Knife in the inventory and avoid killing enemies when you can.' }, sub: [ { pt: 'Não está claro se examinar a foto e a carta da Mary ajuda ou atrapalha. Se o final não vier, recarregue o save e teste o outro caminho.', en: 'It is unclear whether examining Mary\'s photo and letter helps or hurts. If the ending does not come, reload your save and try the other way.' } ] },
        { cap: { pt: 'In Water', en: 'In Water' }, t: { pt: 'Jogue agressivo e deixe o James com pouca vida por bastante tempo. Escolha a Man Coin, use a Rotten Apple no espelho, passe pela porta com o Rust-Colored Egg e ouça a conversa inteira com a Mary no corredor. Interaja várias vezes com a Angela\'s Knife no inventário e passe o mínimo de tempo com a Maria.', en: 'Play aggressively and leave James at low health for long stretches. Pick the Man Coin, use the Rotten Apple on the mirror, go through the door with the Rust-Colored Egg and listen to the full conversation with Mary in the corridor. Interact with Angela\'s Knife in your inventory several times and spend as little time with Maria as possible.' } },
        { cap: { pt: 'Maria', en: 'Maria' }, t: { pt: 'Fique com a Maria e proteja-a para ela levar o mínimo de dano. Escolha a Woman Coin, use a Ripe Apple no espelho e passe pela porta com o Scarlet Egg. Veja como ela está no hospital e no Labirinto, e ouça as conversas opcionais com ela no oeste de South Vale. Não examine a foto e a carta da Mary nem ouça a conversa do corredor.', en: 'Stay with Maria and protect her so she takes minimal damage. Pick the Woman Coin, use the Ripe Apple on the mirror and go through the door with the Scarlet Egg. Check on her in the hospital and in the Labyrinth, and listen to her optional conversations in West South Vale. Do not examine Mary\'s photo and letter or listen to the corridor conversation.' } },
        { cap: { pt: 'Party Like It\'s 2001', en: 'Party Like It\'s 2001' }, t: { pt: 'Confira o contador do troféu depois de cada final: ele pode travar em 4 de 5. Os itens e passos do Rebirth, Dog e UFO estão no roteiro (Etapa 2).', en: 'Check the trophy tracker after each ending: it can stall at 4 out of 5. The Rebirth, Dog and UFO items and steps are in the roadmap (Step 2).' } }
      ] },
    { cor: 'butter', onde: { pt: 'Estilo de jogo', en: 'Playstyle' },
      t: { pt: 'Rádio, armas e tempo: o que não pode misturar', en: 'Radio, weapons and time: what cannot be mixed' },
      d: { pt: 'Alguns troféus pedem estilos de jogo opostos. Divida em duas partidas: armas e coletáveis na primeira, jogo limpo e rápido no Novo Jogo+.', en: 'Some trophies ask for opposite play styles. Split them across two runs: guns and collectibles in the first, clean and fast play in New Game+.' },
      trofeus: ['radio-silence', 'james-of-all-trades', 'as-close-as-you-like', 'faster-than-fog', 'no-big-deal'],
      passos: [
        { cap: { pt: 'Rádio desligado', en: 'Radio off' }, t: { pt: 'Desligue o rádio no menu de Itens-chave logo depois do primeiro encontro com um inimigo. Se esquecer, refaça no Novo Jogo+.', en: 'Turn the radio off in the Key Items menu right after the first enemy encounter. If you forget, redo it in New Game+.' } },
        { cap: { pt: 'Armas de fogo', en: 'Firearms' }, t: { pt: 'No Big Deal (75 mortes com armas de fogo) e James of All Trades (uma morte com cada arma) são da primeira partida. As Close as You Like é o oposto: nenhuma morte por arma à distância.', en: 'No Big Deal (75 firearm kills) and James of All Trades (one kill with each weapon) belong to the first run. As Close as You Like is the opposite: no ranged kills at all.' } },
        { cap: { pt: 'Novo Jogo+', en: 'New Game+' }, t: { pt: 'Junte Radio Silence, As Close as You Like e Faster Than Fog na mesma partida de Novo Jogo+, com a motosserra e os enigmas já resolvidos.', en: 'Combine Radio Silence, As Close as You Like and Faster Than Fog in the same New Game+ run, with the chainsaw and the puzzles already solved.' } },
        { cap: { pt: 'Faster Than Fog', en: 'Faster Than Fog' }, t: { pt: 'O contador de tempo teve um problema, corrigido na atualização 1.06 do jogo. Mantenha o jogo atualizado.', en: 'The timer had a bug that was fixed in game update 1.06. Keep the game updated.' } }
      ] }
  ],
  novidades: [
    { id: 'guia-criado', badge: 'novo', data: '2026-11-30', img: '',
      t: { pt: 'Guia do Silent Hill 2 criado', en: 'Silent Hill 2 guide created' },
      d: { pt: 'A base do guia está no ar: visão geral, roteiro em 3 etapas, perdíveis e os 44 troféus.', en: 'The base of the guide is up: overview, a 3-step roadmap, missables and the 44 trophies.' },
      legCapa: { pt: '', en: '' },
      corpo: [ { h: { pt: 'O que já existe', en: 'What already exists' } }, { ul: [ { pt: 'Visão geral e jogabilidade.', en: 'Overview and gameplay.' }, { pt: 'Roteiro em três etapas e perdíveis.', en: 'Three-step roadmap and missables.' }, { pt: 'Lista dos 44 troféus e seis personagens.', en: 'The 44-trophy list and six characters.' } ] } ] },
    { id: 'paginas-novas', badge: 'novo', data: '2026-12-01', img: '',
      t: { pt: 'Novas páginas no guia do Silent Hill 2', en: 'New pages in the Silent Hill 2 guide' },
      d: { pt: 'Entraram Finais, Enigmas, Bestiário, Armas, Mapas, Segredos, Documentos, Rádio e outras páginas.', en: 'Endings, Puzzles, Bestiary, Weapons, Maps, Secrets, Documents, Radio and other pages were added.' },
      legCapa: { pt: '', en: '' },
      corpo: [ { h: { pt: 'O que entrou', en: 'What was added' } }, { ul: [ { pt: 'Finais (os 8, com o passo a passo), Enigmas, New Game+ e Comportamentos.', en: 'Endings (all 8, with steps), Puzzles, New Game+ and Behaviors.' }, { pt: 'Bestiário, Armas, Mapas, Personagens e Curiosidades.', en: 'Bestiary, Weapons, Maps, Characters and Trivia.' }, { pt: 'Segredos, Documentos, Simbolismo, Teorias, Rádio, Rabiscos e Comparações.', en: 'Secrets, Documents, Symbolism, Theories, Radio, Scribbles and Comparisons.' } ] } ] }
  ],
  comparacoes: [
    { h: { pt: 'Remake × original', en: 'Remake vs original' } },
    { p: { pt: 'O <strong>Silent Hill 2</strong> original saiu em 2001, no PS2, pela Konami. O remake de 2024 foi feito pela <strong>Bloober Team</strong> e reconstrói o jogo do zero: a história e o clima são os mesmos, o que muda é a forma de jogar e de explorar.', en: 'The original <strong>Silent Hill 2</strong> came out in 2001 on PS2, from Konami. The 2024 remake was made by <strong>Bloober Team</strong> and rebuilds the game from scratch: the story and mood are the same, what changes is how you play and explore.' } },
    { h: { pt: 'O que mudou', en: 'What changed' } },
    { ul: [ { pt: '<strong>Visual:</strong> tudo refeito do zero, com gráficos modernos.', en: '<strong>Visuals:</strong> everything rebuilt from the ground up with modern graphics.' }, { pt: '<strong>Câmera:</strong> as câmeras fixas deram lugar a uma câmera em terceira pessoa, atrás do ombro.', en: '<strong>Camera:</strong> fixed cameras gave way to a third-person, over-the-shoulder camera.' }, { pt: '<strong>Combate:</strong> o James ganhou ações novas, como desviar de ataques corpo a corpo e mirar com a arma.', en: '<strong>Combat:</strong> James gained new actions, such as dodging melee attacks and aiming his weapon.' }, { pt: '<strong>Inimigos:</strong> os ataques ficaram mais variados, e os encontros foram trocados e colocados em outros lugares.', en: '<strong>Enemies:</strong> attacks are more varied, and encounters were swapped and moved to other places.' }, { pt: '<strong>Enigmas:</strong> alguns do original foram alterados e vários são novos. A dificuldade dos enigmas é separada da dificuldade de combate.', en: '<strong>Puzzles:</strong> some from the original were changed and several are new. Puzzle difficulty is separate from combat difficulty.' }, { pt: '<strong>Cidade:</strong> foi expandida com áreas novas, e prédios que eram inacessíveis agora podem ser explorados. Lugares como o Wood Side Apartments e o Blue Creek Apartments têm layouts bem redesenhados.', en: '<strong>Town:</strong> it was expanded with new areas, and buildings that were closed off can now be explored. Places like Wood Side Apartments and Blue Creek Apartments have heavily redesigned layouts.' }, { pt: '<strong>Elenco:</strong> Luke Roberts faz o James e Salóme Gunnarsdóttir faz a Mary e a Maria, com captura de performance.', en: '<strong>Cast:</strong> Luke Roberts plays James and Salóme Gunnarsdóttir plays Mary and Maria, with performance capture.' }, { pt: '<strong>Música:</strong> a trilha original foi refeita, com faixas novas, e o compositor Akira Yamaoka voltou.', en: '<strong>Music:</strong> the original soundtrack was remade, with new tracks, and composer Akira Yamaoka returned.' }, { pt: '<strong>Diálogos:</strong> alguns trechos mudaram para dar mais nuance às cenas.', en: '<strong>Dialogue:</strong> some lines changed to add nuance to scenes.' }, { pt: '<strong>Interface:</strong> cada elemento pode ser ligado ou desligado, e há um filtro opcional para um visual mais próximo do original.', en: '<strong>Interface:</strong> every element can be toggled, and an optional filter gives a look closer to the original.' }, { pt: '<strong>Rádio:</strong> o chiado não mostra mais de que lado os inimigos vêm. Veja a página Rádio.', en: '<strong>Radio:</strong> the static no longer shows which side enemies come from. See the Radio page.' }, { pt: '<strong>Finais:</strong> são oito, contra os seis do original: os dois novos são Bliss e Stillness. Veja a página Finais.', en: '<strong>Endings:</strong> there are eight, against the original six: the two new ones are Bliss and Stillness. See the Endings page.' }, { pt: '<strong>Duração:</strong> antes do lançamento, falava-se em cerca de 16 a 18 horas por partida, contra 8 a 10 do original.', en: '<strong>Length:</strong> before launch, a run was reported at about 16 to 18 hours, against 8 to 10 for the original.' } ] },
    { h: { pt: 'O que continua igual', en: 'What stays the same' } },
    { p: { pt: 'A história de James, Mary, Maria, Angela, Eddie e Laura, a cidade coberta de névoa, o Pyramid Head e o tom do jogo seguem os do original.', en: 'The story of James, Mary, Maria, Angela, Eddie and Laura, the fog-covered town, Pyramid Head and the tone of the game follow the original.' } },
    { destaque: { pt: 'Estas informações vêm de anúncios e matérias da época do lançamento. Os números, como a duração, variam de jogador para jogador: confira jogando.', en: 'This comes from announcements and articles from around launch. Numbers, like length, vary by player: check them by playing.' } }
  ],
  ngmais: [
    { h: { pt: 'Como liberar', en: 'How to unlock' } },
    { p: { pt: 'Termine uma partida e libere pelo menos um final. No menu principal, escolha <strong>Novo Jogo</strong> e troque o <strong>Modo de jogo</strong> de Padrão para <strong>New Game+</strong>. O próprio jogo descreve o modo como acesso a itens adicionais, modos gráficos e finais.', en: 'Finish a run and unlock at least one ending. On the main menu, choose <strong>New Game</strong> and switch the <strong>Game Mode</strong> from Default to <strong>New Game+</strong>. The game itself describes the mode as access to additional items, graphic modes and endings.' } },
    { h: { pt: 'O que não passa para a nova partida', en: 'What does not carry over' } },
    { ul: [ { pt: 'Armas e recursos: você começa do zero.', en: 'Weapons and resources: you start fresh.' }, { pt: 'Coletáveis: memorandos, vislumbres e fotos estranhas precisam ser achados de novo na mesma partida para valer os troféus.', en: 'Collectibles: memos, glimpses and strange photos must be found again in the same run for their trophies.' } ] },
    { h: { pt: 'O que o New Game+ traz', en: 'What New Game+ adds' } },
    { ul: [ { pt: '<strong>Motosserra:</strong> fica no Silent Hill Ranch, presa em uma pilha de troncos em frente à placa do rancho. Vale o troféu Lumberjack.', en: '<strong>Chainsaw:</strong> at Silent Hill Ranch, stuck in a pile of logs opposite the ranch sign. Worth the Lumberjack trophy.' }, { pt: '<strong>Itens dos finais Rebirth, Dog e UFO:</strong> Crimson Ceremony, White Chrism, Obsidian Goblet, Lost Memories, as duas metades da Broken Key e a Blue Gem. Veja a página Finais.', en: '<strong>Items for the Rebirth, Dog and UFO endings:</strong> Crimson Ceremony, White Chrism, Obsidian Goblet, Lost Memories, the two halves of the Broken Key and the Blue Gem. See the Endings page.' }, { pt: '<strong>Itens dos finais novos:</strong> um cofre do Pete\'s Bowl-O-Rama e um baú no jardim do Brookhaven Hospital (Bliss) e a Key of Sorrow (Stillness).', en: '<strong>Items for the new endings:</strong> a safe at Pete\'s Bowl-O-Rama and a chest in the Brookhaven Hospital garden (Bliss) and the Key of Sorrow (Stillness).' }, { pt: '<strong>Extras:</strong> modos gráficos, filtros e máscaras (como a da Mira, a cachorra, e uma de caixa de pizza do Pyramid Head).', en: '<strong>Extras:</strong> graphic modes, filters and masks (like the Mira the Dog mask and a Pyramid Head pizza box mask).' } ] },
    { h: { pt: 'Troféus', en: 'Trophies' } },
    { ul: [ { pt: 'Só saem no New Game+: Lumberjack, Defy Even Death (Rebirth), The Goodest Boi (Dog), Tinfoil Hat (UFO) e I Saw That Town (terminar o New Game+).', en: 'Only in New Game+: Lumberjack, Defy Even Death (Rebirth), The Goodest Boi (Dog), Tinfoil Hat (UFO) and I Saw That Town (finish New Game+).' }, { pt: 'Fáceis de juntar aqui: Radio Silence, As Close as You Like e Faster Than Fog.', en: 'Easy to combine here: Radio Silence, As Close as You Like and Faster Than Fog.' } ] },
    { ir: 'roteiro', t: { pt: 'Ver o roteiro em 3 etapas →', en: 'See the 3-step roadmap →' } },
    { ir: 'finais', t: { pt: 'Ver todos os finais →', en: 'See all endings →' } }
  ],
  documentos: [
    { h: { pt: 'Memorandos (Memos)', en: 'Memos' } },
    { p: { pt: 'O jogo tem <strong>68 memorandos</strong>. Eles não têm marcação no mapa nem pista no cenário: você acha explorando. No inventário, a aba Memos agrupa o que você já pegou pelo local onde foi encontrado. Pegar todos, na mesma partida, vale o troféu <strong>Archivist</strong>.', en: 'The game has <strong>68 memos</strong>. They have no map markers or cues in the environment: you find them by exploring. In the inventory, the Memos tab groups what you have collected by where you found it. Collecting all of them in the same run earns the <strong>Archivist</strong> trophy.' } },
    { h: { pt: 'Quantos há em cada lugar', en: 'How many in each place' } },
    { ul: [ { pt: 'Leste de South Vale: 18', en: 'East South Vale: 18' }, { pt: 'Wood Side Apartments: 3', en: 'Wood Side Apartments: 3' }, { pt: 'Oeste de South Vale: 3', en: 'West South Vale: 3' }, { pt: 'Brookhaven Hospital: 24', en: 'Brookhaven Hospital: 24' }, { pt: 'Toluca Prison: 9', en: 'Toluca Prison: 9' }, { pt: 'Lakeview Hotel: 11', en: 'Lakeview Hotel: 11' } ] },
    { h: { pt: 'Alguns exemplos', en: 'Some examples' } },
    { ul: [ { pt: 'Flower Shop Message e Old Map: leste de South Vale.', en: 'Flower Shop Message and Old Map: East South Vale.' }, { pt: 'Reception Desk Note: oeste de South Vale.', en: 'Reception Desk Note: West South Vale.' }, { pt: 'Administration Note: Wood Side Apartments.', en: 'Administration Note: Wood Side Apartments.' }, { pt: 'Key Locker Note e The Procedure: Brookhaven Hospital.', en: 'Key Locker Note and The Procedure: Brookhaven Hospital.' }, { pt: 'Gun Cabinet Notice, Guard\'s Letter, Prisoner\'s Letter e Confession: Toluca Prison.', en: 'Gun Cabinet Notice, Guard\'s Letter, Prisoner\'s Letter and Confession: Toluca Prison.' }, { pt: 'Laura\'s Letter: Lakeview Hotel.', en: 'Laura\'s Letter: Lakeview Hotel.' } ] },
    { h: { pt: 'Documentos do inventário', en: 'Inventory documents' } },
    { p: { pt: 'Além dos memorandos, o James guarda objetos pessoais que o jogo acompanha: a <strong>carta da Mary</strong> (Mary\'s Letter), a <strong>foto da Mary</strong> (Mary\'s Photo) e o <strong>lenço</strong> (Handkerchief). Quantas vezes você os examina pesa nos finais.', en: 'Besides memos, James carries personal items that the game keeps track of: <strong>Mary\'s Letter</strong>, <strong>Mary\'s Photo</strong> and the <strong>Handkerchief</strong>. How often you examine them weighs on the endings.' } },
    { ir: 'comportamentos', t: { pt: 'Ver Comportamentos →', en: 'See Behaviors →' } }
  ],
  simbolismo: [
    { destaque: { pt: '<strong>Spoilers.</strong> Esta página fala da história do jogo.', en: '<strong>Spoilers.</strong> This page discusses the story of the game.' } },
    { destaque: { pt: 'O que está aqui são <strong>leituras e interpretações</strong> comuns entre fãs e críticos. O jogo quase nunca confirma o significado dos símbolos.', en: 'What is here are <strong>readings and interpretations</strong> common among fans and critics. The game almost never confirms what its symbols mean.' } },
    { h: { pt: 'A cidade como espelho', en: 'The town as a mirror' } },
    { p: { pt: 'Silent Hill é lida como um lugar que responde à culpa de quem entra nele. Por isso cada pessoa encontra monstros e lugares diferentes, e a névoa e o ferrugem cobrem tudo. O que o James vê diz mais sobre ele do que sobre a cidade.', en: 'Silent Hill is read as a place that answers the guilt of whoever enters it. That is why each person meets different monsters and places, and fog and rust cover everything. What James sees says more about him than about the town.' } },
    { h: { pt: 'Criaturas', en: 'Creatures' } },
    { ul: [ { pt: '<strong>Pyramid Head:</strong> costuma ser lido como o carrasco que o James espera, uma forma de punição que ele acha que merece.', en: '<strong>Pyramid Head:</strong> usually read as the executioner James expects, a punishment he feels he deserves.' }, { pt: '<strong>Abstract Daddy:</strong> ligado à Angela e ao que ela viveu dentro de casa. Ele é visto como o pai dela transformado em monstro.', en: '<strong>Abstract Daddy:</strong> tied to Angela and what she lived through at home. He is seen as her father turned into a monster.' }, { pt: '<strong>Lying Figure:</strong> o corpo preso e contorcido é lido como dor e confinamento, ecoando o sofrimento de uma pessoa doente em uma cama.', en: '<strong>Lying Figure:</strong> the bound, twisted body is read as pain and confinement, echoing the suffering of a sick person in bed.' }, { pt: '<strong>Mannequin e Bubble Head Nurse:</strong> corpos femininos distorcidos que muitos leem como a frustração e o desejo reprimidos do James.', en: '<strong>Mannequin and Bubble Head Nurse:</strong> distorted female bodies that many read as James\'s frustration and repressed desire.' } ] },
    { h: { pt: 'Mary e Maria', en: 'Mary and Maria' } },
    { p: { pt: 'Maria aparece como uma versão mais ousada e saudável da Mary, que o James conheceu doente. Muitos leem a Maria como a mulher que ele gostaria que a Mary tivesse sido e o convite do jogo para que ele fuja da verdade.', en: 'Maria appears as a bolder, healthier version of Mary, whom James knew sick. Many read Maria as the woman he wishes Mary had been and the game\'s invitation for him to run from the truth.' } },
    { h: { pt: 'Objetos e detalhes', en: 'Objects and details' } },
    { ul: [ { pt: '<strong>Rádio:</strong> o chiado como uma voz de aviso que o James não consegue desligar da cabeça. Veja a página Rádio.', en: '<strong>Radio:</strong> the static as a warning voice James cannot switch off in his head. See the Radio page.' }, { pt: '<strong>Espelhos:</strong> o enigma do espelho do Lakeview Hotel pede uma maçã, e a escolha pesa no final. Veja Enigmas e Finais.', en: '<strong>Mirrors:</strong> the Lakeview Hotel mirror puzzle asks for an apple, and the choice weighs on the ending. See Puzzles and Endings.' }, { pt: '<strong>Cadáveres:</strong> muitos corpos pelo caminho se parecem com o James ou vestem a jaqueta dele. Veja Segredos.', en: '<strong>Corpses:</strong> many bodies along the way look like James or wear his jacket. See Secrets.' } ] },
    { ir: 'teorias', t: { pt: 'Ver Teorias →', en: 'See Theories →' } }
  ],
  teorias: [
    { destaque: { pt: '<strong>Spoilers.</strong> Esta página fala da história do jogo.', en: '<strong>Spoilers.</strong> This page discusses the story of the game.' } },
    { destaque: { pt: '<strong>Teorias não são fatos.</strong> São explicações possíveis para o que o jogo deixa em aberto.', en: '<strong>Theories are not facts.</strong> They are possible explanations for what the game leaves open.' } },
    { h: { pt: 'Silent Hill é um purgatório', en: 'Silent Hill is purgatory' } },
    { p: { pt: 'Segundo essa teoria, as pessoas que chegam à cidade estão presas entre a vida e a morte, cada uma com seu castigo. Ela se apoia nos cadáveres que se parecem com o James e nas mensagens ocultas que mencionam tempo e repetição. Veja Segredos.', en: 'According to this theory, people who reach the town are stuck between life and death, each with a punishment of their own. It leans on the corpses that look like James and the hidden messages about time and repetition. See Secrets.' } },
    { h: { pt: 'A cidade é a mente do James', en: 'The town is James\'s mind' } },
    { p: { pt: 'Aqui os monstros e lugares são projeções dele. A Maria seria uma criação do próprio James, e a carta, algo que ele escreveu ou imaginou. O jogo não confirma nem nega isso.', en: 'Here the monsters and places are projections of him. Maria would be James\'s own creation, and the letter something he wrote or imagined. The game neither confirms nor denies this.' } },
    { h: { pt: 'Os finais como a mesma história', en: 'The endings as one story' } },
    { p: { pt: 'Alguns jogadores leem os finais como respostas ao mesmo ponto: aceitar a verdade (Leave), fugir dela (Maria) ou desistir (In Water). Os finais de brincadeira, Dog e UFO, ficam fora dessa leitura.', en: 'Some players read the endings as answers to the same point: accepting the truth (Leave), running from it (Maria) or giving up (In Water). The joke endings, Dog and UFO, sit outside that reading.' } },
    { h: { pt: 'As mensagens ocultas do remake', en: 'The remake\'s hidden messages' } },
    { p: { pt: 'As mensagens decodificadas por jogadores (como "why did you do it James?" em uma TV) alimentam a ideia de que a cidade acusa o James o tempo todo. Veja Segredos.', en: 'Messages decoded by players (such as "why did you do it James?" on a TV) feed the idea that the town accuses James constantly. See Secrets.' } },
    { ir: 'simbolismo', t: { pt: 'Ver Simbolismo →', en: 'See Symbolism →' } }
  ],
  radio: [
    { h: { pt: 'Para que serve', en: 'What it is for' } },
    { p: { pt: 'O James encontra um rádio no começo do jogo. Ele <strong>chia quando há inimigos por perto</strong> e, de vez em quando, capta transmissões. É útil na névoa e antes de abrir portas.', en: 'James finds a radio at the start of the game. It <strong>hisses when enemies are nearby</strong> and now and then picks up transmissions. It is useful in the fog and before opening doors.' } },
    { h: { pt: 'O que mudou no remake', en: 'What changed in the remake' } },
    { ul: [ { pt: 'O chiado <strong>não mostra de que lado</strong> os inimigos vêm, ao contrário do original.', en: 'The static <strong>does not show which side</strong> enemies come from, unlike the original.' }, { pt: 'Com a câmera atrás do ombro, as ameaças ficam mais fáceis de ver, então o rádio pesa menos.', en: 'With the over-the-shoulder camera, threats are easier to see, so the radio matters less.' }, { pt: 'O Mannequin parado no escuro não aciona o rádio.', en: 'The Mannequin standing still in the dark does not trigger the radio.' } ] },
    { h: { pt: 'Como desligar', en: 'How to turn it off' } },
    { ul: [ { pt: 'Abra o rádio na aba de itens do inventário e interaja com ele.', en: 'Open the radio in the inventory item tab and interact with it.' }, { pt: 'Para o troféu <strong>Radio Silence</strong>, desligue logo depois de pegar o rádio e termine o jogo assim.', en: 'For the <strong>Radio Silence</strong> trophy, turn it off right after getting it and finish the game that way.' } ] },
    { h: { pt: 'Acessibilidade', en: 'Accessibility' } },
    { p: { pt: 'Em Pausa, Acessibilidade, Áudio, ligue o <strong>Indicador de estado do rádio</strong> para ver o chiado na tela. Ajuda quem tem dificuldade de ouvir ou joga em silêncio.', en: 'In Pause, Accessibility, Audio, turn on the <strong>Radio State Indicator</strong> to see the static on screen. It helps players who are hard of hearing or playing quietly.' } },
    { destaque: { pt: 'No original, desligar o rádio só deixava o jogo mais difícil e não tinha troféu. Não está claro se desligar o rádio no remake corta os avisos de inimigos; teste no seu jogo.', en: 'In the original, turning the radio off only made the game harder and had no trophy. It is unclear whether turning the radio off in the remake cuts enemy warnings; test it in your game.' } },
    { ir: 'perdiveis', t: { pt: 'Ver o card de estilo de jogo nos Perdíveis →', en: 'See the play-style card in Missables →' } }
  ],
  rabiscos: [
    { destaque: { pt: '<strong>Rabiscos aqui significa as marcações e anotações à mão do James</strong>: o que ele desenha nos mapas e o que fica registrado como nota. Se você queria dizer outra coisa, é só avisar.', en: '<strong>Scribbles here means James\'s hand-drawn marks and notes</strong>: what he draws on maps and what gets recorded as a note. If you meant something else, just say so.' } },
    { h: { pt: 'Os mapas do James', en: 'James\'s maps' } },
    { ul: [ { pt: 'Cada área tem um mapa, quase sempre achado dentro do próprio lugar, em itens como quadros de aviso, revistas e murais.', en: 'Each area has a map, almost always found inside the place itself, on things like notice boards, magazines and bulletin boards.' }, { pt: 'Os dois mapas externos de South Vale vêm de uma cena que não pode ser pulada, depois que o James pega a chave da loja de autopeças.', en: 'The two outdoor South Vale maps come from an unskippable cutscene after James gets the Auto Parts key.' }, { pt: 'O mapa do Labirinto começa como uma <strong>folha em branco</strong>, que o James vai preenchendo à medida que explora.', en: 'The Labyrinth map starts as a <strong>blank sheet</strong>, which James fills in as he explores.' } ] },
    { h: { pt: 'Marcas no mapa', en: 'Marks on the map' } },
    { p: { pt: 'No original, o James marcava o mapa em vermelho: linhas contínuas para portas trancadas, setas para portas abertas, linhas onduladas para passagens bloqueadas, quadrados para pontos de save e símbolos para pontos de interesse. O remake mantém a ideia de um mapa anotado pelo James, mas confira no jogo se as formas são as mesmas.', en: 'In the original, James marked the map in red: solid lines for locked doors, arrows for unlocked doors, squiggly lines for blocked paths, squares for save points and symbols for points of interest. The remake keeps the idea of a map annotated by James, but check in the game whether the shapes are the same.' } },
    { h: { pt: 'Anotações escritas', en: 'Written notes' } },
    { ul: [ { pt: 'O James registra documentos e anotações importantes no inventário, incluindo charadas de enigmas. Os códigos achados ficam salvos ali. Veja Documentos.', en: 'James records important documents and notes in the inventory, including puzzle riddles. Codes you find stay saved there. See Documents.' }, { pt: 'Há mapas e anotações como objetos do cenário, como o mapa manchado de sangue no Neely\'s Bar. Veja Segredos.', en: 'There are maps and notes as scene objects, like the bloodstained map at Neely\'s Bar. See Secrets.' } ] },
    { ir: 'mapas', t: { pt: 'Ver Mapas →', en: 'See Maps →' } }
  ],
  comportamentos: [
    { p: { pt: 'O jogo <strong>não oferece escolhas na tela</strong>. O final depende de como você joga e do que faz, e tudo isso é contado em segundo plano. Estes são os comportamentos que importam.', en: 'The game <strong>offers no on-screen choices</strong>. The ending depends on how you play and what you do, and it is all tracked in the background. These are the behaviors that guides point out as relevant.' } },
    { h: { pt: 'O que o jogo acompanha', en: 'What the game tracks' } },
    { ul: [ { pt: '<strong>Saúde do James:</strong> curar-se sempre que possível ou deixá-lo ferido por muito tempo.', en: '<strong>James\'s health:</strong> healing whenever possible or leaving him hurt for long stretches.' }, { pt: '<strong>A Maria:</strong> ver como ela está no Brookhaven Hospital e no Labirinto, e se ela leva dano quando está com você.', en: '<strong>Maria:</strong> checking on her at Brookhaven Hospital and in the Labyrinth, and whether she takes damage while with you.' }, { pt: '<strong>A moeda:</strong> qual moeda você escolhe como solução do enigma das moedas.', en: '<strong>The coin:</strong> which coin you pick as the coin puzzle solution.' }, { pt: '<strong>Itens do inventário:</strong> quantas vezes você interage com a Angela\'s Knife, a foto da Mary, a carta da Mary e o lenço.', en: '<strong>Inventory items:</strong> how often you interact with Angela\'s Knife, Mary\'s Photo, Mary\'s Letter and the Handkerchief.' }, { pt: '<strong>A conversa do leito:</strong> se você ouve a conversa inteira antes do chefe final.', en: '<strong>The sickbed conversation:</strong> whether you listen to all of it before the final boss.' } ] },
    { h: { pt: 'Como isso aponta para cada final', en: 'How that points to each ending' } },
    { ul: [ { pt: '<strong>Leave:</strong> curar o James, Snake Coin, ouvir a conversa inteira, evitar a carta, a foto, o lenço, a faca e a Maria.', en: '<strong>Leave:</strong> heal James, Snake Coin, listen to the whole conversation, avoid the letter, photo, handkerchief, knife and Maria.' }, { pt: '<strong>Maria:</strong> o oposto do Leave: ver como ela está, protegê-la, Woman Coin, pular a conversa inteira, evitar a carta e a foto.', en: '<strong>Maria:</strong> the opposite of Leave: check on her, protect her, Woman Coin, skip the whole conversation, avoid the letter and photo.' }, { pt: '<strong>In Water:</strong> não se curar, Man Coin, usar a Angela\'s Knife várias vezes, ouvir a conversa inteira, evitar a carta, a foto e a Maria.', en: '<strong>In Water:</strong> do not heal, Man Coin, use Angela\'s Knife repeatedly, listen to the whole conversation, avoid the letter, photo and Maria.' } ] },
    { destaque: { pt: 'Há pontos incertos (como examinar a foto e a carta da Mary no final Leave). Faça um save manual antes do trecho final e teste os caminhos.', en: 'Some points are unclear (like examining Mary\'s photo and letter in the Leave ending). Make a manual save before the final stretch and test the paths.' } },
    { ir: 'finais', t: { pt: 'Ver todos os finais →', en: 'See all endings →' } }
  ],
  enigmas: [
    { id: 'leste-south-vale', setor: '', img: '',
      t: { pt: 'Leste de South Vale', en: 'East South Vale' },
      d: { pt: 'Dois enigmas: o teclado do Grand Market e a jukebox do Neely\'s Bar.', en: 'Two puzzles: the Grand Market keypad and the Neely\'s Bar jukebox.' },
      legCapa: { pt: '', en: '' },
      corpo: [
        { destaque: { pt: 'Em vários enigmas a resposta muda conforme a dificuldade de enigmas escolhida, por isso aqui está o <strong>que fazer</strong>, não as respostas. Os memorandos com as pistas ficam salvos no inventário.', en: 'In several puzzles the answer changes with the puzzle difficulty you picked, so what is here is <strong>what to do</strong>, not the answers. Memos with the clues stay saved in your inventory.' } },
        { h: { pt: 'Grand Market Keypad', en: 'Grand Market Keypad' } },
        { p: { pt: 'Um teclado trancando a porta dos fundos. A pista vem de um bilhete achado perto de uma carreta, na Sanders St. <em>(opcional)</em>', en: 'A keypad locking the back door. The clue comes from a note found near a semi-truck on Sanders St. <em>(optional)</em>' } },
        { h: { pt: 'Neely\'s Bar Jukebox', en: 'Neely\'s Bar Jukebox' } },
        { p: { pt: 'Junte uma moeda, um disco quebrado, cola e um botão que falta. Depois mexa nas partes mecânicas da jukebox, coloque o disco consertado e toque-o.', en: 'Gather a coin, a broken record, glue and a missing button. Then work the jukebox\'s mechanical parts, insert the repaired record and play it.' } }
      ] },
    { id: 'wood-side', setor: '', img: '',
      t: { pt: 'Wood Side Apartments', en: 'Wood Side Apartments' },
      d: { pt: 'O cofre do quarto 206 e o armário das moedas.', en: 'The Room 206 safe and the coin cabinet.' },
      legCapa: { pt: '', en: '' },
      corpo: [
        { h: { pt: 'Room 206 Safe', en: 'Room 206 Safe' } },
        { p: { pt: 'Uma tranca de combinação. As pistas vêm de um poema atrás do cofre e de três desenhos no quarto.', en: 'A combination lock. Clues come from a poem behind the safe and three drawings in the room.' } },
        { h: { pt: 'Coin Cabinet', en: 'Coin Cabinet' } },
        { p: { pt: 'Junte três moedas espalhadas pelo prédio (uma exige desentupir um duto) e coloque-as em uma grade seguindo os poemas, virando-as quando preciso.', en: 'Collect three coins around the building (one requires clearing a clogged chute) and place them on a grid following the poems, flipping them as needed.' } }
      ] },
    { id: 'blue-creek', setor: '', img: '',
      t: { pt: 'Blue Creek Apartments', en: 'Blue Creek Apartments' },
      d: { pt: 'O relógio do 212, a gangorra do 210 e a fechadura das mariposas do 202.', en: 'The Room 212 clock, the Room 210 seesaw and the Room 202 moth lock.' },
      legCapa: { pt: '', en: '' },
      corpo: [
        { h: { pt: 'Room 212 Clock', en: 'Room 212 Clock' } },
        { p: { pt: 'Junte três ponteiros de relógio, achados em cômodos diferentes, e ponha-os nas posições certas.', en: 'Collect three clock hands from different rooms and set them to the right positions.' } },
        { h: { pt: 'Room 210 Seesaw', en: 'Room 210 Seesaw' } },
        { p: { pt: 'Equilibre duas estatuetas em uma gangorra. Uma delas é montada com duas partes achadas pelo caminho.', en: 'Balance two figurines on a seesaw. One of them is assembled from two parts found along the way.' } },
        { h: { pt: 'Room 202 Moth Lock', en: 'Room 202 Moth Lock' } },
        { p: { pt: 'Uma tranca de combinação. Conte os símbolos das mariposas pelo prédio e resolva a conta ao lado da tranca.', en: 'A combination lock. Count the moth symbols around the building and solve the equation beside the lock.' } }
      ] },
    { id: 'oeste-south-vale', setor: '', img: '',
      t: { pt: 'Oeste de South Vale', en: 'West South Vale' },
      d: { pt: 'O cofre do Jacks Inn e o cofre do Pete\'s Bowl-O-Rama.', en: 'The Jacks Inn safe and the Pete\'s Bowl-O-Rama safe.' },
      legCapa: { pt: '', en: '' },
      corpo: [
        { h: { pt: 'Jacks Inn Safe', en: 'Jacks Inn Safe' } },
        { p: { pt: 'Um cofre cuja dica está em um memorando no quarto 107 do motel.', en: 'A safe whose clue is in a memo in motel Room 107.' } },
        { h: { pt: 'Pete\'s Bowl-O-Rama Safe', en: 'Pete\'s Bowl-O-Rama Safe' } },
        { p: { pt: 'Um cofre cuja dica é um bilhete ensanguentado ao lado de um corpo na Nathan Avenue. Leva ao final Bliss. <em>(só no New Game+)</em>', en: 'A safe whose clue is a bloody note beside a body on Nathan Avenue. It leads to the Bliss ending. <em>(New Game+ only)</em>' } }
      ] },
    { id: 'brookhaven', setor: '', img: '',
      t: { pt: 'Brookhaven Hospital', en: 'Brookhaven Hospital' },
      d: { pt: 'Cinco enigmas: cadeado, teclado, raio-X, mão e cofre da diretoria.', en: 'Five puzzles: padlock, keypad, X-ray, hand and the director\'s safe.' },
      legCapa: { pt: '', en: '' },
      corpo: [
        { h: { pt: 'Reception Office Padlock', en: 'Reception Office Padlock' } },
        { p: { pt: 'Um cadeado. A dica está em um memorando de enfermeira em uma gaveta da sala de exame 3, no 1º andar.', en: 'A padlock. The clue is in a nurse\'s memo in a drawer in 1F Examination Room 3.' } },
        { h: { pt: 'Nurses\' Station Keypad', en: 'Nurses\' Station Keypad' } },
        { p: { pt: 'Um teclado. A dica é um bilhete no mural da sala dos médicos, no 1º andar.', en: 'A keypad. The clue is a note on the bulletin board in the 1F Doctors\' Lounge.' } },
        { h: { pt: 'X-Ray Viewer', en: 'X-Ray Viewer' } },
        { p: { pt: 'Coloque duas radiografias consertadas no visor, alinhadas com as marcas de caneta, para revelar os números da tranca da sala D1. As radiografias exigem achar e limpar itens.', en: 'Place two repaired radiographs on the viewer, aligned with the pen marks, to reveal numbers for the Room D1 lock. The radiographs require finding and cleaning items.' } },
        { h: { pt: 'Director\'s Office Hand', en: 'Director\'s Office Hand' } },
        { p: { pt: 'Coloque e gire três pulseiras em uma mão, combinando manchas e marcas. As pulseiras ficam em lugares diferentes.', en: 'Place and rotate three bracelets on a hand, matching stains and markings. The bracelets are in different places.' } },
        { h: { pt: 'Director\'s Office Safe', en: 'Director\'s Office Safe' } },
        { p: { pt: 'Reorganize livros para casar símbolos astrológicos com números e digite o código com esses símbolos, depois de colocar um botão que falta.', en: 'Rearrange books to match astrological symbols with numbers and enter the code with those symbols after inserting a missing button.' } }
      ] },
    { id: 'hospital-outro-mundo', setor: '', img: '',
      t: { pt: 'Hospital no Outro Mundo', en: 'Otherworld Hospital' },
      d: { pt: 'A caixa acorrentada e a caixa decorativa da farmácia.', en: 'The chained box and the pharmacy decorative box.' },
      legCapa: { pt: '', en: '' },
      corpo: [
        { h: { pt: 'Chained Box', en: 'Chained Box' } },
        { p: { pt: 'Pegue uma chave de um manequim em uma cadeira cirúrgica com um instrumento e outra de um Mannequin. Depois digite os códigos de um memorando e de uma maca em duas trancas.', en: 'Get a key from a dummy in a surgical chair using an instrument and another from a Mannequin. Then enter the codes from a memo and a treatment stretcher into two locks.' } },
        { h: { pt: 'Pharmacy Decorative Box', en: 'Pharmacy Decorative Box' } },
        { p: { pt: 'Responda a um quiz "Trick or Treat" no elevador. <em>(opcional)</em>', en: 'Answer a "Trick or Treat" quiz in the elevator. <em>(optional)</em>' } }
      ] },
    { id: 'sociedade-historica', setor: '', img: '',
      t: { pt: 'Sociedade Histórica', en: 'Historical Society' },
      d: { pt: 'O teclado da sala dos insetos.', en: 'The bug room keypad.' },
      legCapa: { pt: '', en: '' },
      corpo: [
        { h: { pt: 'Bug Room Keypad', en: 'Bug Room Keypad' } },
        { p: { pt: 'Ache o código de três dígitos por tentativa e erro, usando como dígitos os botões acesos e sem mancha.', en: 'Find the three-digit code by trial and error, using the lit, unstained buttons as the digits.' } }
      ] },
    { id: 'toluca-prison', setor: '', img: '',
      t: { pt: 'Toluca Prison', en: 'Toluca Prison' },
      d: { pt: 'Pesos e balanças, gerador da sala de testemunha e forca.', en: 'Weights and scales, the witness room generator and the gallows.' },
      legCapa: { pt: '', en: '' },
      corpo: [
        { h: { pt: 'Weights and Scales', en: 'Weights and Scales' } },
        { p: { pt: 'Coloque pesos em balanças para abrir quatro portas e depois distribua todos os pesos por igual para a forca. Os pesos ficam em vários lugares.', en: 'Place weights on scales to unlock four doors and then distribute all weights evenly for the gallows. The weights are in several places.' } },
        { h: { pt: 'Witness Room Generator', en: 'Witness Room Generator' } },
        { p: { pt: 'Vire os interruptores em uma ordem específica, empurre o mostrador para a zona vermelha e puxe a alavanca do disjuntor.', en: 'Flip the switches in a specific order, push the dial into the red zone and pull the breaker lever.' } },
        { h: { pt: 'Gallows', en: 'Gallows' } },
        { p: { pt: 'Una as metades de poemas para descobrir quem é inocente e puxe a corda certa. Errar leva a uma luta contra um monstro.', en: 'Match poem halves to find the innocent person and pull the matching rope. A wrong choice leads to a monster fight.' } }
      ] },
    { id: 'labirinto', setor: '', img: '',
      t: { pt: 'Labirinto', en: 'Labyrinth' },
      d: { pt: 'O cubo giratório.', en: 'The rotating cube.' },
      legCapa: { pt: '', en: '' },
      corpo: [
        { h: { pt: 'Rotating Cube', en: 'Rotating Cube' } },
        { p: { pt: 'Gire um cubo para combinar símbolos nas paredes. Isso abre áreas diferentes.', en: 'Rotate a cube to match symbols on the walls. This opens different areas.' } }
      ] },
    { id: 'lakeview-hotel', setor: '', img: '',
      t: { pt: 'Lakeview Hotel', en: 'Lakeview Hotel' },
      d: { pt: 'Cinco enigmas, entre eles o do espelho do quarto 202, que pesa no final.', en: 'Five puzzles, including the Room 202 mirror, which weighs on the ending.' },
      legCapa: { pt: '', en: '' },
      corpo: [
        { h: { pt: 'Reading Room Bookshelf', en: 'Reading Room Bookshelf' } },
        { p: { pt: 'Coloque quatro livros para que as capas casem com um quadro. Um símbolo precisa ser girado.', en: 'Place four books so their covers match a painting. One symbol must be rotated.' } },
        { h: { pt: 'Room 202 Mirror', en: 'Room 202 Mirror' } },
        { p: { pt: 'Monte um espelho quebrado com os cacos e ponha uma maçã em um prato diante dele. <strong>A escolha da maçã afeta o final.</strong>', en: 'Assemble a broken mirror from shards and place an apple on a plate in front of it. <strong>The apple you pick affects the ending.</strong>' } },
        { h: { pt: 'Room 205 Vanity Mirror', en: 'Room 205 Vanity Mirror' } },
        { p: { pt: 'Combine ferramentas para fazer uma lâmpada, ponha no espelho da penteadeira para revelar uma mensagem e digite-a como código de uma maleta. Alguns itens podem ser pulados.', en: 'Combine tools to make a light bulb, put it in the vanity mirror to reveal a message and enter it as a briefcase code. Some items can be skipped.' } },
        { h: { pt: 'Gem Box', en: 'Gem Box' } },
        { p: { pt: 'Coloque três pedras preciosas nos encaixes, casando com um quadro. Alguns passos podem ser pulados.', en: 'Place three gemstones in the slots to match a painting. Some steps can be skipped.' } },
        { h: { pt: 'Music Box', en: 'Music Box' } },
        { p: { pt: 'Coloque três estatuetas nos encaixes, arrume placas giratórias em trilhas contínuas e gire chaves um número de vezes indicado pelos poemas.', en: 'Place three figurines in the slots, arrange rotating plates into continuous tracks and turn keys a set number of times based on the poem hints.' } }
      ] }
  ],
  finais: [
    { id: 'leave', setor: '', img: '',
      t: { pt: 'Leave', en: 'Leave' },
      d: { pt: 'Final em que o James aceita a verdade.', en: 'The ending where James accepts the truth.' },
      legCapa: { pt: '', en: '' },
      corpo: [
        { destaque: { pt: '<strong>Spoilers.</strong> Esta página fala da história do jogo.', en: '<strong>Spoilers.</strong> This page discusses the story of the game.' } },
        { h: { pt: 'Como conseguir', en: 'How to get it' } },
        { ul: [ { pt: 'Cure o James sempre que puder e evite matar inimigos quando der.', en: 'Heal James whenever you can and avoid killing enemies when possible.' }, { pt: 'Escolha a <strong>Snake Coin</strong> no enigma das moedas.', en: 'Pick the <strong>Snake Coin</strong> in the coin puzzle.' }, { pt: 'No espelho do quarto 202 do Lakeview Hotel, use a Rotten Apple e passe pela porta com o Rust-Colored Egg.', en: 'In the Lakeview Hotel Room 202 mirror, use the Rotten Apple and go through the door with the Rust-Colored Egg.' }, { pt: 'Ouça a conversa inteira do leito antes do chefe final.', en: 'Listen to the whole sickbed conversation before the final boss.' }, { pt: 'Evite examinar a carta da Mary, a foto, o lenço e a Angela\'s Knife, e não fique checando a Maria.', en: 'Avoid examining Mary\'s Letter, the photo, the handkerchief and Angela\'s Knife, and do not keep checking on Maria.' } ] },
        { h: { pt: 'O que acontece', en: 'What happens' } },
        { p: { pt: 'O James encara o que aconteceu com a Mary e deixa Silent Hill.', en: 'James faces what happened to Mary and leaves Silent Hill.' } },
        { destaque: { pt: 'Um dos guias que consultei manda examinar a foto e a carta da Mary de vez em quando; outro manda evitar. Se o final não vier, recarregue o save e teste o outro caminho.', en: 'It is unclear whether examining Mary\'s photo and letter helps or hurts. If the ending does not come, reload your save and try the other way.' } },
        { ul: [ { pt: 'Troféu: Making Peace.', en: 'Trophy: Making Peace.' } ] }
      ] },
    { id: 'maria', setor: '', img: '',
      t: { pt: 'Maria', en: 'Maria' },
      d: { pt: 'Final em que o James fica com a Maria.', en: 'The ending where James stays with Maria.' },
      legCapa: { pt: '', en: '' },
      corpo: [
        { destaque: { pt: '<strong>Spoilers.</strong> Esta página fala da história do jogo.', en: '<strong>Spoilers.</strong> This page discusses the story of the game.' } },
        { h: { pt: 'Como conseguir', en: 'How to get it' } },
        { ul: [ { pt: 'Fique com a Maria, veja como ela está no Brookhaven Hospital e no Labirinto e proteja-a de dano.', en: 'Stay with Maria, check on her at Brookhaven Hospital and in the Labyrinth and protect her from damage.' }, { pt: 'Escolha a <strong>Woman Coin</strong> no enigma das moedas.', en: 'Pick the <strong>Woman Coin</strong> in the coin puzzle.' }, { pt: 'Ouça as conversas opcionais com a Maria no oeste de South Vale.', en: 'Listen to the optional conversations with Maria in West South Vale.' }, { pt: 'No espelho do quarto 202 do Lakeview Hotel, use a Ripe Apple e passe pela porta com o Scarlet Egg.', en: 'In the Lakeview Hotel Room 202 mirror, use the Ripe Apple and go through the door with the Scarlet Egg.' }, { pt: 'Evite a carta e a foto da Mary e pule a conversa inteira do leito.', en: 'Avoid Mary\'s letter and photo and skip the whole sickbed conversation.' } ] },
        { h: { pt: 'O que acontece', en: 'What happens' } },
        { p: { pt: 'O James sai de Silent Hill acompanhado da Maria.', en: 'James leaves Silent Hill with Maria.' } },
        { ul: [ { pt: 'Troféu: Vicious Circle.', en: 'Trophy: Vicious Circle.' } ] }
      ] },
    { id: 'in-water', setor: '', img: '',
      t: { pt: 'In Water', en: 'In Water' },
      d: { pt: 'O final mais sombrio da primeira partida.', en: 'The darkest ending of the first run.' },
      legCapa: { pt: '', en: '' },
      corpo: [
        { destaque: { pt: '<strong>Spoilers.</strong> Esta página fala da história do jogo.', en: '<strong>Spoilers.</strong> This page discusses the story of the game.' } },
        { h: { pt: 'Como conseguir', en: 'How to get it' } },
        { ul: [ { pt: 'Deixe o James ferido, sem se curar, por bastante tempo.', en: 'Leave James hurt, without healing, for long stretches.' }, { pt: 'Escolha a <strong>Man Coin</strong> no enigma das moedas.', en: 'Pick the <strong>Man Coin</strong> in the coin puzzle.' }, { pt: 'Use a <strong>Angela\'s Knife</strong> no inventário várias vezes, depois de pegá-la no Blue Creek Apartments.', en: 'Use <strong>Angela\'s Knife</strong> in the inventory repeatedly, after getting it in Blue Creek Apartments.' }, { pt: 'No espelho do quarto 202, use a Rotten Apple e passe pela porta com o Rust-Colored Egg.', en: 'In the Room 202 mirror, use the Rotten Apple and go through the door with the Rust-Colored Egg.' }, { pt: 'Ouça a conversa inteira do leito e evite a carta, a foto e a Maria.', en: 'Listen to the whole sickbed conversation and avoid the letter, photo and Maria.' } ] },
        { h: { pt: 'O que acontece', en: 'What happens' } },
        { p: { pt: 'O James termina a história no Lago Toluca, em um final triste.', en: 'James ends the story at Toluca Lake, in a sad ending.' } },
        { ul: [ { pt: 'Troféu: Only Way Out. Este final precisa vir antes do Stillness.', en: 'Trophy: Only Way Out. This ending has to come before Stillness.' } ] }
      ] },
    { id: 'rebirth', setor: 'New Game+', img: '',
      t: { pt: 'Rebirth', en: 'Rebirth' },
      d: { pt: 'Final do original que exige quatro itens do New Game+.', en: 'Original-game ending that needs four New Game+ items.' },
      legCapa: { pt: '', en: '' },
      corpo: [
        { destaque: { pt: '<strong>Spoilers.</strong> Esta página fala da história do jogo.', en: '<strong>Spoilers.</strong> This page discusses the story of the game.' } },
        { h: { pt: 'Como conseguir', en: 'How to get it' } },
        { ul: [ { pt: 'No New Game+, pegue o <strong>Crimson Ceremony</strong> (cemitério de Toluca).', en: 'In New Game+, get the <strong>Crimson Ceremony</strong> (Toluca Graveyard).' }, { pt: 'Pegue o <strong>White Chrism</strong> (varanda da frente da Baldwin Mansion).', en: 'Get the <strong>White Chrism</strong> (Baldwin Mansion front porch).' }, { pt: 'Pegue o <strong>Obsidian Goblet</strong> (Sociedade Histórica).', en: 'Get the <strong>Obsidian Goblet</strong> (Historical Society).' }, { pt: 'Pegue o livro <strong>Lost Memories</strong> (achados e perdidos do Lakeview Hotel).', en: 'Get the <strong>Lost Memories</strong> book (Lakeview Hotel Lost and Found).' }, { pt: 'Termine o jogo: o final acontece sozinho.', en: 'Finish the game: the ending triggers on its own.' } ] },
        { h: { pt: 'O que acontece', en: 'What happens' } },
        { p: { pt: 'O James tenta, por meio de um ritual, trazer a Mary de volta.', en: 'James tries, through a ritual, to bring Mary back.' } },
        { ul: [ { pt: 'Troféu: Defy Even Death.', en: 'Trophy: Defy Even Death.' } ] }
      ] },
    { id: 'dog', setor: 'New Game+', img: '',
      t: { pt: 'Dog', en: 'Dog' },
      d: { pt: 'Final de brincadeira, só no New Game+.', en: 'Joke ending, New Game+ only.' },
      legCapa: { pt: '', en: '' },
      corpo: [
        { destaque: { pt: '<strong>Spoilers.</strong> Esta página fala da história do jogo.', en: '<strong>Spoilers.</strong> This page discusses the story of the game.' } },
        { h: { pt: 'Como conseguir', en: 'How to get it' } },
        { ul: [ { pt: 'Pegue as duas metades da <strong>Broken Key</strong>: uma na loja de animais (Pet Center, leste de South Vale) e outra no quintal de uma casa da Katz St.', en: 'Get the two halves of the <strong>Broken Key</strong>: one at the Pet Center (East South Vale) and the other in a backyard on Katz St.' }, { pt: 'Una as duas no inventário e guarde a chave até o Lakeview Hotel.', en: 'Combine them in the inventory and keep the key until the Lakeview Hotel.' }, { pt: 'Use a chave na porta da sala de observação, no corredor do quarto 312.', en: 'Use the key on the observation room door, in the Room 312 corridor.' } ] },
        { h: { pt: 'O que acontece', en: 'What happens' } },
        { p: { pt: 'Um final cômico, com um cachorro.', en: 'A comic ending, with a dog.' } },
        { ul: [ { pt: 'Troféu: The Goodest Boi.', en: 'Trophy: The Goodest Boi.' } ] }
      ] },
    { id: 'ufo', setor: 'New Game+', img: '',
      t: { pt: 'UFO', en: 'UFO' },
      d: { pt: 'Final de brincadeira que usa a Blue Gem.', en: 'Joke ending that uses the Blue Gem.' },
      legCapa: { pt: '', en: '' },
      corpo: [
        { destaque: { pt: '<strong>Spoilers.</strong> Esta página fala da história do jogo.', en: '<strong>Spoilers.</strong> This page discusses the story of the game.' } },
        { h: { pt: 'Como conseguir', en: 'How to get it' } },
        { ul: [ { pt: 'Pegue a <strong>Blue Gem</strong> na joalheria (leste de South Vale).', en: 'Get the <strong>Blue Gem</strong> from the Jewelry Shop (East South Vale).' }, { pt: 'Use a gema nos Itens-chave no terraço do Saul Street Apartments e no píer do Rosewater Park (antes de conhecer a Maria).', en: 'Use the gem from Key Items on the Saul Street Apartments rooftop and on the Rosewater Park pier (before meeting Maria).' }, { pt: 'Use de novo no píer perto do Lakeview Hotel, depois de remar pelo lago.', en: 'Use it again on the pier near the Lakeview Hotel, after rowing across the lake.' }, { pt: 'Use a quarta vez no quarto 312 do hotel.', en: 'Use it a fourth time in Room 312 of the hotel.' } ] },
        { h: { pt: 'O que acontece', en: 'What happens' } },
        { p: { pt: 'Um final cômico, com óvnis.', en: 'A comic ending, with UFOs.' } },
        { ul: [ { pt: 'Troféu: Tinfoil Hat.', en: 'Trophy: Tinfoil Hat.' } ] }
      ] },
    { id: 'bliss', setor: 'New Game+', img: '',
      t: { pt: 'Bliss', en: 'Bliss' },
      d: { pt: 'Final novo do remake, só no New Game+.', en: 'New ending in the remake, New Game+ only.' },
      legCapa: { pt: '', en: '' },
      corpo: [
        { destaque: { pt: '<strong>Spoilers.</strong> Esta página fala da história do jogo.', en: '<strong>Spoilers.</strong> This page discusses the story of the game.' } },
        { h: { pt: 'Como conseguir', en: 'How to get it' } },
        { ul: [ { pt: 'No oeste de South Vale, abra o cofre novo do Pete\'s Bowl-O-Rama com o código 1887 para pegar a <strong>Rusted Key</strong>.', en: 'In West South Vale, open the new safe at Pete\'s Bowl-O-Rama with code 1887 to get the <strong>Rusted Key</strong>.' }, { pt: 'No gazebo do jardim do Brookhaven Hospital, abra o baú novo com a Rusted Key para pegar a <strong>White Claudia</strong>.', en: 'At the gazebo in the Brookhaven Hospital garden, open the new chest with the Rusted Key to get the <strong>White Claudia</strong>.' }, { pt: 'No quarto 312, use a White Claudia do inventário e depois toque a fita do James (James\' Tape).', en: 'In Room 312, use the White Claudia from your inventory and then play James\' Tape.' } ] },
        { h: { pt: 'O que acontece', en: 'What happens' } },
        { p: { pt: 'Final inédito do remake. O que acontece fica para você descobrir no jogo.', en: 'An ending new to the remake. What happens is for you to discover in the game.' } },
        { destaque: { pt: 'Os códigos de alguns enigmas mudam conforme a dificuldade de enigmas. Este cofre é do New Game+; confira o código no seu jogo.', en: 'The codes of some puzzles change with puzzle difficulty. This safe is New Game+; check the code in your game.' } }
      ] },
    { id: 'stillness', setor: 'New Game+', img: '',
      t: { pt: 'Stillness', en: 'Stillness' },
      d: { pt: 'Final novo do remake que exige antes o final In Water.', en: 'New ending in the remake that first requires the In Water ending.' },
      legCapa: { pt: '', en: '' },
      corpo: [
        { destaque: { pt: '<strong>Spoilers.</strong> Esta página fala da história do jogo.', en: '<strong>Spoilers.</strong> This page discusses the story of the game.' } },
        { h: { pt: 'Como conseguir', en: 'How to get it' } },
        { ul: [ { pt: 'Sua primeira partida tem de ter terminado no final <strong>In Water</strong>.', en: 'Your first run must have ended in the <strong>In Water</strong> ending.' }, { pt: 'Na Wiltse Road, antes do primeiro encontro com inimigo e depois da curva entre as casas, quebre as janelas do carro verde com a motosserra para pegar a <strong>Key of Sorrow</strong>.', en: 'On Wiltse Road, before the first enemy encounter and past the turn between the houses, break the green car\'s windows with the chainsaw to get the <strong>Key of Sorrow</strong>.' }, { pt: 'Mais tarde, no Lakeview Hotel do Outro Mundo, depois da cena do quarto 312, abra o cofre do escritório do gerente: use a Key of Sorrow na fechadura e digite 314 no segredo.', en: 'Later, in the Otherworld Lakeview Hotel after the Room 312 cutscene, open the Manager\'s Office safe: use the Key of Sorrow on the lock and enter 314 on the combination lock.' }, { pt: 'Examine, no inventário, o cartão-postal de Toluca (Toluca Postcard) que estava no cofre para acionar o final.', en: 'Examine the Toluca Postcard from the safe in your inventory to trigger the ending.' } ] },
        { h: { pt: 'O que acontece', en: 'What happens' } },
        { p: { pt: 'Final inédito do remake. O que acontece fica para você descobrir no jogo.', en: 'An ending new to the remake. What happens is for you to discover in the game.' } },
        { destaque: { pt: 'A ordem importa: sem ter visto o In Water, o final não libera.', en: 'Order matters: without having seen In Water, the ending does not unlock.' } }
      ] }
  ],
  segredos: [
    { id: 'mensagens-ocultas', setor: '', img: '',
      t: { pt: 'Mensagens ocultas', en: 'Hidden messages' },
      d: { pt: 'O que jogadores decodificaram em TVs, fotos e pôsteres.', en: 'What players decoded from TVs, photos and posters.' },
      legCapa: { pt: '', en: '' },
      corpo: [
        { destaque: { pt: 'Tudo aqui foi descoberto e decodificado por jogadores. O jogo não explica essas mensagens.', en: 'Everything here was found and decoded by players. The game does not explain these messages.' } },
        { h: { pt: 'As mensagens', en: 'The messages' } },
        { ul: [ { pt: '<strong>Fotos estranhas (Polaroids):</strong> reunir todas fornece as peças para decodificar uma mensagem, que diz "you\'ve been here for two decades".', en: '<strong>Strange photos (Polaroids):</strong> collecting them all provides the pieces to decode a message, which reads "you\'ve been here for two decades".' }, { pt: '<strong>TVs da cidade:</strong> ouvindo com atenção, há cliques parecidos com uma "numbers station"; um jogador reduziu o chiado e traduziu os cliques como código Morse.', en: '<strong>Town TVs:</strong> listening closely, there are clicks like a numbers station; one player reduced the hiss and translated the clicks as Morse code.' }, { pt: '<strong>TVs do Brookhaven Hospital:</strong> as duas tocam uma mensagem que traduz para "again and", repetida sem parar.', en: '<strong>Brookhaven Hospital TVs:</strong> both play a message that translates to "again and", repeated endlessly.' }, { pt: '<strong>TV do Wood Side Apartments:</strong> uma mensagem decodificada diz "why did you do it James?".', en: '<strong>Wood Side Apartments TV:</strong> one decoded message reads "why did you do it James?".' }, { pt: '<strong>Pôster e diário:</strong> a frase de um pôster sobre sintomas de depressão perde as duas últimas palavras quando aparece no diário.', en: '<strong>Poster and journal:</strong> a poster phrase about depression symptoms drops its last two words when it appears in the journal.' } ] },
        { ir: 'teorias', t: { pt: 'Ver Teorias →', en: 'See Theories →' } }
      ] },
    { id: 'referencias', setor: '', img: '',
      t: { pt: 'Referências e easter eggs', en: 'References and easter eggs' },
      d: { pt: 'Detalhes escondidos, referências a outros jogos e cenas secretas.', en: 'Hidden details, references to other games and secret scenes.' },
      legCapa: { pt: '', en: '' },
      corpo: [
        { h: { pt: 'Referências', en: 'References' } },
        { ul: [ { pt: '<strong>Mapa do jogo original:</strong> no pátio do Wood Side Apartments.', en: '<strong>Original game map:</strong> in the Wood Side Apartments courtyard.' }, { pt: '<strong>Mapa manchado de sangue:</strong> no Neely\'s Bar, na versão do Outro Mundo do oeste de South Vale.', en: '<strong>Bloodstained map:</strong> at Neely\'s Bar, in the Otherworld version of West South Vale.' }, { pt: '<strong>Chapéu de Douglas Cartland:</strong> no quarto 106 do Jacks Inn, pendurado em uma cadeira.', en: '<strong>Douglas Cartland\'s hat:</strong> in Room 106 at Jacks Inn, hanging on a chair.' }, { pt: '<strong>Vestido clássico da Maria:</strong> no armário do quarto 108 do Jacks Inn, a Maria pergunta ao James se ele cairia bem nela.', en: '<strong>Maria\'s classic dress:</strong> in the Room 108 closet at Jacks Inn, Maria asks James whether it would suit her.' }, { pt: '<strong>Fantasia de enfermeira:</strong> em um reservado perto do palco do Heaven\'s Night, uma referência à fantasia da Eileen em Silent Hill 4.', en: '<strong>Nurse costume:</strong> in a booth near the stage at Heaven\'s Night, a reference to Eileen\'s costume in Silent Hill 4.' }, { pt: '<strong>Fala da pizza:</strong> se você visitar o Pete\'s Bowl-O-Rama antes do Jacks Inn, o James nota uma caixa de pizza e reformula a fala do original.', en: '<strong>Pizza line:</strong> if you visit Pete\'s Bowl-O-Rama before Jacks Inn, James notices a pizza box and rephrases the original line.' }, { pt: '<strong>Animação secreta da motosserra:</strong> parado com a motosserra equipada no New Game+, o James a levanta e grita.', en: '<strong>Secret chainsaw animation:</strong> idling with the chainsaw equipped in New Game+, James raises it and screams.' } ] },
        { ir: 'curiosidades', t: { pt: 'Ver Curiosidades →', en: 'See Trivia →' } }
      ] },
    { id: 'corpos', setor: '', img: '',
      t: { pt: 'Corpos que lembram o James', en: 'Bodies that look like James' },
      d: { pt: 'Quase todos os cadáveres do jogo se parecem com ele.', en: 'Almost every corpse in the game looks like him.' },
      legCapa: { pt: '', en: '' },
      corpo: [
        { h: { pt: 'O detalhe', en: 'The detail' } },
        { p: { pt: 'A maioria dos cadáveres que você encontra se parece com o James ou poderia ser ele, e muitos vestem a jaqueta militar dele. A exceção é o corpo achado junto com o Eddie na cantina da Toluca Prison.', en: 'Most corpses you find look like James or could be him, and many wear his Army jacket. The exception is the corpse found with Eddie in the Toluca Prison canteen.' } },
        { ir: 'teorias', t: { pt: 'Ver Teorias →', en: 'See Theories →' } }
      ] }
  ],
  inspiracoes: [
    { nome: { pt: 'Crime e Castigo (Fiódor Dostoiévski, 1866)', en: 'Crime and Punishment (Fyodor Dostoevsky, 1866)' },
      tipo: { pt: 'Livro', en: 'Book' },
      conf: 'dev',
      imgs: [],
      d: { pt: 'A história do Silent Hill 2 original, de 2001, partiu de uma proposta de Takayoshi Sato, diretor de CGI da Team Silent, que se baseou no romance russo sobre um homem às voltas com a culpa por um assassinato. O remake de 2024 conta essa mesma história.', en: 'The story of the original 2001 Silent Hill 2 started from a pitch by Takayoshi Sato, Team Silent\'s CGI director, who based it on the Russian novel about a man wrestling with the guilt of a murder. The 2024 remake tells that same story.' },
      pontos: [ { pt: 'Os temas de culpa e punição do jogo partem do romance.', en: 'The game\'s themes of guilt and punishment come from the novel.' } ],
      fonte: { pt: 'Wikipédia, Bloody Disgusting e GameRant', en: 'Wikipedia, Bloody Disgusting and GameRant' } }
  ],
  colecionaveis: [
    { nome: { pt: 'Fotos Estranhas (Strange Photos)', en: 'Strange Photos' }, cat: 'desafio', nota: { pt: 'Troféu Pieces Unarranged: colete as 26 Fotos Estranhas na mesma partida. É perdível (veja o card Coletáveis na aba Perdíveis).', en: 'Pieces Unarranged trophy: collect all 26 Strange Photos in the same run. It is missable (see the Collectibles card in the Missables tab).' } }
  ],
  trilha: [
    { t: 'Theme of Laura II', por: 'Akira Yamaoka' }
  ],
  vozes: [
    { nome: 'Luke Roberts', papel: { pt: 'James Sunderland', en: 'James Sunderland' } }
  ],
  detalhes: [],
  curiosidades: [
    { t: { pt: 'O original é de 2001', en: 'The original is from 2001' }, d: { pt: 'O Silent Hill 2 original foi lançado em 2001, no PS2, pela Konami. O remake de 2024, da Bloober Team, saiu para PS5 e PC.', en: 'The original Silent Hill 2 came out in 2001 on PS2, from Konami. The 2024 remake, by Bloober Team, came out for PS5 and PC.' } },
    { t: { pt: 'A música voltou com o mesmo compositor', en: 'The music came back with the same composer' }, d: { pt: 'Akira Yamaoka, que fez a trilha do original, voltou para refazer as músicas e criar faixas novas.', en: 'Akira Yamaoka, who scored the original, returned to remake the music and create new tracks.' } },
    { t: { pt: 'Uma só atriz para Mary e Maria', en: 'One actress for Mary and Maria' }, d: { pt: 'Salóme Gunnarsdóttir interpreta as duas personagens, e Luke Roberts faz o James, com captura de performance.', en: 'Salóme Gunnarsdóttir plays both characters, and Luke Roberts plays James, with performance capture.' } },
    { t: { pt: 'Quase o dobro de duração', en: 'Nearly twice as long' }, d: { pt: 'Antes do lançamento, falava-se em 16 a 18 horas por partida no remake, contra 8 a 10 no original.', en: 'Before launch, a run of the remake was reported at 16 to 18 hours, against 8 to 10 for the original.' } },
    { t: { pt: 'Oito finais', en: 'Eight endings' }, d: { pt: 'O original tinha seis finais. O remake acrescenta Bliss e Stillness, que só saem no New Game+.', en: 'The original had six endings. The remake adds Bliss and Stillness, which only come in New Game+.' } },
    { t: { pt: 'Máscaras no New Game+', en: 'Masks in New Game+' }, d: { pt: 'O New Game+ libera máscaras, como a da Mira, a cachorra, e uma de caixa de pizza do Pyramid Head.', en: 'New Game+ unlocks masks, like the Mira the Dog mask and a Pyramid Head pizza box mask.' } },
    { t: { pt: 'Pyramid Head tem um criador', en: 'Pyramid Head has a designer' }, d: { pt: 'O Pyramid Head foi desenhado pelo artista Masahiro Ito, do original.', en: 'Pyramid Head was designed by artist Masahiro Ito, of the original.' } },
    { t: { pt: 'Um quarto, vários segredos', en: 'One room, many secrets' }, d: { pt: 'O Jacks Inn guarda o quarto 106, do troféu All Seems in Order, o chapéu do Douglas Cartland e o vestido da Maria no quarto 108. Veja Segredos.', en: 'Jacks Inn holds Room 106, for the All Seems in Order trophy, Douglas Cartland\'s hat and Maria\'s dress in Room 108. See Secrets.' } }
  ],
  desenvolvedores: [
        { nome: 'Bloober Team', cargo: { pt: 'Desenvolvimento', en: 'Developer' } },
        { nome: 'Konami Digital Entertainment', cargo: { pt: 'Publicação', en: 'Publisher' } },
        { nome: 'Mateusz Lenart', cargo: { pt: 'Diretor criativo e designer principal', en: 'Creative director and lead designer' } },
        { nome: 'Motoi Okamoto', cargo: { pt: 'Produtor (Konami)', en: 'Producer (Konami)' } },
        { nome: 'Mariusz Szaflik', cargo: { pt: 'Programador', en: 'Programmer' } },
        { nome: 'Andrzej Mądrzak', cargo: { pt: 'Roteirista', en: 'Writer' } },
        { nome: 'Akira Yamaoka', cargo: { pt: 'Compositor', en: 'Composer' } },
        { nome: 'Masahiro Ito', cargo: { pt: 'Designer de criaturas e artista conceitual', en: 'Creature designer and concept artist' } },
        { nome: 'Piotr Babieno', cargo: { pt: 'CEO da Bloober Team', en: 'CEO of Bloober Team' } },
      ],
  trofeus: [
    { ex: 'you-made-me-happy', tipo: 'platina', nome: 'You Made Me Happy', desc: { pt: 'Conquiste todos os outros 43 troféus.', en: 'Earn all the other 43 trophies.' } },
    { ex: 'no-turning-back-now', tipo: 'bronze', nome: 'No Turning Back Now', desc: { pt: 'Siga pela estrada depois de sair do banheiro, no início, até o James desistir e voltar.', en: 'Head up the road after leaving the bathroom at the start until James turns back.' }, perdivel: true, como: { pt: 'Logo no começo, ao sair do banheiro, vá pela estrada em frente e continue andando até o James dar meia-volta sozinho.', en: 'Right at the start, after leaving the bathroom, take the road ahead and keep walking until James turns back on his own.' }, dica: { pt: 'É perdível: a lista de troféus marca como perdível. Faça logo no início.', en: 'It is missable. Do it right at the start.' } },
    { ex: 'enjoy-your-stay', tipo: 'bronze', nome: 'Enjoy Your Stay', desc: { pt: 'Chegue a Silent Hill.', en: 'Reach Silent Hill.' }, como: { pt: 'Automático, pela história.', en: 'Automatic, through the story.' } },
    { ex: 'nice-and-cozy', tipo: 'bronze', nome: 'Nice and Cozy', desc: { pt: 'Chegue ao Wood Side Apartments.', en: 'Reach Wood Side Apartments.' }, como: { pt: 'Automático, pela história.', en: 'Automatic, through the story.' } },
    { ex: 'lets-not-party', tipo: 'bronze', nome: 'Let\'s NOT Party!', desc: { pt: 'Acerte todos os balões do Wood Side Apartments.', en: 'Shoot all the balloons in Wood Side Apartments.' }, perdivel: true, como: { pt: 'Acerte todos os balões dentro do Wood Side Apartments antes de sair do prédio.', en: 'Shoot every balloon inside Wood Side Apartments before you leave the building.' }, dica: { pt: 'Faça um save manual antes de sair do prédio.', en: 'Make a manual save before leaving the building.' } },
    { ex: 'otherworldly', tipo: 'bronze', nome: 'Otherworldly', desc: { pt: 'Entre no Outro Mundo pela primeira vez.', en: 'Enter the Otherworld for the first time.' }, como: { pt: 'Automático, pela história.', en: 'Automatic, through the story.' } },
    { ex: 'passed', tipo: 'bronze', nome: 'Passed', desc: { pt: 'Saia do Blue Creek Apartments.', en: 'Leave Blue Creek Apartments.' }, como: { pt: 'Automático, pela história.', en: 'Automatic, through the story.' } },
    { ex: 'uncanny', tipo: 'bronze', nome: 'Uncanny', desc: { pt: 'Conheça a Maria.', en: 'Meet Maria.' }, como: { pt: 'Automático, pela história.', en: 'Automatic, through the story.' } },
    { ex: 'all-seems-in-order', tipo: 'bronze', nome: 'All Seems in Order', desc: { pt: 'Descubra o segredo do quarto 106.', en: 'Discover the secret of Room 106.' }, perdivel: true, como: { pt: 'No Jacks Inn (oeste de South Vale), depois de sair do Brookhaven Hospital, volte ao quarto 106 à noite e interaja com o símbolo revelado atrás do papel de parede rasgado.', en: 'At Jacks Inn (West South Vale), after leaving Brookhaven Hospital, return to Room 106 at night and interact with the symbol revealed behind the torn wallpaper.' }, dica: { pt: 'Não dá para fazer na primeira visita ao quarto. Faça um save manual antes de sair da área.', en: 'You cannot get it on your first visit to the room. Make a manual save before leaving the area.' } },
    { ex: 'leftovers', tipo: 'bronze', nome: 'Leftovers', desc: { pt: 'Encontre a pizza no Pete\'s Bowl-O-Rama.', en: 'Find the pizza in Pete\'s Bowl-O-Rama.' }, perdivel: true, como: { pt: 'Encontre a pizza no Pete\'s Bowl-O-Rama, no oeste de South Vale, enquanto passa por ali.', en: 'Find the pizza in Pete\'s Bowl-O-Rama, in West South Vale, while you are there.' }, dica: { pt: 'Faça um save manual antes de sair de lá.', en: 'Make a manual save before you leave.' } },
    { ex: 'admitted', tipo: 'bronze', nome: 'Admitted', desc: { pt: 'Chegue ao Hospital Brookhaven.', en: 'Reach Brookhaven Hospital.' }, como: { pt: 'Automático, pela história.', en: 'Automatic, through the story.' } },
    { ex: 'nightmare-fuel', tipo: 'bronze', nome: 'Nightmare Fuel', desc: { pt: 'Derrote o Flesh Lip.', en: 'Defeat the Flesh Lip.' }, como: { pt: 'Derrote o chefe Flesh Lip.', en: 'Defeat the Flesh Lip boss.' } },
    { ex: 'alone-again', tipo: 'bronze', nome: 'Alone Again', desc: { pt: 'Sobreviva à perseguição no fim do Hospital Brookhaven.', en: 'Survive the chase at the end of Brookhaven Hospital.' }, como: { pt: 'Automático, ao escapar da perseguição no fim do hospital.', en: 'Automatic, by escaping the chase at the end of the hospital.' } },
    { ex: 'into-the-abyss', tipo: 'bronze', nome: 'Into the Abyss', desc: { pt: 'Chegue ao fim da longa escadaria da Sociedade Histórica.', en: 'Reach the bottom of the long staircase in the Historical Society.' }, como: { pt: 'Automático, pela história.', en: 'Automatic, through the story.' } },
    { ex: 'unforgivable', tipo: 'bronze', nome: 'Unforgivable', desc: { pt: 'Derrote o Abstract Daddy.', en: 'Defeat Abstract Daddy.' }, como: { pt: 'Derrote o chefe Abstract Daddy.', en: 'Defeat the Abstract Daddy boss.' } },
    { ex: 'inner-sanctum', tipo: 'bronze', nome: 'Inner Sanctum', desc: { pt: 'Entre no quarto "Dele", no nível inundado do Labirinto.', en: 'Enter His room on the Labyrinth\'s flooded level.' }, perdivel: 'atencao', como: { pt: 'No nível inundado do Labirinto, entre no quarto "Dele".', en: 'On the flooded level of the Labyrinth, enter His room.' }, dica: { pt: 'Não está claro se é perdível. Por garantia, faça um save manual antes de sair desse trecho.', en: 'It is unclear whether it is missable. To be safe, make a manual save before leaving this stretch.' } },
    { ex: 'a-human-being', tipo: 'bronze', nome: 'A Human Being', desc: { pt: 'Mate o Eddie.', en: 'Kill Eddie.' }, como: { pt: 'Automático, pela história.', en: 'Automatic, through the story.' } },
    { ex: 'glimmer-of-hope', tipo: 'bronze', nome: 'Glimmer of Hope', desc: { pt: 'Chegue ao Lakeview Hotel.', en: 'Reach Lakeview Hotel.' }, como: { pt: 'Automático, pela história.', en: 'Automatic, through the story.' } },
    { ex: 'scourge-of-toluca-lake', tipo: 'bronze', nome: 'Scourge of Toluca Lake', desc: { pt: 'Passe 10 minutos remando no Lago Toluca, sem mexer no controle.', en: 'Spend 10 minutes rowing on Toluca Lake with the controller set down.' }, perdivel: true, como: { pt: 'No Lago Toluca, enquanto rema, deixe o controle parado por 10 minutos.', en: 'On Toluca Lake, while rowing, leave the controller untouched for 10 minutes.' }, dica: { pt: 'É perdível: faça na única vez que você rema pelo lago, em cada partida.', en: 'It is missable: do it the one time you row across the lake in each run.' } },
    { ex: 'truly-special', tipo: 'bronze', nome: 'Truly Special', desc: { pt: 'Chegue ao quarto 312.', en: 'Enter Room 312.' }, como: { pt: 'Automático, pela história.', en: 'Automatic, through the story.' } },
    { ex: 'its-bread', tipo: 'bronze', nome: 'It\'s Bread', desc: { pt: 'Interaja com a prateleira de pão na cozinha do Lakeview Hotel.', en: 'Interact with the bread shelf in the Lakeview Hotel kitchen.' }, perdivel: true, como: { pt: 'Na cozinha da área de funcionários do Lakeview Hotel, interaja com a prateleira de pão.', en: 'In the Lakeview Hotel employee-area kitchen, interact with the bread shelf.' }, dica: { pt: 'Faça um save manual antes de sair do hotel.', en: 'Make a manual save before leaving the hotel.' } },
    { ex: 'obsolete', tipo: 'bronze', nome: 'Obsolete', desc: { pt: 'Derrote os dois Pyramid Heads no Lakeview Hotel.', en: 'Defeat the two Pyramid Heads in Lakeview Hotel.' }, como: { pt: 'Derrote os dois Pyramid Heads na luta do Lakeview Hotel.', en: 'Defeat the two Pyramid Heads in the Lakeview Hotel fight.' } },
    { ex: 'that-part-of-me', tipo: 'bronze', nome: 'That Part of Me', desc: { pt: 'Derrote o chefe final.', en: 'Defeat the final boss.' }, como: { pt: 'Derrote o chefe final.', en: 'Defeat the final boss.' } },
    { ex: 'lumberjack', tipo: 'bronze', nome: 'Lumberjack', desc: { pt: 'Encontre a motosserra.', en: 'Find the chainsaw.' }, como: { pt: 'Só no Novo Jogo+: a motosserra fica no Silent Hill Ranch.', en: 'New Game+ only: the chainsaw is at Silent Hill Ranch.' }, dica: { pt: 'Pegue-a cedo no Novo Jogo+: ela ajuda em As Close as You Like e Faster Than Fog.', en: 'Grab it early in New Game+: it helps with As Close as You Like and Faster Than Fog.' } },
    { ex: 'merciless', tipo: 'bronze', nome: 'Merciless', desc: { pt: 'Finalize 50 inimigos com pisões.', en: 'Finish off 50 enemies with stomp attacks.' }, como: { pt: 'Pise em inimigos caídos até chegar a 50.', en: 'Stomp downed enemies until you reach 50.' }, dica: { pt: 'O contador pode falhar. Se não subir, repita em inimigos caídos, até que o troféu libere.', en: 'The counter can misbehave. If it does not rise, keep stomping downed enemies until it unlocks.' } },
    { ex: 'no-big-deal', tipo: 'bronze', nome: 'No Big Deal', desc: { pt: 'Mate 75 inimigos com armas de fogo.', en: 'Kill 75 enemies with firearms.' }, como: { pt: 'Mate 75 inimigos com pistola, espingarda ou rifle. Faça na primeira partida; no Novo Jogo+ você evita armas de fogo para As Close as You Like.', en: 'Kill 75 enemies with the handgun, shotgun or rifle. Do it in the first run; in New Game+ you avoid firearms for As Close as You Like.' } },
    { ex: 'blunt-force-trauma', tipo: 'bronze', nome: 'Blunt Force Trauma', desc: { pt: 'Mate 75 inimigos com armas corpo a corpo.', en: 'Kill 75 enemies with melee weapons.' }, como: { pt: 'Mate 75 inimigos com a tábua, o cano de aço ou outra arma corpo a corpo.', en: 'Kill 75 enemies with the plank, the steel pipe or another melee weapon.' } },
    { ex: 'you-never-know', tipo: 'bronze', nome: 'You Never Know...', desc: { pt: 'Tente abrir portas trancadas 50 vezes.', en: 'Try locked doors 50 times.' }, como: { pt: 'Tente abrir portas trancadas até chegar a 50 tentativas.', en: 'Try locked doors until you reach 50 attempts.' } },
    { ex: 'shattered', tipo: 'bronze', nome: 'Shattered', desc: { pt: 'Quebre 50 janelas.', en: 'Destroy 50 windows.' }, como: { pt: 'Quebre janelas pelo caminho até chegar a 50.', en: 'Break windows along the way until you reach 50.' } },
    { ex: 'making-peace', tipo: 'prata', nome: 'Making Peace', desc: { pt: 'Alcance o final "Leave".', en: 'Reach the "Leave" ending.' }, perdivel: 'atencao', como: { pt: 'Veja a receita do final Leave na aba Perdíveis (card Finais).', en: 'See the Leave ending recipe in the Missables tab (Endings card).' } },
    { ex: 'vicious-circle', tipo: 'prata', nome: 'Vicious Circle', desc: { pt: 'Alcance o final "Maria".', en: 'Reach the "Maria" ending.' }, perdivel: 'atencao', como: { pt: 'Veja a receita do final Maria na aba Perdíveis (card Finais).', en: 'See the Maria ending recipe in the Missables tab (Endings card).' } },
    { ex: 'only-way-out', tipo: 'prata', nome: 'Only Way Out', desc: { pt: 'Alcance o final "In Water".', en: 'Reach the "In Water" ending.' }, perdivel: 'atencao', como: { pt: 'Veja a receita do final In Water na aba Perdíveis (card Finais).', en: 'See the In Water ending recipe in the Missables tab (Endings card).' } },
    { ex: 'defy-even-death', tipo: 'prata', nome: 'Defy Even Death', desc: { pt: 'Alcance o final "Rebirth".', en: 'Reach the "Rebirth" ending.' }, como: { pt: 'Só no Novo Jogo+: junte quatro itens exclusivos e termine o jogo. Veja o roteiro (Etapa 2).', en: 'New Game+ only: collect four exclusive items and finish the game. See the roadmap (Step 2).' } },
    { ex: 'the-goodest-boi', tipo: 'prata', nome: 'The Goodest Boi', desc: { pt: 'Alcance o final "Dog".', en: 'Reach the "Dog" ending.' }, como: { pt: 'Só no Novo Jogo+: monte a chave de duas partes e use-a na sala de observação do Lakeview Hotel. Veja o roteiro (Etapa 2).', en: 'New Game+ only: assemble the two-part key and use it on the Lakeview Hotel observation room. See the roadmap (Step 2).' } },
    { ex: 'tinfoil-hat', tipo: 'prata', nome: 'Tinfoil Hat', desc: { pt: 'Alcance o final "UFO".', en: 'Reach the "UFO" ending.' }, como: { pt: 'Só no Novo Jogo+: pegue a Blue Gem e use-a nos quatro lugares indicados. Veja o roteiro (Etapa 2).', en: 'New Game+ only: get the Blue Gem and use it in the four listed places. See the roadmap (Step 2).' } },
    { ex: 'i-saw-that-town', tipo: 'prata', nome: 'I Saw That Town', desc: { pt: 'Termine o Novo Jogo+ em qualquer dificuldade.', en: 'Complete New Game+ on any difficulty.' }, como: { pt: 'Termine uma partida de Novo Jogo+, em qualquer dificuldade de combate e de enigmas.', en: 'Finish a New Game+ run on any combat and puzzle difficulty.' } },
    { ex: 'radio-silence', tipo: 'prata', nome: 'Radio Silence', desc: { pt: 'Termine o jogo com o rádio desligado.', en: 'Complete the game with the radio turned off.' }, perdivel: 'atencao', como: { pt: 'Desligue o rádio no menu de Itens-chave e termine a partida assim.', en: 'Turn the radio off in the Key Items menu and finish the run that way.' }, dica: { pt: 'Desligue logo depois do primeiro encontro com um inimigo. Se esquecer, dá para fazer no Novo Jogo+.', en: 'Turn it off right after the first enemy encounter. If you forget, you can do it in New Game+.' } },
    { ex: 'james-of-all-trades', tipo: 'prata', nome: 'James of All Trades', desc: { pt: 'Mate um inimigo com cada arma: tábua, cano de aço, pistola, espingarda e rifle, na mesma jogatina.', en: 'Kill one enemy each with the Wooden Plank, Steel Pipe, Handgun, Shotgun and Rifle in one playthrough.' }, perdivel: 'atencao', como: { pt: 'Na mesma partida, mate pelo menos um inimigo com cada uma das cinco armas.', en: 'In the same run, kill at least one enemy with each of the five weapons.' }, dica: { pt: 'Faça isso na primeira partida, junto de No Big Deal e Blunt Force Trauma.', en: 'Do it in the first run, together with No Big Deal and Blunt Force Trauma.' } },
    { ex: 'pieces-unarranged', tipo: 'prata', nome: 'Pieces Unarranged', desc: { pt: 'Colete todas as 26 Fotos Estranhas (Strange Photos) na mesma jogatina.', en: 'Collect all 26 Strange Photos in one playthrough.' }, perdivel: 'atencao', como: { pt: 'Colete as 26 Strange Photos na mesma partida. Veja o card Coletáveis na aba Perdíveis.', en: 'Collect all 26 Strange Photos in the same run. See the Collectibles card in the Missables tab.' } },
    { ex: 'archivist', tipo: 'prata', nome: 'Archivist', desc: { pt: 'Colete todos os 68 memorandos (Memos) na mesma jogatina.', en: 'Collect all 68 Memos in one playthrough.' }, perdivel: 'atencao', como: { pt: 'Colete os 68 Memos na mesma partida. Faça na primeira partida, não no Novo Jogo+.', en: 'Collect all 68 Memos in the same run. Do it in the first run, not in New Game+.' }, dica: { pt: 'No Novo Jogo+ um dos memorandos é trocado por outro item, por isso o mais seguro é fazer em um jogo novo.', en: 'In New Game+ one memo is swapped for another item, so the safest way is on a fresh game.' } },
    { ex: 'faster-than-fog', tipo: 'prata', nome: 'Faster Than Fog', desc: { pt: 'Termine o jogo em menos de 10 horas.', en: 'Finish the game in under 10 hours.' }, perdivel: 'atencao', como: { pt: 'Termine a história em menos de 10 horas de jogo. Faça no Novo Jogo+, com a motosserra e os enigmas já conhecidos.', en: 'Finish the story in under 10 hours of play. Do it in New Game+, with the chainsaw and the puzzles already known.' }, dica: { pt: 'Esse troféu teve um problema de contagem, corrigido em atualização do jogo (1.06). Mantenha o jogo atualizado.', en: 'This trophy had a timer bug that was fixed in a game update (1.06). Keep the game updated.' } },
    { ex: 'as-close-as-you-like', tipo: 'ouro', nome: 'As Close as You Like', desc: { pt: 'Termine o jogo sem matar inimigos com armas à distância.', en: 'Finish the game without killing enemies with ranged weapons.' }, perdivel: 'atencao', como: { pt: 'Termine a partida sem matar nenhum inimigo com pistola, espingarda ou rifle.', en: 'Finish the run without killing any enemy with the handgun, shotgun or rifle.' }, dica: { pt: 'Fica bem mais fácil no Novo Jogo+ com a motosserra.', en: 'Much easier in New Game+ with the chainsaw.' } },
    { ex: 'party-like-its-2001', tipo: 'ouro', nome: 'Party Like It\'s 2001', desc: { pt: 'Veja os finais Leave, Maria, In Water, Rebirth e Dog.', en: 'Get the Leave, Maria, In Water, Rebirth and Dog endings.' }, perdivel: 'atencao', como: { pt: 'Veja os cinco finais. O troféu é considerado o mais difícil da lista.', en: 'See all five endings. It is considered the hardest trophy on the list.' }, dica: { pt: 'Confira o contador depois de cada final: o troféu pode travar em 4 de 5.', en: 'Check the tracker after each ending: it can stall at 4 out of 5.' } },
    { ex: 'echoes', tipo: 'ouro', nome: 'Echoes', desc: { pt: 'Presencie todos os 26 Vislumbres do Passado (Glimpses of the Past) na mesma jogatina.', en: 'Witness all 26 Glimpses of the Past in one playthrough.' }, perdivel: 'atencao', como: { pt: 'Veja os 26 Glimpses of the Past na mesma partida. Veja o card Coletáveis na aba Perdíveis.', en: 'See all 26 Glimpses of the Past in the same run. See the Collectibles card in the Missables tab.' }, dica: { pt: 'Eles não são marcados nem no modo de alto contraste, e são os mais difíceis de achar.', en: 'They are not highlighted even in High Contrast mode, and they are the hardest to find.' } }
  ],
  ocultas: ['armaduras', 'dlcs', 'detalhes'],   // abas que ficam escondidas do menu
  secoesExtra: ['comparacoes', 'enigmas', 'finais', 'ngmais', 'segredos', 'documentos', 'simbolismo', 'teorias', 'radio', 'rabiscos', 'comportamentos', 'inspiracoes', 'colecionaveis'],   // páginas extras ligadas neste jogo
  rotulos: { equipamentos: { pt: 'Armas', en: 'Weapons' } },   // a aba Equipamentos aparece como Armas
  descoberto: { jogabilidade: 40, roteiro: 60, personagens: 40, bestiario: 40, equipamentos: 50, mapas: 20, curiosidades: 30, comparacoes: 40, enigmas: 60, finais: 70, ngmais: 50, segredos: 30, documentos: 30, simbolismo: 20, teorias: 20, radio: 50, rabiscos: 20, comportamentos: 50, trofeus: 90, perdiveis: 70 },
  notas: {
    perdiveis: { pt: 'Toque no card para abrir o passo a passo. As opções entre aspas e os nomes de itens estão em inglês, como no jogo original; no jogo em português o texto pode variar.', en: 'Tap a card to open its step by step. Options in quotes and item names are in English, as in the original game; in the Portuguese game the text may vary.' },
    trofeus: { pt: 'Troféus do PS5 e do PC. Raridade e EXP ainda não foram preenchidas. As descrições são resumos.', en: 'PS5 and PC trophies. Rarity and EXP are not filled in yet. Descriptions are summaries.' }
  },
  refs: {}
}
