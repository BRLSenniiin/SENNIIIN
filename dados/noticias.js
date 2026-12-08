'use strict'

// ══════════════════════════════════════════════════════════════════════════
// dados/noticias.js — aba NOTÍCIAS (menu do topo)
// ══════════════════════════════════════════════════════════════════════════
// O QUE É: as notícias GERAIS do meio dos games (jogos futuros, planos das empresas, criadores, mecânicas), sem foco em um jogo só.
// As notícias DE CADA JOGO não ficam aqui: o site as lê sozinho da aba Novidades de cada guia (dados/guias/<id>.js, campo "novidades").
// A página junta as duas coisas, ordena pela data (mais recente primeiro) e mostra: faixa de cards recentes em cima e cards grandes embaixo.
// QUANDO MEXER: para publicar uma notícia geral, copie o bloco de exemplo abaixo para dentro de NOTICIAS (separe os blocos por vírgula).
//
// CAMPOS de cada notícia geral:
//   id ......... nome curto, único, minúsculo, sem espaço ou acento (ex.: 'estudio-x-novo-motor'). Serve de âncora; não repita.
//   cat ........ categoria: 'futuro' | 'empresas' | 'criadores' | 'mecanicas' (veja CATEGORIAS_NT abaixo). O botão da categoria só aparece quando há notícia nela.
//   data ....... 'AAAA-MM-DD' do dia em que VOCÊ postou (o site não gera a data sozinho). Até 30 dias mostra a idade; depois, a data exata.
//   titulo ..... { pt, en }. texto ...... { pt, en } (a notícia COMPLETA, sem HTML; linha em branco = parágrafo novo). Abre na página da notícia.
//   resumo ..... (opcional) { pt, en }: a "chamada" curta que aparece no card, para atrair o clique. Sem ele, o card usa o começo do texto.
//   fonte ...... (opcional) { nome: 'Nome do site', href: 'https://...' }: vira o link "Ler na fonte". Só endereços http(s) funcionam.
//   img ........ (opcional) 'imagens/arquivo.jpg'. Sem img, o card grande fica sem foto. imgAlt (opcional): { pt, en }.
//
// O card na lista é só a vitrine (foto, título, chamada e "Ler a notícia completa"); o texto inteiro fica na página da notícia.
// EXEMPLO (copie, tire o "//" do começo de cada linha e preencha com a notícia real):
//   { id: 'exemplo-id', cat: 'futuro', data: '2026-12-03',
//     titulo: { pt: 'Título da notícia', en: 'News title' },
//     texto: { pt: 'Resumo em uma ou duas frases.', en: 'One or two sentence summary.' },
//     fonte: { nome: 'Nome do site', href: 'https://exemplo.com/noticia' },
//     img: '', imgAlt: { pt: '', en: '' } }
// REGRAS DE SINTAXE: aspas simples dentro de texto: escreva \' (barra + aspas). Blocos separados por vírgula; o último sem vírgula.
// ══════════════════════════════════════════════════════════════════════════
const NOTICIAS = []

// Categorias das notícias gerais (a de "jogo" é automática: são as novidades dos guias). Mude só o texto de pt/en.
const CATEGORIAS_NT = {
  jogo:      { pt: 'Dos guias',            en: 'From the guides' },
  futuro:    { pt: 'Jogos futuros',        en: 'Upcoming games' },
  empresas:  { pt: 'Empresas e planos',    en: 'Studios and plans' },
  criadores: { pt: 'Criadores e design',   en: 'Creators and design' },
  mecanicas: { pt: 'Mecânicas e criação',  en: 'Mechanics and making-of' }
}
const NT_RECENTES = 4   // quantos cards entram na faixa "Notícias recentes" (a de cima); 4 fecha uma linha no computador, igual à faixa do Início
const NT_LOTE = 6       // quantos cards grandes aparecem por vez (o botão "Mostrar mais" libera o próximo lote)
const NT_CARROSSEL = 8  // quantas notícias entram no carrossel "Mais notícias" (as que vêm depois do destaque e dos 3 laterais)

// Textos da interface da aba (pt e en), somados ao dicionário de dados/textos.js
Object.assign(TXT.pt, {
  nt_rec_k: 'acabou de sair', nt_rec_h: 'Notícias recentes',
  nt_dest: 'Em destaque', nt_car_h: 'Mais notícias', nt_ant: 'Notícias anteriores', nt_prox: 'Próximas notícias', nt_car_aria: 'Mais notícias, role para o lado',
  nt_k: 'em detalhe', nt_h: 'Todas as notícias',
  nt_todas: 'Todas', nt_ler_guia: 'Ler no guia →', nt_ler_fonte: 'Ler na fonte ↗', nt_fonte: 'Fonte',
  nt_mais: 'Mostrar mais', nt_vazio: 'Ainda não há notícias por aqui.',
  nt_ler_completa: 'Ler a notícia completa →', nt_voltar: '← Todas as notícias', nt_continue: 'continue lendo',
  nt_count: n => `${n} notícia${n === 1 ? '' : 's'}`
})
Object.assign(TXT.en, {
  nt_rec_k: 'just out', nt_rec_h: 'Latest news',
  nt_dest: 'Featured', nt_car_h: 'More news', nt_ant: 'Previous news', nt_prox: 'Next news', nt_car_aria: 'More news, scroll sideways',
  nt_k: 'in detail', nt_h: 'All news',
  nt_todas: 'All', nt_ler_guia: 'Read in the guide →', nt_ler_fonte: 'Read at the source ↗', nt_fonte: 'Source',
  nt_mais: 'Show more', nt_vazio: 'No news here yet.',
  nt_ler_completa: 'Read the full story →', nt_voltar: '← All news', nt_continue: 'keep reading',
  nt_count: n => `${n} news item${n === 1 ? '' : 's'}`
})
