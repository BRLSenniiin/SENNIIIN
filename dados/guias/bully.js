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
        { nome: 'Rockstar Vancouver', cargo: { pt: 'Desenvolvimento', en: 'Developer' } },
        { nome: 'Rockstar Games', cargo: { pt: 'Publicação', en: 'Publisher' } },
        { nome: 'Jeronimo Barrera', cargo: { pt: 'Produtor', en: 'Producer' } },
        { nome: 'Steve Martin', cargo: { pt: 'Produtor', en: 'Producer' } },
        { nome: 'Mike Skupa', cargo: { pt: 'Designer', en: 'Designer' } },
        { nome: 'Sergei Kuprejanov', cargo: { pt: 'Designer', en: 'Designer' } },
        { nome: 'Mike Slett', cargo: { pt: 'Programador', en: 'Programmer' } },
        { nome: 'Peter Grant', cargo: { pt: 'Programador', en: 'Programmer' } },
        { nome: 'Steven Olds', cargo: { pt: 'Artista', en: 'Artist' } },
        { nome: 'Dan Houser', cargo: { pt: 'Roteirista', en: 'Writer' } },
        { nome: 'Jacob Krarup', cargo: { pt: 'Diálogos adicionais', en: 'Additional dialogue' } },
        { nome: 'Shawn Lee', cargo: { pt: 'Compositor', en: 'Composer' } },
      ],
  ocultas: ['modos', 'vozes', 'equipamentos', 'armaduras', 'bestiario', 'personagens', 'perdiveis', 'dlcs', 'trilha', 'detalhes', 'curiosidades'],   // abas escondidas do menu
  descoberto: { jogabilidade: 5, roteiro: 5, mapas: 5, trofeus: 0 },
  notas: {
    trofeus: { pt: 'Lista de troféus em preparo.', en: 'Trophy list in progress.' },
    trofeus_aviso: { pt: 'Aviso: os troféus deste jogo são descritos originalmente em inglês. Os nomes ficam no original e as descrições foram traduzidas para o português do Brasil.' }
  },
  refs: {}
}
