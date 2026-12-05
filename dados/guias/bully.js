'use strict'

// ═══════════════════════════════════════
// GUIA DESTE ARQUIVO — Bully (Rockstar, 2006; versão de PS4/PS5), criado a partir do modelo novo-jogo.js.
// BASE ENXUTA: só o sistema e o essencial. Seção com [] mostra "em preparo" no site. Tudo que começa com "Exemplo:" é para trocar.
// Abas escondidas (ocultas) porque o jogo não precisa delas por enquanto: modos, vozes, equipamentos, armaduras, bestiario, personagens,
// perdiveis, dlcs, trilha, detalhes, curiosidades, desenvolvedores. Para ligar uma, tire o nome da lista ocultas no fim do arquivo.
// ═══════════════════════════════════════
JOGOS['bully'] = {
  atualizado: '2026-12-02',
  img: '',                       // capa: 'imagens/bully.jpg'. Vazio = capa colorida com a primeira letra
  abertura: [
    { pt: '<strong>Bully</strong> (Rockstar, 2006) é a aventura de <strong>Jimmy Hopkins</strong> na escola Bullworth Academy. A versão de PlayStation 4 (jogável também no PS5) tem <strong>troféus com platina</strong>, todos offline. Este guia está em <strong>base</strong>: o sistema já funciona e o conteúdo entra aos poucos.', en: '<strong>Bully</strong> (Rockstar, 2006) is <strong>Jimmy Hopkins</strong>\' adventure at Bullworth Academy. The PlayStation 4 version (also playable on PS5) has <strong>trophies with a platinum</strong>, all offline. This guide is a <strong>base</strong>: the system already works and the content is added little by little.' }
  ],
  visaoGeral: [
    { h: { pt: 'O jogo em poucas linhas', en: 'The game in a few lines' } },
    { p: { pt: '<strong>Bully</strong> é um jogo de mundo aberto da Rockstar. Você é o Jimmy, aluno novo de um internato, e divide o tempo entre as <strong>aulas</strong>, as <strong>missões da história</strong> e as <strong>tarefas livres</strong> pela cidade de Bullworth.', en: '<strong>Bully</strong> is an open-world game by Rockstar. You are Jimmy, the new student at a boarding school, and you split your time between <strong>classes</strong>, <strong>story missions</strong> and <strong>free tasks</strong> around the town of Bullworth.' } },
    { h: { pt: 'Ficha técnica', en: 'Fact sheet' } },
    { ul: [
      { pt: '<strong>Desenvolvimento e publicação:</strong> Rockstar.', en: '<strong>Developer and publisher:</strong> Rockstar.' },
      { pt: '<strong>Original:</strong> 2006, PlayStation 2. A versão de PS4 é o jogo original relançado e vale também no PS5.', en: '<strong>Original:</strong> 2006, PlayStation 2. The PS4 version is the original game re-released and also works on PS5.' },
      { pt: '<strong>Troféus:</strong> com platina, todos offline (a lista completa entra na aba Troféus).', en: '<strong>Trophies:</strong> with a platinum, all offline (the full list goes in the Trophies tab).' }
    ] },
    { h: { pt: 'O que importa para a platina', en: 'What matters for the platinum' } },
    { ul: [
      { pt: 'Exemplo: a história principal libera quase tudo; o resto é limpar tarefas livres e colecionáveis.', en: 'Example: the main story unlocks almost everything; the rest is clearing free tasks and collectibles.' },
      { pt: 'Exemplo: itens para decorar o quarto do Jimmy aparecem depois de certas missões, então vale seguir a história antes de caçar tudo.', en: 'Example: items to decorate Jimmy\'s room appear after certain missions, so it pays to follow the story before hunting everything.' }
    ] }
  ],
  jogabilidade: [
    { h: { pt: 'Exemplo: rotina do dia', en: 'Example: daily routine' } },
    { p: { pt: 'Escreva aqui como funciona o ciclo do jogo (aulas, horários, tarefas). Use <strong>negrito</strong> para destacar.', en: 'Write here how the game loop works (classes, schedule, tasks). Use <strong>bold</strong> to highlight.' } },
    { ul: [ { pt: 'Item de lista de exemplo.', en: 'Example list item.' } ] }
  ],
  roteiro: [                     // aba "Guia": o roteiro em etapas; status 'base' = rascunho
    { id: 'etapa-1-historia', setor: 'Etapa 1', status: 'base', img: '',
      t: { pt: 'Etapa 1: história principal', en: 'Step 1: main story' },
      d: { pt: 'Exemplo: termine a história seguindo as missões e as aulas; é daqui que vem a maior parte dos troféus.', en: 'Example: finish the story following the missions and classes; most trophies come from here.' },
      legCapa: { pt: '', en: '' },
      corpo: [ { h: { pt: 'Exemplo: o que fazer', en: 'Example: what to do' } }, { p: { pt: 'Descreva o passo aqui.', en: 'Describe the step here.' } } ] },
    { id: 'etapa-2-limpeza', setor: 'Etapa 2', status: 'base', img: '',
      t: { pt: 'Etapa 2: limpar o que sobrou', en: 'Step 2: clean up what is left' },
      d: { pt: 'Exemplo: colecionáveis, tarefas livres e a decoração do quarto.', en: 'Example: collectibles, free tasks and the room decoration.' },
      legCapa: { pt: '', en: '' },
      corpo: [ { h: { pt: 'Exemplo: o que fazer', en: 'Example: what to do' } }, { p: { pt: 'Descreva o passo aqui.', en: 'Describe the step here.' } } ] }
  ],
  mapas: [                       // t = nome, d = descrição, href = link do mapa
    { t: { pt: 'Exemplo: mapa de Bullworth', en: 'Example: Bullworth map' }, d: { pt: 'Descrição curta.', en: 'Short description.' }, href: '#jogo/bully/mapas' }
  ],
  bestiario: [],
  personagens: [],
  equipamentos: [],
  armaduras: [],
  trofeus: [               // a lista de troféus; formato nos comentários do guia do Abiotic Factor e no Silent Hill 2. Ícones em Images/TROFÉUS/BULLY/
    { ex: '134360-valedictorian', tipo: 'platina', nome: 'Valedictorian', desc: { pt: 'Desbloqueie todos os troféus.', en: 'Unlock every trophy.' }, img: 'Images/TROFÉUS/BULLY/db5458.webp' },
    { ex: '134361-after-hours', tipo: 'bronze', nome: 'After Hours', desc: { pt: 'Passe 5 horas fora após o toque de recolher.', en: 'Spend 5 hours out after curfew.' }, img: 'Images/TROFÉUS/BULLY/jej4j4.webp' },
    { ex: '134362-green-thumbs-up', tipo: 'bronze', nome: 'Green Thumbs Up', desc: { pt: 'Colha 50 flores.', en: 'Pick 50 flowers.' }, img: 'Images/TROFÉUS/BULLY/1jdgde.webp' },
    { ex: '134363-casanova', tipo: 'bronze', nome: 'Casanova', desc: { pt: 'Receba 25 beijos.', en: 'Receive 25 kisses.' }, img: 'Images/TROFÉUS/BULLY/36ejee.webp' },
    { ex: '134364-eggsellent', tipo: 'bronze', nome: 'Eggsellent!', desc: { pt: 'Jogue ovos em 25 carros.', en: 'Egg 25 cars.' }, img: 'Images/TROFÉUS/BULLY/75ege8.webp' },
    { ex: '134365-kickin-the-balls', tipo: 'bronze', nome: 'Kickin\' the Balls', desc: { pt: 'Chute 100 bolas de futebol.', en: 'Kick 100 soccer balls.' }, img: 'Images/TROFÉUS/BULLY/5g464d.webp' },
    { ex: '134366-watch-your-step', tipo: 'bronze', nome: 'Watch Your Step', desc: { pt: 'Faça 25 pessoas tropeçarem com bolinhas de gude.', en: 'Trip 25 people with marbles.' }, img: 'Images/TROFÉUS/BULLY/0jgbge.webp' },
    { ex: '134367-dual-nebula', tipo: 'bronze', nome: 'Dual Nebula', desc: { pt: 'Alcance uma pontuação alta nos fliperamas Consumo, Nut Shots e Monkey Fling.', en: 'Achieve a high score on Consumo, Nut Shots, and Monkey Fling arcade games.' }, img: 'Images/TROFÉUS/BULLY/80gegd.webp' },
    { ex: '134368-down-for-the-count', tipo: 'bronze', nome: 'Down for the Count', desc: { pt: 'Nocauteie 200 oponentes.', en: 'Knock out 200 opponents.' }, img: 'Images/TROFÉUS/BULLY/eg467d.webp' },
    { ex: '134369-soda-licious', tipo: 'bronze', nome: 'Soda \'Licious', desc: { pt: 'Compre 100 refrigerantes.', en: 'Buy 100 sodas.' }, img: 'Images/TROFÉUS/BULLY/4b3480.webp' },
    { ex: '134370-speed-freak', tipo: 'bronze', nome: 'Speed Freak', desc: { pt: 'Complete as corridas de kart do parque de diversões (Carnival).', en: 'Complete Carnival Go Kart Races.' }, img: 'Images/TROFÉUS/BULLY/636b87.webp' },
    { ex: '134371-helping-hand', tipo: 'bronze', nome: 'Helping Hand', desc: { pt: 'Complete 10 missões de recados (Errand).', en: 'Complete 10 Errand missions.' }, img: 'Images/TROFÉUS/BULLY/b40ej6.webp' },
    { ex: '134372-little-angel', tipo: 'bronze', nome: 'Little Angel', desc: { pt: 'Complete 20 missões de recados (Errand).', en: 'Complete 20 Errand missions.' }, img: 'Images/TROFÉUS/BULLY/g5eg65.webp' },
    { ex: '134373-keener', tipo: 'bronze', nome: 'Keener', desc: { pt: 'Complete três aulas.', en: 'Complete three classes.' }, img: 'Images/TROFÉUS/BULLY/db5438.webp' },
    { ex: '134374-teachers-pet', tipo: 'bronze', nome: 'Teacher\'s Pet', desc: { pt: 'Complete seis aulas.', en: 'Complete six classes.' }, img: 'Images/TROFÉUS/BULLY/jej4d4.webp' },
    { ex: '134375-popularity-contest', tipo: 'bronze', nome: 'Popularity Contest', desc: { pt: 'Conquiste 100% de respeito de 2 grupos ao mesmo tempo.', en: 'Gain 100% respect from 2 cliques simultaneously.' }, img: 'Images/TROFÉUS/BULLY/1jdg8e.webp' },
    { ex: '134376-the-expert-bicycle-thief', tipo: 'bronze', nome: 'The (Expert) Bicycle Thief', desc: { pt: 'Roube 20 bicicletas.', en: 'Jack 20 bicycles.' }, img: 'Images/TROFÉUS/BULLY/36ej8e.webp' },
    { ex: '134377-pole-position', tipo: 'bronze', nome: 'Pole Position', desc: { pt: 'Complete as corridas de kart nas ruas.', en: 'Complete go kart street races.' }, img: 'Images/TROFÉUS/BULLY/75eg88.webp' },
    { ex: '134378-green-thumb', tipo: 'bronze', nome: 'Green Thumb', desc: { pt: 'Corte a grama 10 vezes.', en: 'Mow the lawn 10 times.' }, img: 'Images/TROFÉUS/BULLY/5g468d.webp' },
    { ex: '134379-rich-kid-blues', tipo: 'bronze', nome: 'Rich Kid Blues', desc: { pt: 'Tenha $1.000 em dinheiro no bolso.', en: 'Have $1,000 in pocket change.' }, img: 'Images/TROFÉUS/BULLY/0jgb8e.webp' },
    { ex: '134380-freshman', tipo: 'bronze', nome: 'Freshman', desc: { pt: 'Complete o Capítulo 1.', en: 'Complete Chapter 1.' }, img: 'Images/TROFÉUS/BULLY/80ge8d.webp' },
    { ex: '134381-sophomore', tipo: 'bronze', nome: 'Sophomore', desc: { pt: 'Complete o Capítulo 2.', en: 'Complete Chapter 2.' }, img: 'Images/TROFÉUS/BULLY/eg46bd.webp' },
    { ex: '134382-junior', tipo: 'bronze', nome: 'Junior', desc: { pt: 'Complete o Capítulo 3.', en: 'Complete Chapter 3.' }, img: 'Images/TROFÉUS/BULLY/4b34g0.webp' },
    { ex: '134383-senior', tipo: 'bronze', nome: 'Senior', desc: { pt: 'Complete o Capítulo 4.', en: 'Complete Chapter 4.' }, img: 'Images/TROFÉUS/BULLY/636bj7.webp' },
    { ex: '134384-skate-pro', tipo: 'prata', nome: 'Skate Pro', desc: { pt: 'Percorra 50.000 metros de skate.', en: 'Travel 50,000 meters on the skateboard.' }, img: 'Images/TROFÉUS/BULLY/b40e56.webp' },
    { ex: '134385-smart-mouth', tipo: 'prata', nome: 'Smart Mouth', desc: { pt: 'Diga 100 provocações.', en: 'Say 100 taunts.' }, img: 'Images/TROFÉUS/BULLY/g5egd5.webp' },
    { ex: '134386-smell-ya-later', tipo: 'prata', nome: 'Smell Ya Later', desc: { pt: 'Acerte pessoas com bombas de fedor 50 vezes.', en: 'Hit people with stink bombs 50 times.' }, img: 'Images/TROFÉUS/BULLY/db5468.webp' },
    { ex: '134387-skidmark', tipo: 'prata', nome: 'Skidmark', desc: { pt: 'Dê 50 cuecadas.', en: 'Give 50 wedgies.' }, img: 'Images/TROFÉUS/BULLY/jej434.webp' },
    { ex: '134388-glass-dismissed', tipo: 'prata', nome: 'Glass Dismissed', desc: { pt: 'Quebre 300 garrafas no tiro ao alvo.', en: 'Break 300 bottles of the shooting gallery.' }, img: 'Images/TROFÉUS/BULLY/1jdg4e.webp' },
    { ex: '134389-mommas-boy', tipo: 'prata', nome: 'Momma\'s Boy', desc: { pt: 'Complete 30 missões de recados (Errand).', en: 'Complete 30 Errand missions.' }, img: 'Images/TROFÉUS/BULLY/36ejbe.webp' },
    { ex: '134390-marathon', tipo: 'prata', nome: 'Marathon', desc: { pt: 'Percorra 100.000 metros a pé.', en: 'Travel 100,000 meters on foot.' }, img: 'Images/TROFÉUS/BULLY/75eg18.webp' },
    { ex: '134391-the-wheel-deal', tipo: 'prata', nome: 'The Wheel Deal', desc: { pt: 'Faça 200 empinadas com a bicicleta.', en: 'Perform 200 wheelies on the bike.' }, img: 'Images/TROFÉUS/BULLY/5g46dd.webp' },
    { ex: '134392-sharp-dressed-man', tipo: 'prata', nome: 'Sharp Dressed Man', desc: { pt: 'Compre 250 peças de roupa.', en: 'Purchase 250 clothing items.' }, img: 'Images/TROFÉUS/BULLY/0jgb5e.webp' },
    { ex: '134393-tour-de-bullworth', tipo: 'prata', nome: 'Tour de Bullworth', desc: { pt: 'Percorra 100 km de bicicleta.', en: 'Travel 100 km on the bike.' }, img: 'Images/TROFÉUS/BULLY/80ge3d.webp' },
    { ex: '134394-graduate', tipo: 'ouro', nome: 'Graduate', desc: { pt: 'Complete o Capítulo 5.', en: 'Complete Chapter 5.' }, img: 'Images/TROFÉUS/BULLY/eg465d.webp' },
    { ex: '134395-problem-child', tipo: 'ouro', nome: 'Problem Child', desc: { pt: 'Acumule 160.000 pontos de encrenca.', en: 'Amass 160,000 trouble points.' }, img: 'Images/TROFÉUS/BULLY/4b34d0.webp' },
    { ex: '134396-kleptomania', tipo: 'ouro', nome: 'Kleptomania', desc: { pt: 'Adquira todos os troféus do quarto.', en: 'Acquire all room trophies.' }, img: 'Images/TROFÉUS/BULLY/636b17.webp' },
    { ex: '134397-boy-genius', tipo: 'ouro', nome: 'Boy Genius', desc: { pt: 'Complete todas as 5 aulas de cada matéria.', en: 'Complete all 5 classes for every subject.' }, img: 'Images/TROFÉUS/BULLY/b40e16.webp' }
  ],
  perdiveis: [],
  novidades: [
    { id: 'guia-criado', badge: 'novo', data: '2026-12-02', img: '',
      t: { pt: 'Guia criado', en: 'Guide created' }, d: { pt: 'Base do guia do Bully no ar: Visão geral, Jogabilidade, Guia, Mapas e Troféus.', en: 'Bully guide base is live: Overview, Gameplay, Guide, Maps and Trophies.' }, legCapa: { pt: '', en: '' },
      corpo: [ { h: { pt: 'O que já existe', en: 'What already exists' } }, { p: { pt: 'O sistema das abas está pronto. Os troféus e o roteiro completo entram nas próximas atualizações.', en: 'The tab system is ready. Trophies and the full walkthrough come in the next updates.' } } ] }
  ],
  trilha: [],
  detalhes: [],
  curiosidades: [],
  desenvolvedores: [
        { nome: 'Sam Houser', cargo: { pt: 'Produtor executivo', en: 'Executive Producer' },
          neste: { pt: 'Produtor executivo de Bully. A função era de supervisão executiva em nome da Rockstar, não a produção diária da equipe de Vancouver.', en: 'Executive producer of Bully. The role was executive oversight on behalf of Rockstar, not the day-to-day production of the Vancouver team.' },
          bio: { pt: 'Nos outros jogos da Rockstar listados abaixo, seus créditos são, em geral, executivos. Fonte dos créditos: MobyGames.', en: 'On the other Rockstar games listed below, his credits are generally executive ones. Credits source: MobyGames.' },
          trabalhos: [
            { t: 'Grand Theft Auto III', tipo: 'jogo' }, { t: 'Grand Theft Auto: Vice City', tipo: 'jogo' }, { t: 'Grand Theft Auto: San Andreas', tipo: 'jogo' },
            { t: 'The Warriors', tipo: 'jogo' }, { t: 'Grand Theft Auto IV', tipo: 'jogo' }, { t: 'Red Dead Redemption', tipo: 'jogo' },
            { t: 'L.A. Noire', tipo: 'jogo' }, { t: 'Max Payne 3', tipo: 'jogo' }, { t: 'Grand Theft Auto V', tipo: 'jogo' }, { t: 'Red Dead Redemption 2', tipo: 'jogo' }
          ] },
        { nome: 'Dan Houser', cargo: { pt: 'Criador do conceito e roteirista', en: 'Concept creator and Writer' }, area: ['roteiro', 'direcao'],
          neste: { pt: 'Concebeu o conceito do jogo e escreveu a história com Jacob Krarup. Nos créditos, também aparece como VP of Creative na Rockstar Games.', en: 'Came up with the game\'s concept and wrote the story with Jacob Krarup. In the credits he also appears as VP of Creative at Rockstar Games.' },
          bio: { pt: 'Participou como roteirista em diversos títulos da Rockstar e também teve funções criativas e de produção, segundo os créditos do MobyGames.', en: 'Worked as a writer on several Rockstar titles and also held creative and production roles, according to the MobyGames credits.' },
          trabalhos: [
            { t: 'Grand Theft Auto III', tipo: 'jogo' }, { t: 'Grand Theft Auto: Vice City', tipo: 'jogo' }, { t: 'Grand Theft Auto: San Andreas', tipo: 'jogo' },
            { t: 'Grand Theft Auto IV', tipo: 'jogo' }, { t: 'Grand Theft Auto: Episodes from Liberty City', tipo: 'jogo' }, { t: 'Grand Theft Auto: Chinatown Wars', tipo: 'jogo' },
            { t: 'Grand Theft Auto V', tipo: 'jogo' }, { t: 'Red Dead Redemption 2', tipo: 'jogo' }
          ] },
        { nome: 'Jeronimo Barrera', cargo: { pt: 'Produtor', en: 'Producer' },
          neste: { pt: 'Produtor na Rockstar Vancouver, ao lado de Steve Martin.', en: 'Producer at Rockstar Vancouver, alongside Steve Martin.' },
          bio: { pt: 'Em vários dos jogos abaixo, as funções de produção e de desenvolvimento de produto variam conforme a versão e o crédito. Fonte dos créditos: MobyGames.', en: 'On several of the games below, production and product development roles vary by version and credit. Credits source: MobyGames.' },
          trabalhos: [
            { t: 'The Warriors', tipo: 'jogo', papel: { pt: 'Produtor', en: 'Producer' } },
            { t: 'Smuggler\'s Run', tipo: 'jogo' }, { t: 'Midnight Club: Street Racing', tipo: 'jogo' },
            { t: 'Grand Theft Auto III', tipo: 'jogo', papel: { pt: 'Equipe de produção', en: 'Production team' } },
            { t: 'Grand Theft Auto: Vice City', tipo: 'jogo', papel: { pt: 'Equipe de produção', en: 'Production team' } },
            { t: 'Grand Theft Auto IV', tipo: 'jogo' }, { t: 'Red Dead Redemption', tipo: 'jogo' }, { t: 'Max Payne 3', tipo: 'jogo' },
            { t: 'L.A. Noire', tipo: 'jogo' }, { t: 'Grand Theft Auto V', tipo: 'jogo' }, { t: 'Red Dead Redemption 2', tipo: 'jogo' }
          ] },
        { nome: 'Steve Martin', cargo: { pt: 'Produtor', en: 'Producer' },
          neste: { pt: 'Produtor, ao lado de Jeronimo Barrera. O mesmo crédito de produção aparece em Bully: Scholarship Edition.', en: 'Producer, alongside Jeronimo Barrera. The same production credit appears in Bully: Scholarship Edition.' },
          bio: { pt: 'Os registros consultados confirmam o crédito de produção em Bully e na Scholarship Edition, mas não trazem informação suficiente para listar outros títulos com segurança.', en: 'The records consulted confirm the production credit on Bully and Scholarship Edition, but do not give enough information to list other titles with confidence.' } },
        { nome: 'Jacob Krarup', cargo: { pt: 'Roteirista', en: 'Writer' },
          neste: { pt: 'Coautor da história com Dan Houser e participante dos diálogos adicionais.', en: 'Co-author of the story with Dan Houser and contributor to the additional dialogue.' },
          bio: { pt: 'Depois de Bully, seguiu entre roteiro, produção e design. Fontes: MobyGames e os créditos oficiais de Halo Infinite (Halo Waypoint).', en: 'After Bully, he moved between writing, production and design. Sources: MobyGames and the official Halo Infinite credits (Halo Waypoint).' },
          trabalhos: [
            { t: 'Sleeping Dogs', tipo: 'jogo', papel: { pt: 'Roteiro', en: 'Writing' } },
            { t: 'The Chant', tipo: 'jogo', papel: { pt: 'Roteiro', en: 'Writing' } },
            { t: 'Halo 5: Forge', tipo: 'jogo', papel: { pt: 'Production Lead', en: 'Production Lead' } },
            { t: 'Halo Infinite', tipo: 'jogo', papel: { pt: 'Production Director', en: 'Production Director' } },
            { t: 'Monsters, Inc.: Scream Arena', tipo: 'jogo', papel: { pt: 'Game Designer', en: 'Game Designer' } },
            { t: 'Jackie Chan Stuntmaster', tipo: 'jogo', papel: { pt: 'Level Artist', en: 'Level Artist' } },
            { t: 'MTV Sports: Pure Ride', tipo: 'jogo', papel: { pt: '3D Artist', en: '3D Artist' } }
          ] },
        { nome: 'Mike Skupa', cargo: { pt: 'Co-diretor de design', en: 'Co-Design Director' },
          neste: { pt: 'Co-diretor de design com Sergei Kuprejanov; também creditado como Michael Skupa. A direção de design orienta a experiência, os sistemas e as mecânicas, e não significa que uma pessoa tenha criado sozinha cada mecânica.', en: 'Co-design director with Sergei Kuprejanov; also credited as Michael Skupa. Design direction guides the experience, systems and mechanics, and does not mean one person created every mechanic alone.' },
          bio: { pt: 'Fonte dos créditos: MobyGames.', en: 'Credits source: MobyGames.' },
          trabalhos: [
            { t: 'The Chant', tipo: 'jogo', papel: { pt: 'Diretor criativo', en: 'Creative Director' } },
            { t: 'Sleeping Dogs', tipo: 'jogo', papel: { pt: 'Diretor de design', en: 'Design Director' } },
            { t: 'Sleeping Dogs: Definitive Edition', tipo: 'jogo', papel: { pt: 'Diretor de design / direção criativa do estúdio, conforme os créditos', en: 'Design Director / studio creative direction, as credited' } },
            { t: 'Hulk', tipo: 'jogo', papel: { pt: 'Design original', en: 'Original design' } },
            { t: 'Jackie Chan Stuntmaster', tipo: 'jogo', papel: { pt: 'Lead fighting and AI designer', en: 'Lead fighting and AI designer' } },
            { t: 'Blood Lines', tipo: 'jogo', papel: { pt: 'Lead game designer', en: 'Lead game designer' } }
          ] },
        { nome: 'Sergei Kuprejanov', cargo: { pt: 'Co-diretor de design', en: 'Co-Design Director' },
          neste: { pt: 'Co-diretor de design com Mike Skupa.', en: 'Co-design director with Mike Skupa.' },
          bio: { pt: 'Fonte dos créditos: MobyGames.', en: 'Credits source: MobyGames.' },
          trabalhos: [
            { t: 'The Warriors', tipo: 'jogo', papel: { pt: 'Lead design', en: 'Lead design' } },
            { t: 'Max Payne', tipo: 'jogo', papel: { pt: 'Edição de níveis', en: 'Level editing' } },
            { t: 'Grand Theft Auto V', tipo: 'jogo', papel: { pt: 'Diretor de design', en: 'Design Director' } },
            { t: 'Max Payne 3', tipo: 'jogo', papel: { pt: 'Diretor criativo', en: 'Creative Director' } },
            { t: 'Red Dead Redemption 2', tipo: 'jogo', papel: { pt: 'Lead designer', en: 'Lead designer' } }
          ] },
        { nome: 'Steven Olds', cargo: { pt: 'Diretor de arte', en: 'Art Director' }, area: ['arte-direcao', 'direcao'],
          neste: { pt: 'Diretor de arte na equipe de Vancouver. Nos créditos da estrutura da Rockstar Games em Nova York, também aparece como Visualization Director; são funções distintas no registro de créditos.', en: 'Art director on the Vancouver team. In the credits for the Rockstar Games structure in New York he also appears as Visualization Director; these are separate roles in the credits record.' },
          bio: { pt: 'Fonte dos créditos: MobyGames.', en: 'Credits source: MobyGames.' },
          trabalhos: [
            { t: 'The Warriors', tipo: 'jogo' }, { t: 'Grand Theft Auto IV', tipo: 'jogo' },
            { t: 'Grand Theft Auto: Vice City Stories', tipo: 'jogo' }, { t: 'Grand Theft Auto: Liberty City Stories', tipo: 'jogo' },
            { t: 'Manhunt 2', tipo: 'jogo' }, { t: 'Midnight Club: Los Angeles', tipo: 'jogo' }, { t: 'Red Dead Revolver', tipo: 'jogo' },
            { t: 'Spy Hunter 2', tipo: 'jogo' }, { t: 'Smuggler\'s Run 2', tipo: 'jogo' },
            { t: 'Destiny 2', tipo: 'jogo', papel: { pt: 'Arte (expansões, como Shadowkeep e The Witch Queen)', en: 'Art (expansions, such as Shadowkeep and The Witch Queen)' } }
          ] },
        { nome: 'Mike Slett', cargo: { pt: 'Diretor técnico', en: 'Technical Director' }, area: ['programacao', 'direcao'],
          neste: { pt: 'Diretor técnico, ao lado de Peter A. Grant.', en: 'Technical director, alongside Peter A. Grant.' },
          bio: { pt: 'Fonte dos créditos: MobyGames.', en: 'Credits source: MobyGames.' },
          trabalhos: [
            { t: 'Max Payne 3', tipo: 'jogo', papel: { pt: 'Lead programmer', en: 'Lead programmer' } },
            { t: 'NHL Championship 2000', tipo: 'jogo' }, { t: 'MTV Sports: Snowboarding', tipo: 'jogo' },
            { t: 'X-Games: Pro Boarder', tipo: 'jogo' }, { t: 'Independence Day', tipo: 'jogo' }
          ] },
        { nome: 'Peter A. Grant', cargo: { pt: 'Diretor técnico', en: 'Technical Director' }, area: ['programacao', 'direcao'],
          neste: { pt: 'Diretor técnico, ao lado de Mike Slett.', en: 'Technical director, alongside Mike Slett.' },
          bio: { pt: 'O crédito de direção técnica em Bully está confirmado. Os registros consultados não permitiram confirmar com segurança outros jogos e funções, por isso nenhum é listado aqui.', en: 'The technical direction credit on Bully is confirmed. The records consulted did not allow other games and roles to be confirmed with confidence, so none are listed here.' } },
        { nome: 'Andrew Wood', cargo: { pt: 'Artista de ambientes', en: 'Environment Artist' },
          neste: { pt: 'Artista de ambientes. Segundo a reportagem retrospectiva da GamesRadar/Retro Gamer, foi uma das duas pessoas da equipe de arte de ambientes que ficaram até o fim do projeto.', en: 'Environment artist. According to the GamesRadar/Retro Gamer retrospective, he was one of the two people on the environment art team who stayed until the end of the project.' },
          bio: { pt: 'Em seu relato à GamesRadar/Retro Gamer, descreve a mudança de direção visual durante o desenvolvimento e o retrabalho de texturas e modelos que veio com ela. Os outros trabalhos vêm do MobyGames.', en: 'In his account to GamesRadar/Retro Gamer, he describes the change of visual direction during development and the rework of textures and models that came with it. The other credits come from MobyGames.' },
          trabalhos: [
            { t: 'World Series Baseball 2K2', tipo: 'jogo' }, { t: 'World Series Baseball 2K3', tipo: 'jogo' },
            { t: 'MTV Sports: T.J. Lavin\'s Ultimate BMX', tipo: 'jogo' }, { t: 'Tomb Raider: Legend', tipo: 'jogo' },
            { t: 'Tomb Raider: Anniversary', tipo: 'jogo' }, { t: 'Jackass: The Game', tipo: 'jogo' }, { t: 'Ashes Cricket 2009', tipo: 'jogo' },
            { t: 'Star Wars: The Old Republic', tipo: 'jogo' }, { t: 'Star Trek', tipo: 'jogo' }, { t: 'Warframe', tipo: 'jogo' }
          ] },
        { nome: 'Jae Young Lee', cargo: { pt: 'Artista de ambientes', en: 'Environment Artist' },
          neste: { pt: 'Artista de ambientes.', en: 'Environment artist.' },
          bio: { pt: 'Fonte dos créditos: MobyGames.', en: 'Credits source: MobyGames.' },
          trabalhos: [
            { t: 'Disney\'s Treasure Planet: Battle at Procyon', tipo: 'jogo' }, { t: 'Max Payne 3', tipo: 'jogo' },
            { t: 'Red Dead Redemption 2', tipo: 'jogo' },
            { t: 'Grand Theft Auto V', tipo: 'jogo', papel: { pt: 'Senior Artist: Interiors, em uma versão posterior', en: 'Senior Artist: Interiors, in a later version' } }
          ] },
        { nome: 'Shawn Lee', cargo: { pt: 'Compositor', en: 'Composer' },
          neste: { pt: 'Escreveu e executou a trilha musical original do jogo.', en: 'Wrote and performed the game\'s original score.' },
          bio: { pt: 'Na reportagem retrospectiva da GamesRadar/Retro Gamer, conta que recebeu referências musicais variadas e compôs sem ter acesso amplo ao jogo em desenvolvimento. A trilha foi concebida para responder dinamicamente à ação.', en: 'In the GamesRadar/Retro Gamer retrospective, he explains that he was given varied musical references and composed without broad access to the game in development. The score was conceived to respond dynamically to the action.' },
          trabalhos: [
            { t: 'Sleeping Dogs', tipo: 'jogo', papel: { pt: 'Músicas', en: 'Music' } },
            { t: 'Tales from the Borderlands', tipo: 'jogo', papel: { pt: 'Músicas', en: 'Music' } }
          ] },
        { nome: 'John McCulloch', cargo: { pt: 'Design de som', en: 'Sound Design' }, area: ['som'],
          neste: { pt: 'Design de som.', en: 'Sound design.' },
          bio: { pt: 'Fonte dos créditos: MobyGames.', en: 'Credits source: MobyGames.' },
          trabalhos: [
            { t: 'Disney\'s Treasure Planet: Battle at Procyon', tipo: 'jogo', papel: { pt: 'Compositor e sound designer', en: 'Composer and sound designer' } },
            { t: 'Triple Play 2000', tipo: 'jogo', papel: { pt: 'Sound / speech design', en: 'Sound / speech design' } },
            { t: 'JumpStart 1st Grade Math', tipo: 'jogo', papel: { pt: 'Sound design e música original', en: 'Sound design and original music' } }
          ] },
        { nome: 'William DeVizia', cargo: { pt: 'Diretor de voz', en: 'Voice Over Director' },
          neste: { pt: 'Diretor de voz. Segundo fontes biográficas secundárias (GTA Wiki), também interpretou Vance Medici e um interno do manicômio.', en: 'Voice over director. According to secondary biographical sources (GTA Wiki), he also played Vance Medici and an asylum inmate.' },
          bio: { pt: 'Antes dos jogos, dirigiu filmes e produziu um telefilme. As informações biográficas vêm de fonte secundária e devem ser confirmadas nos créditos e em entrevistas.', en: 'Before games, he directed films and produced a TV movie. The biographical details come from a secondary source and should be confirmed against credits and interviews.' },
          trabalhos: [
            { t: 'Manhunt 2', tipo: 'jogo', papel: { pt: 'Direção de voz', en: 'Voice direction' } },
            { t: 'Grand Theft Auto: Vice City Stories', tipo: 'jogo', papel: { pt: 'Participações vocais', en: 'Voice appearances' } },
            { t: 'Grand Theft Auto IV', tipo: 'jogo', papel: { pt: 'Participações vocais', en: 'Voice appearances' } },
            { t: 'Almost Famous', tipo: 'filme', ano: 1996, papel: { pt: 'Diretor', en: 'Director' } },
            { t: 'Lesser Prophets', tipo: 'filme', ano: 1997, papel: { pt: 'Diretor', en: 'Director' } },
            { t: 'FashionKingdom', tipo: 'filme', ano: 1998, papel: { pt: 'Produtor (telefilme)', en: 'Producer (TV movie)' } }
          ] },
        { nome: 'Alex Horton', cargo: { pt: 'Diretor de arte', en: 'Art Director' }, area: ['arte-direcao', 'direcao'],
          neste: { pt: 'Diretor de arte na estrutura da Rockstar Games em Nova York. Não deve ser confundido com Steven Olds, diretor de arte em Vancouver.', en: 'Art director in the Rockstar Games structure in New York. Not to be confused with Steven Olds, art director in Vancouver.' },
          bio: { pt: 'O crédito em Bully está confirmado, mas não foi localizada uma lista confiável de outros títulos para apresentar aqui.', en: 'The Bully credit is confirmed, but no reliable list of other titles was found to present here.' } },
      ],
  ocultas: ['modos', 'vozes', 'equipamentos', 'armaduras', 'bestiario', 'personagens', 'perdiveis', 'dlcs', 'trilha', 'detalhes', 'curiosidades'],   // abas escondidas do menu
  descoberto: { jogabilidade: 5, roteiro: 5, mapas: 5, trofeus: 0 },
  notas: {
    trofeus: { pt: 'Lista de troféus em preparo.', en: 'Trophy list in progress.' },
    pessoas: { pt: 'Funções conferidas nos créditos da versão original de PS2 (2006) e no MobyGames. Bastidores e depoimentos: reportagem retrospectiva da GamesRadar/Retro Gamer. Os outros trabalhos são exemplos de créditos documentados, não a carreira completa. Não confundir com os créditos de Bully: Scholarship Edition (2008).', en: 'Roles checked against the credits of the original PS2 version (2006) and MobyGames. Behind-the-scenes accounts: the GamesRadar/Retro Gamer retrospective. Other credits are examples of documented work, not a full career. Not to be confused with the credits of Bully: Scholarship Edition (2008).' },
    trofeus_aviso: { pt: 'Aviso: os troféus deste jogo são descritos originalmente em inglês. Os nomes ficam no original e as descrições foram traduzidas para o português do Brasil.' }
  },
  refs: {}
}
