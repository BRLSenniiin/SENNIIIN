'use strict'

// ══════════════════════════════════════════════════════════════════════════
// dados/noticias-publicadas.js — as notícias gerais PUBLICADAS na aba Notícias
// ══════════════════════════════════════════════════════════════════════════
// ESTE ARQUIVO É GERADO PELO editor-noticias.html. Você não precisa escrever nada aqui à mão:
//   1) abra editor-noticias.html, escreva/edite as notícias;
//   2) clique em "Baixar arquivo" (ou "Copiar");
//   3) substitua ESTE arquivo (dados/noticias-publicadas.js) no GitHub pelo que o editor gerou.
// Mesmo assim, se quiser mexer na mão: cada notícia é um bloco { ... } separado por vírgula; o último sem vírgula.
// Os campos são os mesmos explicados em dados/noticias.js (id, cat, data, titulo, resumo, texto, img). \n dentro do texto = quebra de linha.
// A última linha do arquivo entrega a lista para a aba Notícias; não apague.
// ══════════════════════════════════════════════════════════════════════════
const NOTICIAS_PUBLICADAS = [
  {
    id: 'ghostlights-fromsoftware-tga-2026',
    cat: 'futuro',
    data: '2026-12-03',
    titulo: {
      pt: 'FromSoftware pode revelar nova franquia, GHOSTLIGHTS, no The Game Awards 2026',
      en: 'FromSoftware may reveal new franchise GHOSTLIGHTS at The Game Awards 2026'
    },
    resumo: {
      pt: 'Rumor: a FromSoftware pode revelar GHOSTLIGHTS no The Game Awards, dia 10 — uma nova franquia com mechas gigantes e combate focado em movimentação. Veja o que se sabe e o que ainda é só especulação.',
      en: 'Rumor: FromSoftware may reveal GHOSTLIGHTS at The Game Awards on the 10th — a new franchise with giant mechs and movement-focused combat. See what is known and what is still speculation.'
    },
    texto: {
      pt: 'Um rumor aponta que a FromSoftware pode apresentar uma propriedade intelectual inédita, chamada GHOSTLIGHTS, na cerimônia do The Game Awards 2026, marcada para a próxima quinta-feira, dia 10 de dezembro. Nada foi confirmado pela empresa.\n\nSegundo o vazamento, a nova franquia seria liderada por Masaru Yamamura, diretor de Armored Core VI. Seria uma experiência para um jogador, prevista para todas as plataformas.\n\nO jogo combinaria a exploração característica dos Souls-like com um combate dinâmico, focado em movimentação. Não haveria mapa para consultar: o jogador liberaria atalhos para circular entre as áreas. Os "Ghostlights" do título seriam mechas capazes de cruzar o mapa com rapidez e enfrentar chefes gigantescos, mas ainda não está claro se o combate existiria também sem os mechas ou só com eles.\n\nA atmosfera é descrita como luminosa e misteriosa, com direção de arte colorida. Múltiplos finais fazem parte do que se espera, mas é apenas especulação, assim como a dúvida sobre a narrativa seguir o estilo mais fechado de Armored Core VI ou o mais interpretativo de Dark Souls.\n\nCautela: a informação veio de um vazador conhecido por acertar detalhes de Elden Ring, o que dá peso ao relato, mas a publicação original não foi localizada. Até o anúncio oficial, é rumor.',
      en: 'A rumor says FromSoftware may present a brand-new IP called GHOSTLIGHTS at The Game Awards 2026, scheduled for next Thursday, December 10. Nothing has been confirmed by the company.\n\nAccording to the leak, the new franchise would be led by Masaru Yamamura, director of Armored Core VI. It would be a single-player experience planned for all platforms.\n\nThe game would blend the exploration typical of Souls-like games with dynamic, movement-focused combat. There would be no map to check: players would unlock shortcuts to get around the areas. The "Ghostlights" of the title would be mechs able to cross the map quickly and fight giant bosses, though it is unclear whether combat would also exist without the mechs or only with them.\n\nThe atmosphere is described as bright and mysterious, with a colorful art style. Multiple endings are part of what is expected, but that is only speculation, as is whether the story would follow the tighter style of Armored Core VI or the more interpretive one of Dark Souls.\n\nCaution: the information came from a leaker known for getting Elden Ring details right, which lends the report weight, but the original post could not be found. Until an official announcement, it is a rumor.'
    },
    img: ''
  }
]

NOTICIAS.push(...NOTICIAS_PUBLICADAS)   // entrega a lista para a aba Notícias (NOTICIAS vem de dados/noticias.js, que carrega antes)
