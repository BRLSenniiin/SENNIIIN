'use strict'

// ══════════════════════════════════════════════════════════════════════════
// dados/sobre.js — textos do Início (recursos) e da aba SOBRE
// ══════════════════════════════════════════════════════════════════════════
// RECURSOS ........ os cartões numerados da home ("o que você encontra").
// MANIFESTO ....... texto de abertura do "Meu método".  PRINCIPIOS/FORCAS ... caixas do método (os marcados TODO esperam o seu texto).
// CLASSES_TROFEU .. como você classifica troféus.  ESCALA ... significado de cada nota de dificuldade (1 a 10, nesta ordem).
// SOBRE_TEXTO ..... parágrafos da aba Sobre.  SOCIAIS ... links de contato (preencha a url de cada um).
// FAQ ............. perguntas frequentes (q = pergunta, a = resposta).  STATUS_FILA ... os estados da "Minha fila".
// OBS: o texto da aba Sobre diz "sem anúncios". Se um dia colocar anúncios, atualize esse texto e as perguntas do FAQ.
// ══════════════════════════════════════════════════════════════════════════

const RECURSOS = [
  { n: '01', t: { pt: 'Ficha rápida', en: 'Quick sheet' },
    d: { pt: 'No topo de cada guia: dificuldade de 1 a 10, tempo até a platina, número de jogatinas, perdíveis e a porcentagem de jogadores que platinaram o jogo.', en: 'At the top of every guide: difficulty from 1 to 10, time to platinum, number of playthroughs, missables and the percentage of players who earned the game\'s platinum.' } },
  { n: '02', t: { pt: 'Alertas de perdíveis', en: 'Missable alerts' },
    d: { pt: 'Cada perdível ganha o selo Perdível ou Atenção e diz onde costuma escapar. Os troféus que podem ser perdidos também levam o aviso na lista.', en: 'Every missable gets a Missable or Heads up tag and says where it usually slips away. Trophies that can be missed also carry the warning in the list.' } },
  { n: '03', t: { pt: 'Roteiro em ordem', en: 'Roadmap in order' },
    d: { pt: 'A sequência que menos te faz voltar atrás, área por área do jogo, com uma página de mapas quando o jogo tem.', en: 'The sequence that makes you backtrack the least, area by area of the game, with a maps page when the game has one.' } },
  { n: '04', t: { pt: 'Cada jogo em páginas', en: 'Each game in pages' },
    d: { pt: 'Visão geral, jogabilidade, bestiário, personagens, equipamentos e armaduras: o jogo é dividido por função, e as armas e armaduras mostram dano, armadura, durabilidade e peso.', en: 'Overview, gameplay, bestiary, characters, equipment and armor: the game is split by function, and weapons and armor show damage, armor, durability and weight.' } },
  { n: '05', t: { pt: 'Troféus em PT-BR', en: 'Trophies in PT-BR' },
    d: { pt: 'Nomes e descrições como aparecem no console em português, com o tipo de cada um (platina, ouro, prata ou bronze) e o aviso nos que podem ser perdidos.', en: 'Names and descriptions as shown on a Portuguese-language console, with each one\'s type (platinum, gold, silver or bronze) and a warning on those that can be missed.' } },
  { n: '06', t: { pt: 'Dicas por jogo', en: 'Tips by game' },
    d: { pt: 'Dicas separadas por jogo e por categoria (colecionáveis, exploração, builds, estratégias, perdíveis, farm), com busca e uma estrela para salvar as suas favoritas neste navegador.', en: 'Tips split by game and by category (collectibles, exploration, builds, strategies, missables, farming), with search and a star to save your favorites in this browser.' } },
  { n: '07', t: { pt: 'Guia em progresso', en: 'Guide in progress' },
    d: { pt: 'Os guias ainda incompletos avisam "Em progresso" com a porcentagem do jogo já coberta, e cada um mostra a data da última atualização.', en: 'Guides that are still incomplete show "In progress" with the percentage of the game already covered, and each one shows its last update date.' } }
]

const MANIFESTO = {   // TODO: ajustar para a sua voz
  pt: 'Não é resenha, não é resumo da história. É o <em>caminho mais curto</em> até o último troféu, na ordem que menos te faz voltar atrás.',
  en: 'It is not a review, not a story recap. It is the <em>shortest path</em> to the last trophy, in the order that makes you backtrack the least.'
}

const PRINCIPIOS = [
  { t: { pt: 'Roteiro, não resumo', en: 'Roadmap, not recap' },
    d: { pt: 'Eu não conto a história. Digo o que fazer e em que ordem.', en: 'I don\'t retell the story. I tell you what to do and in what order.' } },
  { t: { pt: 'Perdível vem primeiro', en: 'Missables come first' },
    d: { pt: 'O aviso aparece antes do passo, não escondido no meio do texto.', en: 'The warning shows up before the step, not buried mid-text.' } },
  { t: { pt: 'Uma jogatina sempre que dá', en: 'One playthrough whenever possible' },
    d: { pt: 'Se a lista pede mais de uma, o guia diz exatamente o porquê.', en: 'If the list asks for more than one, the guide says exactly why.' } },
  { t: { pt: 'PT-BR de verdade', en: 'Real PT-BR' },
    d: { pt: 'Nomes de troféus como aparecem no console em português.', en: 'Trophy names as they appear on a Portuguese-language console.' } },
  { t: { pt: 'Abre e funciona', en: 'Open it and it works' },
    d: { pt: 'Um arquivo, sem conta, sem cadastro. Seu progresso fica no seu navegador.', en: 'One file, no account, no sign-up. Your progress stays in your browser.' } }
]

const FORCAS = [   // TODO: ajustar para os seus pontos fortes
  { t: { pt: 'Ordem que poupa retrabalho', en: 'Order that saves rework' },
    d: { pt: 'Cada roteiro é montado para você passar por cada área o mínimo de vezes possível.', en: 'Each roadmap is built so you pass through each area as few times as possible.' } },
  { t: { pt: 'Perdíveis em destaque', en: 'Missables highlighted' },
    d: { pt: 'Alerta visual claro, com o ponto exato do jogo onde o troféu escapa.', en: 'A clear visual alert, with the exact point in the game where the trophy slips away.' } },
  { t: { pt: 'Leitura rápida no celular', en: 'Fast reading on mobile' },
    d: { pt: 'Abas, filtros e checklist pensados para consultar com o controle na outra mão.', en: 'Tabs, filters and checklist designed for checking with the controller in your other hand.' } }
]

const CLASSES_TROFEU = [
  { cor: 'bad',  nome: { pt: 'Perdível',         en: 'Missable' },
    d: { pt: 'Se passar do ponto sem fazer, você pode precisar de outra jogatina. Sempre com alerta vermelho.', en: 'If you move past the point without doing it, you may need another playthrough. Always flagged in red.' } },
  { cor: 'ok',   nome: { pt: 'Destravável',      en: 'Recoverable' },
    d: { pt: 'Dá para voltar depois — seleção de capítulo, mundo aberto, portal de retorno. Sem pânico.', en: 'You can go back later — chapter select, open world, return portal. No panic.' } },
  { cor: 'warn', nome: { pt: 'Atenção especial', en: 'Special attention' },
    d: { pt: 'Não é perdível, mas pede método: RNG, grind longo ou uma sequência chata de executar.', en: 'Not missable, but it needs a method: RNG, a long grind or a tedious sequence to execute.' } }
]

const ESCALA = [
  { pt: 'Cai sozinha: troféus de história e pouco mais.',                    en: 'Falls into your lap: story trophies and little else.' },
  { pt: 'Quase automática, com um ou dois colecionáveis.',                   en: 'Almost automatic, with a collectible or two.' },
  { pt: 'Fácil, com algum colecionável ou dificuldade baixa.',               en: 'Easy, with some collectibles or a low difficulty.' },
  { pt: 'Pede atenção a alguns detalhes, nada pesado.',                      en: 'Needs attention to a few details, nothing heavy.' },
  { pt: 'Moderada: tempo e volume, sem exigir habilidade alta.',             en: 'Moderate: time and volume, without demanding high skill.' },
  { pt: 'Pede planejamento e paciência; pode ter RNG.',                      en: 'Needs planning and patience; may involve RNG.' },
  { pt: 'Longa ou técnica: erros custam horas.',                             en: 'Long or technical: mistakes cost hours.' },
  { pt: 'Muito exigente: dificuldade alta, perdíveis duros ou grind pesado.',en: 'Very demanding: high difficulty, harsh missables or heavy grind.' },
  { pt: 'Quase proibitiva: habilidade alta e muito tempo.',                  en: 'Nearly prohibitive: high skill and lots of time.' },
  { pt: 'Reservada a quem realmente quer sofrer.',                           en: 'Reserved for those who truly want to suffer.' }
]

const SOBRE_TEXTO = [
  { pt: 'Produzo roteiros de platina para jogos de consoles em geral, com maior foco nos títulos que possuem troféu de platina no PlayStation, especialmente aqueles disponíveis na própria loja da plataforma. Ainda pretendo explorar bastante o universo dos jogos no PC, mas, por conta da minha infância e adolescência, os consoles PlayStation sempre tiveram um espaço especial na minha trajetória como jogador. Sou apenas um amante de videogames, como tantos outros. Criei este site para reunir minhas ideias, experiências, conquistas, dicas e guias, compartilhando tudo isso como mais uma fonte de informação para outros jogadores. Não existe uma grande finalidade por trás do projeto: é, acima de tudo, uma iniciativa pessoal.',
    en: 'I produce platinum walkthroughs for console games in general, with a main focus on titles that have a platinum trophy on PlayStation, especially those available on the platform\'s own store. I still plan to explore the PC gaming universe quite a bit, but because of my childhood and teenage years, PlayStation consoles have always had a special place in my journey as a player. I am just a video game lover, like so many others. I created this site to gather my ideas, experiences, achievements, tips and guides, sharing all of it as one more source of information for other players. There is no grand purpose behind the project: it is, above all, a personal initiative.' },
  { pt: 'Com o tempo, percebi o quanto me interesso por histórias, desenvolvimento de jogos, design de personagens e pelos processos envolvidos na produção de um jogo. A criação deste site também surgiu dessa curiosidade, como uma maneira de aprofundar esses interesses e compartilhar aquilo que descubro ao longo do caminho.',
    en: 'Over time, I realized how much I am interested in stories, game development, character design and the processes involved in making a game. Creating this site also came from that curiosity, as a way to deepen those interests and share what I discover along the way.' },
  { pt: 'Cada guia é pensado para ajudar o jogador a evitar retrabalho e encontrar informações de maneira mais organizada. Procuro também dar atenção a jogos que acabam esquecidos ou que possuem pouco conteúdo disponível na internet. É claro que títulos populares também terão seu espaço e receberão o devido cuidado, mas considero importante olhar para aqueles jogos menores que nem sempre recebem a mesma atenção.',
    en: 'Each guide is designed to help players avoid rework and find information in a more organized way. I also try to give attention to games that end up forgotten or that have little content available online. Of course, popular titles will also have their place and get the care they deserve, but I think it is important to look at those smaller games that do not always get the same attention.' },
  { pt: 'O site é mantido por uma única pessoa, portanto, o conteúdo é produzido e atualizado conforme minha disponibilidade de tempo. Nem tudo estará pronto imediatamente, mas a intenção é continuar expandindo o projeto aos poucos, sempre que possível.',
    en: 'The site is maintained by a single person, so the content is produced and updated according to my available time. Not everything will be ready right away, but the intention is to keep expanding the project little by little, whenever possible.' },
  { pt: 'Por fim, este é um espaço pessoal e aberto a todos: não exige cadastro. As informações que você marca no site permanecem armazenadas apenas no seu próprio navegador.',
    en: 'Finally, this is a personal space open to everyone: no sign-up required. The information you tick on the site stays stored only in your own browser.' },
  { pt: 'Faço tudo isso, acima de tudo, por satisfação pessoal. Não sou uma equipe, uma empresa ou um especialista da indústria. Sou apenas um jogador que gosta de pesquisar, jogar e compartilhar o que aprende. Espero que o conteúdo seja útil e que você encontre aqui algo que ajude em sua próxima jornada. Hoje com a IA ajudando, posso trabalhar mais rápido, então fazer um site sozinho ficou mais fácil para uma pessoa só.',
    en: 'I do all of this, above all, for personal satisfaction. I am not a team, a company or an industry expert. I am just a player who likes to research, play and share what I learn. I hope the content is useful and that you find something here that helps on your next journey. Today, with AI helping, I can work faster, so building a site alone has become easier for one person.' }
]

const SOCIAIS = [   // TODO: preencher links
  { nome: 'YouTube', url: '' },
  { nome: 'Discord', url: '' },
  { nome: { pt: 'Apoie o projeto', en: 'Support the project' }, url: '' }
]

const FAQ = [
  { q: { pt: 'Para que serve este site?', en: 'What is this site for?' },
    a: { pt: 'Este site nasceu para ser mais uma base de informações sobre jogos, hoje espalhadas pela internet, reunidas em um só lugar e escritas por alguém que realmente joga cada um deles. Ele também é o meu caderno de anotações: nele registro o que descubro jogando e o que observo na comunidade de cada jogo, como discussões, teorias e curiosidades. Sempre que possível, indico as fontes consultadas, para que você possa conferir e ir além.', en: 'This site was created to be one more information base about games, scattered across the internet today, gathered in one place and written by someone who actually plays each of them. It is also my notebook: I use it to record what I find while playing and what I see in each game\'s community, such as discussions, theories and curiosities. Whenever possible, I point to the sources consulted, so you can check them and go further.' } },
  { q: { pt: 'Preciso criar conta?', en: 'Do I need an account?' },
    a: { pt: 'Não. Sua fila e as dicas salvas ficam no armazenamento do seu navegador — por isso não aparecem em outro aparelho.', en: 'No. Your list and saved tips live in your own browser\'s storage — so they don\'t show up on another device.' } },
  { q: { pt: 'Os guias têm spoiler?', en: 'Do the guides have spoilers?' },
    a: { pt: 'O foco é o roteiro, não a história. Quando um passo cita um chefe ou local, é só o necessário.', en: 'The focus is the roadmap, not the story. When a step mentions a boss or location, it is only what is necessary.' } },
  { q: { pt: 'Achei um erro em um guia.', en: 'I found a mistake in a guide.' },
    a: { pt: 'Me avise pelos contatos ao lado — correção de troféu perdível tem prioridade.', en: 'Let me know through the contacts next to this — fixes to missable trophies take priority.' } },
  { q: { pt: 'Como a dificuldade é calculada?', en: 'How is difficulty calculated?' },
    a: { pt: 'Veja a escala em "Meu método": a nota considera tempo, habilidade exigida e perdíveis.', en: 'See the scale in "My method": the score considers time, skill required and missables.' } },
  { q: { pt: 'Este site é oficial?', en: 'Is this site official?' },
    a: { pt: 'Não. É um site de fãs, não oficial e sem vínculo com as desenvolvedoras e publicadoras dos jogos, com a Sony nem com qualquer outra empresa citada. Nomes de jogos, personagens, imagens, logotipos e marcas pertencem às respectivas desenvolvedoras, publicadoras e donos dos direitos. As marcas de plataformas e de outras empresas mencionadas (como PlayStation, PS4 e PS5, da Sony Interactive Entertainment) também pertencem aos seus donos e aparecem aqui só para identificar jogos e plataformas.',
         en: 'No. This is a fan site, unofficial and not affiliated with the game developers and publishers, with Sony or with any other company mentioned. Game names, characters, images, logos and trademarks belong to their respective developers, publishers and rights holders. Platform trademarks and those of other companies mentioned (such as PlayStation, PS4 and PS5, from Sony Interactive Entertainment) also belong to their owners and appear here only to identify games and platforms.' } }
]

// COR_CAPAS ....... card da aba Sobre que explica as cores das capas dos guias (do cinza até a cor inteira).
//                   Os intervalos e o valor "sat" de cada nível espelham a função corProg() de js/paginas.js (de 20% em 20%).
//                   Se mudar a regra lá, mude aqui. sat = quanta cor a capa recebe (0 = cinza, 1 = cor inteira); p = largura da faixa "Em progresso" de exemplo.
const COR_CAPAS = {
  k: { pt: 'descoberta do site', en: 'site discovery' },
  t: { pt: 'Como ler as cores das capas', en: 'How to read the cover colors' },
  p: [
    { pt: 'A capa de cada guia muda de cor conforme o guia é preenchido. Ela começa em tons de cinza e ganha cor a cada etapa de cobertura, até chegar à cor própria do jogo quando o guia está completo.',
      en: 'Each guide\'s cover changes color as the guide gets filled in. It starts in shades of gray and gains color with each coverage step, until it reaches the game\'s own color once the guide is complete.' },
    { pt: 'Assim, só de olhar a lista de guias você identifica quais já estão firmes e quais ainda estão em construção, sem precisar abrir um por um.',
      en: 'That way, just by glancing at the guide list you can tell which ones are already solid and which are still being built, without opening them one by one.' }
  ],
  niveis: [
    { de: 0,  ate: 19,  sat: 0,   p: 10, t: { pt: 'Cinza',        en: 'Gray' },         d: { pt: 'Guia recém-aberto: estrutura criada e pouco conteúdo.', en: 'Newly opened guide: structure in place, little content.' } },
    { de: 20, ate: 39,  sat: 0.2, p: 30, t: { pt: 'Cor discreta', en: 'Faint color' },  d: { pt: 'As primeiras páginas já têm conteúdo.', en: 'The first pages already have content.' } },
    { de: 40, ate: 59,  sat: 0.4, p: 50, t: { pt: 'Cor moderada', en: 'Moderate color' }, d: { pt: 'Cerca de metade do guia está coberta.', en: 'About half of the guide is covered.' } },
    { de: 60, ate: 79,  sat: 0.6, p: 70, t: { pt: 'Cor viva',     en: 'Vivid color' },  d: { pt: 'A maior parte está pronta; faltam páginas.', en: 'Most of it is done; some pages are missing.' } },
    { de: 80, ate: 99,  sat: 0.8, p: 90, t: { pt: 'Quase completa', en: 'Almost full' }, d: { pt: 'Reta final: só falta o acabamento.', en: 'Final stretch: only the finishing touches remain.' } },
    { de: 100, ate: 100, sat: 1,  p: 0,  t: { pt: 'Cor inteira',  en: 'Full color' },   d: { pt: 'Guia completo: a faixa "Em progresso" some.', en: 'Complete guide: the "In progress" strip disappears.' } }
  ],
  nota: { pt: 'A porcentagem é a média da cobertura de cada página do guia (a mesma que aparece ao lado do nome de cada página, dentro do guia) e é mostrada na faixa "Em progresso" no topo da capa. A cor indica quanto do guia já está pronto; não mede a qualidade nem a dificuldade do jogo. As amostras acima usam as cores do Silent Hill 2; cada jogo tem a sua.',
          en: 'The percentage is the average coverage of each page of the guide (the same one shown next to each page name inside the guide) and appears on the "In progress" strip at the top of the cover. The color shows how much of the guide is already done; it does not measure quality or the game\'s difficulty. The samples above use the colors of Silent Hill 2; each game has its own.' }
}

const STATUS_FILA = [
  { id: 'fila',      nome: { pt: 'Na fila',   en: 'Queued' } },
  { id: 'jogando',   nome: { pt: 'Jogando',   en: 'Playing' } },
  { id: 'platinado', nome: { pt: 'Platinado', en: 'Platinumed' } },
  { id: 'largado',   nome: { pt: 'Largado',   en: 'Dropped' } }
]

const BADGES_NV = { novo: 'hot', atualizado: 'warn', breve: '' }   // classe visual de cada selo
