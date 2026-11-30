'use strict'

// ══════════════════════════════════════════════════════════════════════════
// GUIA DESTE ARQUIVO — conteúdo do jogo Silent Hill 2 (remake de 2024, PS5 e PC), criado a partir do modelo novo-jogo.js
// Troféus: 44 (1 platina, 3 ouros, 12 pratas, 28 bronzes), todos offline. Os NOMES estão no original em inglês; as descrições em português e em inglês são RESUMOS escritos para este guia, não o texto oficial do PS5.
// Ainda sem % de raridade, EXP e ícones: os troféus aparecem com "sem dados" nesses campos. Para preencher, copie do Exophase/PSNProfiles para pct, exp, rar ('comum' | 'incomum' | 'raro' | 'muito-raro') e img em cada troféu.
// Perdíveis: 18 troféus pedem atenção (6 perdíveis de verdade e o resto depende de fazer tudo na mesma partida). A classificação é minha, a partir das fontes consultadas.
// ATENÇÃO: o conteúdo foi montado a partir de guias públicos e precisa ser conferido jogando. Principais pontos para testar: receitas dos finais (guias divergem sobre foto e carta da Mary), "Inner Sanctum" (perdível ou não), contador de Merciless e Party Like It's 2001.
// Abas sem conteúdo ficam em ocultas, para o visitante não ver "em preparo" no lugar de guia.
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
    { id: 'etapa-1-primeira-partida', setor: 'Jogatina 1', status: 'base', img: '',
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
    { id: 'etapa-2-novo-jogo-mais', setor: 'Jogatina 2', status: 'base', img: '',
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
    { id: 'etapa-3-limpeza', setor: 'Limpeza', status: 'base', img: '',
      t: { pt: 'Etapa 3: limpeza (opcional)', en: 'Step 3: cleanup (optional)' },
      d: { pt: 'Uma partida extra para o que ficou faltando.', en: 'An extra run for anything left over.' },
      legCapa: { pt: '', en: '' },
      corpo: [
        { h: { pt: 'O que fazer', en: 'What to do' } },
        { p: { pt: 'Se algo ficou para trás (memorandos, fotos, vislumbres ou algum final), jogue de novo. Esses coletáveis precisam estar completos <strong>na mesma partida</strong>, e não há seleção de capítulo nem volta depois da história.', en: 'If anything was left behind (memos, photos, glimpses or an ending), play again. Those collectibles must be complete <strong>in the same run</strong>, and there is no chapter select or going back after the story.' } },
        { ul: [ { pt: 'Confira o contador de Party Like It\'s 2001 depois de cada final.', en: 'Check the Party Like It\'s 2001 tracker after each ending.' }, { pt: 'Quando todos os outros 43 troféus estiverem feitos, a platina You Made Me Happy libera sozinha.', en: 'When the other 43 trophies are done, the You Made Me Happy platinum unlocks on its own.' } ] }
      ] }
  ],
  mapas: [],
  bestiario: [],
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
      jogo: [ { rot: { pt: 'Papel', en: 'Role' }, v: { pt: 'Presente nas lembranças.', en: 'Present in memories.' } } ] }
  ],
  equipamentos: [],
  armaduras: [],
  perdiveis: [
    { cor: 'rose', onde: 'Início da partida',
      t: { pt: 'No Turning Back Now: a estrada do começo', en: 'No Turning Back Now: the road at the start' },
      d: { pt: 'Logo depois de sair do banheiro, ande pela estrada até o James desistir. É a primeira coisa perdível do jogo.', en: 'Right after leaving the bathroom, walk down the road until James gives up. It is the first missable of the game.' },
      trofeus: ['no-turning-back-now'],
      passos: [
        { cap: { pt: 'Quando', en: 'When' }, t: { pt: 'Logo no começo, depois de sair do banheiro.', en: 'Right at the start, after leaving the bathroom.' } },
        { cap: { pt: 'O que fazer', en: 'What to do' }, t: { pt: 'Siga pela estrada à frente e continue andando até o James dar meia-volta sozinho.', en: 'Take the road ahead and keep walking until James turns back on his own.' } },
        { cap: { pt: 'Por que importa', en: 'Why it matters' }, t: { pt: 'Passada essa parte da história, o troféu só volta em uma nova partida.', en: 'Once you move past that part of the story, the trophy only comes back in a new run.' } }
      ] },
    { cor: 'rose', onde: 'Wood Side Apartments',
      t: { pt: 'Balões e o segredo do quarto 106', en: 'Balloons and the Room 106 secret' },
      d: { pt: 'Dois bronzes que se perdem ao sair do prédio: acertar todos os balões e descobrir o segredo do quarto 106.', en: 'Two bronzes that are lost when you leave the building: shooting all the balloons and discovering the Room 106 secret.' },
      trofeus: ['lets-not-party', 'all-seems-in-order'],
      passos: [
        { cap: { pt: 'Let\'s NOT Party!', en: 'Let\'s NOT Party!' }, t: { pt: 'Acerte todos os balões do Wood Side Apartments antes de sair do prédio.', en: 'Shoot all the balloons in Wood Side Apartments before you leave the building.' } },
        { cap: { pt: 'All Seems in Order', en: 'All Seems in Order' }, t: { pt: 'Descubra o segredo do quarto 106 antes de seguir adiante.', en: 'Discover the secret of Room 106 before moving on.' } },
        { cap: { pt: 'Proteção', en: 'Safety net' }, t: { pt: 'Faça um save manual antes de sair do prédio. Se algo escapar, você recarrega esse save.', en: 'Make a manual save before leaving the building. If anything slips, reload that save.' } }
      ] },
    { cor: 'rose', onde: 'South Vale · Pete\'s Bowl-O-Rama',
      t: { pt: 'Leftovers: a pizza do boliche', en: 'Leftovers: the bowling-alley pizza' },
      d: { pt: 'Encontre a pizza no Pete\'s Bowl-O-Rama, no oeste de South Vale, enquanto passa por ali.', en: 'Find the pizza in Pete\'s Bowl-O-Rama, in West South Vale, while you are there.' },
      trofeus: ['leftovers'],
      passos: [
        { cap: { pt: 'Onde', en: 'Where' }, t: { pt: 'Pete\'s Bowl-O-Rama, no oeste de South Vale.', en: 'Pete\'s Bowl-O-Rama, in West South Vale.' } },
        { cap: { pt: 'Proteção', en: 'Safety net' }, t: { pt: 'Faça um save manual antes de sair do local.', en: 'Make a manual save before you leave.' } }
      ] },
    { cor: 'butter', onde: 'Labirinto · nível inundado',
      t: { pt: 'Inner Sanctum: o quarto Dele', en: 'Inner Sanctum: His room' },
      d: { pt: 'No nível inundado do Labirinto, entre no quarto "Dele". Os guias divergem se é perdível; trate como se fosse.', en: 'On the Labyrinth\'s flooded level, enter His room. Guides disagree on whether it is missable; treat it as if it were.' },
      trofeus: ['inner-sanctum'],
      passos: [
        { cap: { pt: 'O que fazer', en: 'What to do' }, t: { pt: 'Entre no quarto "Dele" no nível inundado do Labirinto.', en: 'Enter His room on the Labyrinth\'s flooded level.' } },
        { cap: { pt: 'Proteção', en: 'Safety net' }, t: { pt: 'Faça um save manual antes de sair desse trecho.', en: 'Make a manual save before leaving this stretch.' } }
      ] },
    { cor: 'rose', onde: 'Lago Toluca',
      t: { pt: 'Scourge of Toluca Lake: 10 minutos no barco', en: 'Scourge of Toluca Lake: 10 minutes in the boat' },
      d: { pt: 'Enquanto rema pelo Lago Toluca, deixe o controle parado por 10 minutos. Só dá para fazer nessa travessia.', en: 'While rowing across Toluca Lake, leave the controller untouched for 10 minutes. You can only do it during that crossing.' },
      trofeus: ['scourge-of-toluca-lake'],
      passos: [
        { cap: { pt: 'O que fazer', en: 'What to do' }, t: { pt: 'Na travessia de barco, ponha o controle de lado e espere 10 minutos.', en: 'During the boat crossing, set the controller down and wait 10 minutes.' } },
        { cap: { pt: 'Cuidado', en: 'Careful' }, t: { pt: 'Faça isso na travessia de cada partida em que quiser o troféu; se terminar a travessia antes, o troféu fica para outra partida.', en: 'Do it during the crossing of each run in which you want the trophy; if you finish the crossing first, the trophy waits for another run.' } }
      ] },
    { cor: 'rose', onde: 'Lakeview Hotel · cozinha',
      t: { pt: 'It\'s Bread: a prateleira de pão', en: 'It\'s Bread: the bread shelf' },
      d: { pt: 'Na cozinha da área de funcionários do Lakeview Hotel, interaja com a prateleira de pão antes de sair do hotel.', en: 'In the Lakeview Hotel employee-area kitchen, interact with the bread shelf before you leave the hotel.' },
      trofeus: ['its-bread'],
      passos: [
        { cap: { pt: 'Onde', en: 'Where' }, t: { pt: 'Cozinha da área de funcionários do Lakeview Hotel.', en: 'Employee-area kitchen of the Lakeview Hotel.' } },
        { cap: { pt: 'Proteção', en: 'Safety net' }, t: { pt: 'Faça um save manual antes de sair do hotel.', en: 'Make a manual save before leaving the hotel.' } }
      ] },
    { cor: 'butter', onde: 'Toda a partida · coletáveis',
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
    { cor: 'butter', onde: 'Finais',
      t: { pt: 'Os finais: cada um com sua receita', en: 'The endings: each with its own recipe' },
      d: { pt: 'O jogo não pergunta qual final você quer: ele depende de como você joga e do que examina. Leave, Maria e In Water saem na primeira partida; Rebirth, Dog e UFO exigem o Novo Jogo+.', en: 'The game never asks which ending you want: it depends on how you play and what you examine. Leave, Maria and In Water come in the first run; Rebirth, Dog and UFO need New Game+.' },
      trofeus: ['making-peace', 'vicious-circle', 'only-way-out', 'party-like-its-2001'],
      passos: [
        { cap: { pt: 'Antes de tudo', en: 'First of all' }, t: { pt: 'Faça um save manual perto do fim, antes do trecho final do jogo, e recarregue-o para ver os três finais da primeira partida.', en: 'Make a manual save near the end, before the final stretch of the game, and reload it to see the three first-run endings.' } },
        { cap: { pt: 'Leave', en: 'Leave' }, t: { pt: 'Cure o James sempre que puder, escolha a Snake Coin, use a Rotten Apple no quebra-cabeça do espelho do Lakeview Hotel e passe pela porta com o Rust-Colored Egg. Ouça a conversa inteira com a Mary no corredor, passe o mínimo de tempo com a Maria e evite matar inimigos quando der.', en: 'Heal James whenever you can, pick the Snake Coin, use the Rotten Apple in the Lakeview Hotel mirror puzzle and go through the door with the Rust-Colored Egg. Listen to the full conversation with Mary in the corridor, spend as little time with Maria as possible and avoid killing enemies when you can.' }, sub: [ { pt: 'Os guias divergem sobre examinar a foto e a carta da Mary: alguns mandam examinar de vez em quando, outros mandam evitar. Se o final não vier, recarregue o save e teste o outro caminho.', en: 'Guides disagree about examining Mary\'s photo and letter: some say to examine them now and then, others say to avoid them. If the ending does not come, reload your save and try the other way.' } ] },
        { cap: { pt: 'In Water', en: 'In Water' }, t: { pt: 'Jogue agressivo e deixe o James com pouca vida por bastante tempo. Escolha a Man Coin, use a Rotten Apple no espelho, passe pela porta com o Rust-Colored Egg e ouça a conversa inteira com a Mary no corredor. Interaja várias vezes com a Angela\'s Knife no inventário e passe o mínimo de tempo com a Maria.', en: 'Play aggressively and leave James at low health for long stretches. Pick the Man Coin, use the Rotten Apple on the mirror, go through the door with the Rust-Colored Egg and listen to the full conversation with Mary in the corridor. Interact with Angela\'s Knife in your inventory several times and spend as little time with Maria as possible.' } },
        { cap: { pt: 'Maria', en: 'Maria' }, t: { pt: 'Fique com a Maria e proteja-a para ela levar o mínimo de dano. Escolha a Woman Coin, use a Ripe Apple no espelho e passe pela porta com o Scarlet Egg. Veja como ela está no hospital e no Labirinto, e ouça as conversas opcionais com ela no oeste de South Vale. Não examine a foto e a carta da Mary nem ouça a conversa do corredor.', en: 'Stay with Maria and protect her so she takes minimal damage. Pick the Woman Coin, use the Ripe Apple on the mirror and go through the door with the Scarlet Egg. Check on her in the hospital and in the Labyrinth, and listen to her optional conversations in West South Vale. Do not examine Mary\'s photo and letter or listen to the corridor conversation.' } },
        { cap: { pt: 'Party Like It\'s 2001', en: 'Party Like It\'s 2001' }, t: { pt: 'Confira o contador do troféu depois de cada final: houve relatos de ele travar em 4 de 5. Os itens e passos do Rebirth, Dog e UFO estão no roteiro (Etapa 2).', en: 'Check the trophy tracker after each ending: there were reports of it stalling at 4 out of 5. The Rebirth, Dog and UFO items and steps are in the roadmap (Step 2).' } }
      ] },
    { cor: 'butter', onde: 'Estilo de jogo',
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
      corpo: [ { h: { pt: 'O que já existe', en: 'What already exists' } }, { ul: [ { pt: 'Visão geral e jogabilidade.', en: 'Overview and gameplay.' }, { pt: 'Roteiro em três etapas e perdíveis.', en: 'Three-step roadmap and missables.' }, { pt: 'Lista dos 44 troféus e seis personagens.', en: 'The 44-trophy list and six characters.' } ] } ] }
  ],
  trilha: [],
  detalhes: [],
  curiosidades: [],
  desenvolvedores: [],
  trofeus: [
    { ex: 'you-made-me-happy', tipo: 'platina', nome: 'You Made Me Happy', desc: { pt: 'Conquiste todos os outros 43 troféus.', en: 'Earn all the other 43 trophies.' } },
    { ex: 'no-turning-back-now', tipo: 'bronze', nome: 'No Turning Back Now', desc: { pt: 'Siga pela estrada depois de sair do banheiro, no início, até o James desistir e voltar.', en: 'Head up the road after leaving the bathroom at the start until James turns back.' }, perdivel: true, como: { pt: 'Logo no começo, ao sair do banheiro, vá pela estrada em frente e continue andando até o James dar meia-volta sozinho.', en: 'Right at the start, after leaving the bathroom, take the road ahead and keep walking until James turns back on his own.' }, dica: { pt: 'É perdível: a lista de troféus marca como perdível. Faça logo no início.', en: 'It is missable. Do it right at the start.' } },
    { ex: 'enjoy-your-stay', tipo: 'bronze', nome: 'Enjoy Your Stay', desc: { pt: 'Chegue a Silent Hill.', en: 'Reach Silent Hill.' }, como: { pt: 'Automático, pela história.', en: 'Automatic, through the story.' } },
    { ex: 'nice-and-cozy', tipo: 'bronze', nome: 'Nice and Cozy', desc: { pt: 'Chegue ao Wood Side Apartments.', en: 'Reach Wood Side Apartments.' }, como: { pt: 'Automático, pela história.', en: 'Automatic, through the story.' } },
    { ex: 'lets-not-party', tipo: 'bronze', nome: 'Let\'s NOT Party!', desc: { pt: 'Acerte todos os balões do Wood Side Apartments.', en: 'Shoot all the balloons in Wood Side Apartments.' }, perdivel: true, como: { pt: 'Acerte todos os balões dentro do Wood Side Apartments antes de sair do prédio.', en: 'Shoot every balloon inside Wood Side Apartments before you leave the building.' }, dica: { pt: 'Faça um save manual antes de sair do prédio.', en: 'Make a manual save before leaving the building.' } },
    { ex: 'otherworldly', tipo: 'bronze', nome: 'Otherworldly', desc: { pt: 'Entre no Outro Mundo pela primeira vez.', en: 'Enter the Otherworld for the first time.' }, como: { pt: 'Automático, pela história.', en: 'Automatic, through the story.' } },
    { ex: 'passed', tipo: 'bronze', nome: 'Passed', desc: { pt: 'Saia do Blue Creek Apartments.', en: 'Leave Blue Creek Apartments.' }, como: { pt: 'Automático, pela história.', en: 'Automatic, through the story.' } },
    { ex: 'uncanny', tipo: 'bronze', nome: 'Uncanny', desc: { pt: 'Conheça a Maria.', en: 'Meet Maria.' }, como: { pt: 'Automático, pela história.', en: 'Automatic, through the story.' } },
    { ex: 'all-seems-in-order', tipo: 'bronze', nome: 'All Seems in Order', desc: { pt: 'Descubra o segredo do quarto 106.', en: 'Discover the secret of Room 106.' }, perdivel: true, como: { pt: 'Descubra o segredo do quarto 106 antes de seguir adiante.', en: 'Discover the secret of Room 106 before moving on.' }, dica: { pt: 'Faça um save manual antes de sair da área.', en: 'Make a manual save before leaving the area.' } },
    { ex: 'leftovers', tipo: 'bronze', nome: 'Leftovers', desc: { pt: 'Encontre a pizza no Pete\'s Bowl-O-Rama.', en: 'Find the pizza in Pete\'s Bowl-O-Rama.' }, perdivel: true, como: { pt: 'Encontre a pizza no Pete\'s Bowl-O-Rama, no oeste de South Vale, enquanto passa por ali.', en: 'Find the pizza in Pete\'s Bowl-O-Rama, in West South Vale, while you are there.' }, dica: { pt: 'Faça um save manual antes de sair de lá.', en: 'Make a manual save before you leave.' } },
    { ex: 'admitted', tipo: 'bronze', nome: 'Admitted', desc: { pt: 'Chegue ao Hospital Brookhaven.', en: 'Reach Brookhaven Hospital.' }, como: { pt: 'Automático, pela história.', en: 'Automatic, through the story.' } },
    { ex: 'nightmare-fuel', tipo: 'bronze', nome: 'Nightmare Fuel', desc: { pt: 'Derrote o Flesh Lip.', en: 'Defeat the Flesh Lip.' }, como: { pt: 'Derrote o chefe Flesh Lip.', en: 'Defeat the Flesh Lip boss.' } },
    { ex: 'alone-again', tipo: 'bronze', nome: 'Alone Again', desc: { pt: 'Sobreviva à perseguição no fim do Hospital Brookhaven.', en: 'Survive the chase at the end of Brookhaven Hospital.' }, como: { pt: 'Automático, ao escapar da perseguição no fim do hospital.', en: 'Automatic, by escaping the chase at the end of the hospital.' } },
    { ex: 'into-the-abyss', tipo: 'bronze', nome: 'Into the Abyss', desc: { pt: 'Chegue ao fim da longa escadaria da Sociedade Histórica.', en: 'Reach the bottom of the long staircase in the Historical Society.' }, como: { pt: 'Automático, pela história.', en: 'Automatic, through the story.' } },
    { ex: 'unforgivable', tipo: 'bronze', nome: 'Unforgivable', desc: { pt: 'Derrote o Abstract Daddy.', en: 'Defeat Abstract Daddy.' }, como: { pt: 'Derrote o chefe Abstract Daddy.', en: 'Defeat the Abstract Daddy boss.' } },
    { ex: 'inner-sanctum', tipo: 'bronze', nome: 'Inner Sanctum', desc: { pt: 'Entre no quarto "Dele", no nível inundado do Labirinto.', en: 'Enter His room on the Labyrinth\'s flooded level.' }, perdivel: 'atencao', como: { pt: 'No nível inundado do Labirinto, entre no quarto "Dele".', en: 'On the flooded level of the Labyrinth, enter His room.' }, dica: { pt: 'Os guias divergem se é perdível. Por garantia, faça um save manual antes de sair desse trecho.', en: 'Guides disagree on whether it is missable. To be safe, make a manual save before leaving this stretch.' } },
    { ex: 'a-human-being', tipo: 'bronze', nome: 'A Human Being', desc: { pt: 'Mate o Eddie.', en: 'Kill Eddie.' }, como: { pt: 'Automático, pela história.', en: 'Automatic, through the story.' } },
    { ex: 'glimmer-of-hope', tipo: 'bronze', nome: 'Glimmer of Hope', desc: { pt: 'Chegue ao Lakeview Hotel.', en: 'Reach Lakeview Hotel.' }, como: { pt: 'Automático, pela história.', en: 'Automatic, through the story.' } },
    { ex: 'scourge-of-toluca-lake', tipo: 'bronze', nome: 'Scourge of Toluca Lake', desc: { pt: 'Passe 10 minutos remando no Lago Toluca, sem mexer no controle.', en: 'Spend 10 minutes rowing on Toluca Lake with the controller set down.' }, perdivel: true, como: { pt: 'No Lago Toluca, enquanto rema, deixe o controle parado por 10 minutos.', en: 'On Toluca Lake, while rowing, leave the controller untouched for 10 minutes.' }, dica: { pt: 'É perdível: faça na única vez que você rema pelo lago, em cada partida.', en: 'It is missable: do it the one time you row across the lake in each run.' } },
    { ex: 'truly-special', tipo: 'bronze', nome: 'Truly Special', desc: { pt: 'Chegue ao quarto 312.', en: 'Enter Room 312.' }, como: { pt: 'Automático, pela história.', en: 'Automatic, through the story.' } },
    { ex: 'its-bread', tipo: 'bronze', nome: 'It\'s Bread', desc: { pt: 'Interaja com a prateleira de pão na cozinha do Lakeview Hotel.', en: 'Interact with the bread shelf in the Lakeview Hotel kitchen.' }, perdivel: true, como: { pt: 'Na cozinha da área de funcionários do Lakeview Hotel, interaja com a prateleira de pão.', en: 'In the Lakeview Hotel employee-area kitchen, interact with the bread shelf.' }, dica: { pt: 'Faça um save manual antes de sair do hotel.', en: 'Make a manual save before leaving the hotel.' } },
    { ex: 'obsolete', tipo: 'bronze', nome: 'Obsolete', desc: { pt: 'Derrote os dois Pyramid Heads no Lakeview Hotel.', en: 'Defeat the two Pyramid Heads in Lakeview Hotel.' }, como: { pt: 'Derrote os dois Pyramid Heads na luta do Lakeview Hotel.', en: 'Defeat the two Pyramid Heads in the Lakeview Hotel fight.' } },
    { ex: 'that-part-of-me', tipo: 'bronze', nome: 'That Part of Me', desc: { pt: 'Derrote o chefe final.', en: 'Defeat the final boss.' }, como: { pt: 'Derrote o chefe final.', en: 'Defeat the final boss.' } },
    { ex: 'lumberjack', tipo: 'bronze', nome: 'Lumberjack', desc: { pt: 'Encontre a motosserra.', en: 'Find the chainsaw.' }, como: { pt: 'Só no Novo Jogo+: a motosserra fica no Silent Hill Ranch.', en: 'New Game+ only: the chainsaw is at Silent Hill Ranch.' }, dica: { pt: 'Pegue-a cedo no Novo Jogo+: ela ajuda em As Close as You Like e Faster Than Fog.', en: 'Grab it early in New Game+: it helps with As Close as You Like and Faster Than Fog.' } },
    { ex: 'merciless', tipo: 'bronze', nome: 'Merciless', desc: { pt: 'Finalize 50 inimigos com pisões.', en: 'Finish off 50 enemies with stomp attacks.' }, como: { pt: 'Pise em inimigos caídos até chegar a 50.', en: 'Stomp downed enemies until you reach 50.' }, dica: { pt: 'Alguns jogadores relatam que o contador falha. Se não subir, repita em inimigos caídos, até que o troféu libere.', en: 'Some players report the counter misbehaving. If it does not rise, keep stomping downed enemies until it unlocks.' } },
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
    { ex: 'party-like-its-2001', tipo: 'ouro', nome: 'Party Like It\'s 2001', desc: { pt: 'Veja os finais Leave, Maria, In Water, Rebirth e Dog.', en: 'Get the Leave, Maria, In Water, Rebirth and Dog endings.' }, perdivel: 'atencao', como: { pt: 'Veja os cinco finais. O troféu é considerado o mais difícil da lista.', en: 'See all five endings. It is considered the hardest trophy on the list.' }, dica: { pt: 'Confira o contador depois de cada final: houve relatos do troféu travar em 4 de 5.', en: 'Check the tracker after each ending: there were reports of it stalling at 4 out of 5.' } },
    { ex: 'echoes', tipo: 'ouro', nome: 'Echoes', desc: { pt: 'Presencie todos os 26 Vislumbres do Passado (Glimpses of the Past) na mesma jogatina.', en: 'Witness all 26 Glimpses of the Past in one playthrough.' }, perdivel: 'atencao', como: { pt: 'Veja os 26 Glimpses of the Past na mesma partida. Veja o card Coletáveis na aba Perdíveis.', en: 'See all 26 Glimpses of the Past in the same run. See the Collectibles card in the Missables tab.' }, dica: { pt: 'Eles não são marcados nem no modo de alto contraste, e são os mais difíceis de achar.', en: 'They are not highlighted even in High Contrast mode, and they are the hardest to find.' } }
  ],
  ocultas: ['vozes', 'equipamentos', 'armaduras', 'bestiario', 'dlcs', 'mapas', 'trilha', 'detalhes', 'curiosidades', 'desenvolvedores'],   // abas que ficam escondidas do menu
  secoesExtra: [],
  descoberto: { jogabilidade: 40, roteiro: 60, personagens: 30, trofeus: 90, perdiveis: 70 },
  notas: {
    perdiveis: { pt: 'Toque no card para abrir o passo a passo. As opções entre aspas e os nomes de itens estão em inglês, como no jogo original; no jogo em português o texto pode variar.', en: 'Tap a card to open its step by step. Options in quotes and item names are in English, as in the original game; in the Portuguese game the text may vary.' },
    trofeus: { pt: 'Troféus do PS5 e do PC. Raridade e EXP ainda não foram preenchidas. As descrições são resumos.', en: 'PS5 and PC trophies. Rarity and EXP are not filled in yet. Descriptions are summaries.' }
  },
  refs: {}
}
