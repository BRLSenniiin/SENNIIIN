'use strict'

// ══════════════════════════════════════════════════════════════════════════
// dados/calendario.js — aba CALENDÁRIO (menu do topo)
// ══════════════════════════════════════════════════════════════════════════
// O QUE É: os grandes destaques do meio dos games: possíveis lançamentos e possíveis eventos. É aqui que você escreve cada destaque.
// A página (js/calendario.js) desenha o mês, com setas ← → para ir aos meses futuros (ou voltar aos passados), e a lista de destaques do mês.
// QUANDO MEXER: para publicar um destaque, copie o bloco de exemplo abaixo para dentro de EVENTOS_CAL (separe os blocos por vírgula).
//
// CAMPOS de cada destaque:
//   id ......... nome curto, único, minúsculo, sem espaço ou acento (ex.: 'gta-vi-lancamento'). Serve de âncora; não repita.
//   tipo ....... 'lancamento' | 'evento' (veja CATEGORIAS_CAL abaixo). O botão do filtro só aparece quando há destaque do tipo.
//   data ....... quando acontece. Três jeitos, conforme o quanto você sabe:
//                 'AAAA-MM-DD' ... dia certo (ex.: '2026-11-19'). Aparece dentro do quadradinho do dia.
//                 'AAAA-MM' ...... só o mês (ex.: '2027-03'). Aparece na lista daquele mês, no bloco "Sem dia definido".
//                 'AAAA' ......... só o ano (ex.: '2027'). Aparece na seção "Sem data fechada", separada por ano.
//   fim ........ (opcional) 'AAAA-MM-DD' do último dia, para evento que dura vários dias (só vale quando data é um dia certo).
//   titulo ..... { pt, en }. texto ...... { pt, en } (uma ou duas frases, sem HTML).
//   img ........ (opcional) imagem do acontecimento, ex.: 'imagens/calendario/gta-vi.webp'. Ela ocupa o bloco do dia (várias no mesmo dia viram fatias),
//                abre no card ao clicar no dia e aparece no "Neste mês". Sem img, o bloco usa a cor do tipo com a inicial do título.
//   jogo ....... (opcional) nome do jogo, em texto simples. plataformas ... (opcional) texto simples, ex.: 'PS5 · Xbox Series X|S'.
//   conf ....... (opcional) true = data CONFIRMADA; sem esse campo (ou false) o destaque aparece como "Previsão".
//   noticia .... (opcional) o id de uma notícia geral de dados/noticias.js. Liga os dois: o destaque ganha o botão "Ler a notícia →"
//                e a notícia ganha o botão "Ver no calendário →". Você posta a notícia e coloca o id dela aqui.
//
// EXEMPLO (copie, tire o "//" do começo de cada linha e preencha com o destaque real):
//   { id: 'exemplo-id', tipo: 'lancamento', data: '2027-03-15', conf: true,
//     titulo: { pt: 'Nome do jogo', en: 'Game name' },
//     texto: { pt: 'Uma ou duas frases sobre o lançamento.', en: 'One or two sentences about the release.' },
//     jogo: 'Nome do jogo', plataformas: 'PS5 · PC', noticia: 'id-da-noticia' }
// REGRAS DE SINTAXE: aspas simples dentro de texto: escreva \' (barra + aspas). Blocos separados por vírgula; o último sem vírgula.
// DESTAQUES JÁ PASSADOS: continuam no calendário (ao voltar o mês pela seta ←), mas ficam com aparência apagada e o selo "Já passou".
// ══════════════════════════════════════════════════════════════════════════
const EVENTOS_CAL = []

// Tipos de destaque (mude só o texto de pt/en). O 'cor' é a cor da faixinha no calendário: ember = vinho, teal = verde-água.
const CATEGORIAS_CAL = {
  lancamento: { pt: 'Lançamentos', en: 'Releases', cor: 'ember' },
  evento:     { pt: 'Eventos',     en: 'Events',   cor: 'teal' }
}

// Textos da interface da aba (pt e en), somados ao dicionário de dados/textos.js
Object.assign(TXT.pt, {
  cal_k: 'o que vem por aí', cal_h: 'Calendário',
  cal_prox_k: 'próximo destaque', cal_prox_ir: 'Ir para o mês →',
  cal_ant: 'Mês anterior', cal_seg: 'Próximo mês', cal_hoje: 'Hoje', cal_todos: 'Todos',
  cal_grade_aria: 'Calendário do mês',
  cal_mes_h: 'Neste mês', cal_dia_h: d => `Dia ${d}`, cal_ver_mes: 'Ver o mês todo',
  cal_sem_dia: 'Sem dia definido', cal_sem_data: 'Sem data fechada',
  cal_sem_data_p: 'Destaques que ainda só têm o ano previsto.',
  cal_vazio: 'Nenhum destaque neste mês.',
  cal_conf: 'Confirmado', cal_prev: 'Previsão', cal_passou: 'Já passou',
  cal_ler: 'Ler a notícia →', cal_em_dias: n => n === 0 ? 'é hoje' : n === 1 ? 'amanhã' : `em ${n} dias`,
  cal_count: n => `${n} destaque${n === 1 ? '' : 's'}`,
  cal_ate: d => `até ${d}`, cal_ver_cal: 'Ver no calendário →', cal_fechar: 'Fechar'
})
Object.assign(TXT.en, {
  cal_k: 'what\'s coming', cal_h: 'Calendar',
  cal_prox_k: 'next highlight', cal_prox_ir: 'Go to the month →',
  cal_ant: 'Previous month', cal_seg: 'Next month', cal_hoje: 'Today', cal_todos: 'All',
  cal_grade_aria: 'Month calendar',
  cal_mes_h: 'This month', cal_dia_h: d => `Day ${d}`, cal_ver_mes: 'See the whole month',
  cal_sem_dia: 'No day set', cal_sem_data: 'No firm date',
  cal_sem_data_p: 'Highlights that only have the expected year so far.',
  cal_vazio: 'No highlights this month.',
  cal_conf: 'Confirmed', cal_prev: 'Expected', cal_passou: 'Already happened',
  cal_ler: 'Read the news →', cal_em_dias: n => n === 0 ? 'today' : n === 1 ? 'tomorrow' : `in ${n} days`,
  cal_count: n => `${n} highlight${n === 1 ? '' : 's'}`,
  cal_ate: d => `until ${d}`, cal_ver_cal: 'See on the calendar →', cal_fechar: 'Close'
})
