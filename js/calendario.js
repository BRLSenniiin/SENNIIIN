'use strict'

// ══════════════════════════════════════════════════════════════════════════
// js/calendario.js — a aba CALENDÁRIO (menu do topo)
// ══════════════════════════════════════════════════════════════════════════
// O QUE É: lê os destaques de dados/calendario.js (EVENTOS_CAL) e desenha: o "próximo destaque", o mês com setas ← →,
//          a lista de destaques do mês e a seção dos que só têm o ano. Cada destaque pode se ligar a uma notícia (campo "noticia").
// QUANDO MEXER: só para mudar o comportamento da aba. Para publicar um destaque, edite dados/calendario.js.
// ORDEM: este arquivo carrega depois de js/noticias.js (usa ntSeguro e a ação ntir) e antes de js/inicio.js (que desenha a página).
// ══════════════════════════════════════════════════════════════════════════

const CAL_UI = { ano: 0, mes: 0, dia: '', tipo: 'todos' }   // mês mostrado (mes = 1 a 12), dia escolhido ('' = mês todo) e filtro de tipo
const CAL_CHIPS_POR_DIA = 2                                  // quantos títulos cabem dentro do quadradinho do dia (no computador); o resto vira "+N"

const calPad = n => String(n).padStart(2, '0')
const calLocal = () => (LANG === 'en' ? 'en-US' : 'pt-BR')
const calCor = e => (CATEGORIAS_CAL[e.tipo] && CATEGORIAS_CAL[e.tipo].cor) || 'ember'
const calTipo = e => CATEGORIAS_CAL[e.tipo] ? L(CATEGORIAS_CAL[e.tipo]) : String(e.tipo || '')
const calMesIso = (y, m) => `${y}-${calPad(m)}`
const calUltimoDia = (y, m) => new Date(y, m, 0).getDate()
const calSeguro = s => String(s).replace(/[^a-z0-9-]/gi, '-')   // mesmo filtro de ntSeguro (js/noticias.js): vira parte do id do card
const calMaiuscula = s => s.charAt(0).toUpperCase() + s.slice(1)

/* Lê a data do destaque: 'AAAA-MM-DD' (dia), 'AAAA-MM' (mês) ou 'AAAA' (ano). Devolve null se estiver escrita errada. */
const CAL_AVISADOS = new Set()   // para o aviso de data errada sair só uma vez por destaque
function calLer(e) {
  const m = /^(\d{4})(?:-(\d{2})(?:-(\d{2}))?)?$/.exec(String(e.data || ''))
  if (!m) { if (!CAL_AVISADOS.has(e.id)) { CAL_AVISADOS.add(e.id); console.warn('[calendario] data inválida em "' + e.id + '":', e.data) } return null }
  const y = +m[1], mes = m[2] ? +m[2] : 0, d = m[3] ? +m[3] : 0
  if ((mes && (mes < 1 || mes > 12)) || (d && (d < 1 || d > calUltimoDia(y, mes)))) { if (!CAL_AVISADOS.has(e.id)) { CAL_AVISADOS.add(e.id); console.warn('[calendario] data impossível em "' + e.id + '":', e.data) } return null }
  const prec = d ? 'dia' : mes ? 'mes' : 'ano'
  const ini = prec === 'dia' ? e.data : prec === 'mes' ? e.data + '-01' : e.data + '-01-01'
  let fim = prec === 'dia' ? e.data : prec === 'mes' ? e.data + '-' + calPad(calUltimoDia(y, mes)) : e.data + '-12-31'
  if (prec === 'dia' && /^\d{4}-\d{2}-\d{2}$/.test(e.fim || '') && e.fim > e.data) fim = e.fim   // evento de vários dias
  return { e, prec, y, mes, d, ini, fim }
}

/* Todos os destaques já lidos, em ordem de data (o mais próximo primeiro). */
function calTodos() {
  return EVENTOS_CAL.map(calLer).filter(Boolean)
    .map((x, k) => [x, k]).sort((a, b) => (a[0].ini > b[0].ini ? 1 : a[0].ini < b[0].ini ? -1 : a[1] - b[1])).map(p => p[0])
}
const calPassou = x => x.fim < hojeISO()
const calTemNoticia = e => !!e.noticia && typeof NOTICIAS !== 'undefined' && NOTICIAS.some(n => n.id === e.noticia)

function calDiasAte(iso) {
  const [y, m, d] = iso.split('-').map(Number), h = new Date()
  return Math.round((new Date(y, m - 1, d) - new Date(h.getFullYear(), h.getMonth(), h.getDate())) / 864e5)
}

function calNomeDia(iso, formato) {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d).toLocaleDateString(calLocal(), { weekday: formato }).replace('.', '')
}

/* Texto da data de um destaque (dia certo, intervalo, mês ou ano). */
function calTextoData(x) {
  if (x.prec === 'ano') return String(x.y)
  if (x.prec === 'mes') return calMaiuscula(new Date(x.y, x.mes - 1, 1).toLocaleDateString(calLocal(), { month: 'long', year: 'numeric' }))
  return dataExata(x.ini) + (x.fim !== x.ini ? ' – ' + dataExata(x.fim) : '')
}

/* Imagem do destaque (campo img). Sem imagem (ou se falhar), aparece a cor do tipo com a inicial do título. */
const calImg = e => (e.img ? `<img src="${esc(e.img)}" alt="" loading="lazy" decoding="async" onerror="this.remove()">` : '')
const calLetra = e => esc(String(L(e.titulo) || '?').trim().charAt(0).toUpperCase())

/* Quadradinho do dia: a imagem do destaque ocupa o bloco todo; com vários, a imagem vira fatias cortadas na diagonal (até 4). */
function calFatias(evs) {
  const n = Math.min(evs.length, 4), s = 7, g = .5
  return evs.slice(0, n).map((x, i) => {
    let clip = ''
    if (n > 1) {
      const lt = i === 0 ? 0 : i * 100 / n + s / 2 + g, lb = i === 0 ? 0 : i * 100 / n - s / 2 + g
      const rt = i === n - 1 ? 100 : (i + 1) * 100 / n + s / 2 - g, rb = i === n - 1 ? 100 : (i + 1) * 100 / n - s / 2 - g
      clip = ` style="clip-path:polygon(${lt}% 0,${rt}% 0,${rb}% 100%,${lb}% 100%)"`
    }
    return `<span class="cal-fatia c-${calCor(x.e)}"${clip}><b class="cal-fg" aria-hidden="true">${calLetra(x.e)}</b>${calImg(x.e)}</span>`
  }).join('')
}

/* Um destaque em card grande (usado na lista do mês e na seção "sem data fechada"). */
function calCard(x, i) {
  const e = x.e, passou = calPassou(x)
  const bloco = x.prec === 'dia'
    ? `<b>${x.d}</b><span>${esc(calNomeDia(x.ini, 'short'))}</span>`
    : x.prec === 'mes'
      ? `<b>···</b><span>${esc(new Date(x.y, x.mes - 1, 1).toLocaleDateString(calLocal(), { month: 'short' }).replace('.', ''))}</span>`
      : `<b class="ano">${x.y}</b>`
  const faltam = x.prec === 'dia' && !passou ? calDiasAte(x.ini) : null
  const quem = [e.jogo, e.plataformas].filter(Boolean).join(' · ')
  const noticia = calTemNoticia(e)
    ? `<button class="nt-go cal-noticia" type="button" data-action="calnoticia" data-id="${esc(e.noticia)}">${tx('cal_ler')}</button>` : ''
  return `<article class="cal-card c-${calCor(e)}${passou ? ' passou' : ''}" id="cal-ev-${esc(calSeguro(e.id || i))}" tabindex="-1" style="--i:${i}">
    <div class="cal-data${e.img ? ' com-img' : ''}" aria-hidden="true">${e.img ? `<img class="cal-capa" src="${esc(e.img)}" alt="" loading="lazy" decoding="async" onerror="this.remove()">` : ''}${bloco}</div>
    <div class="cal-corpo">
      <div class="nt-meta">
        <span class="pill cal-tipo">${esc(calTipo(e))}</span>
        <span class="pill ${e.conf ? 'ok' : 'warn'}">${tx(e.conf ? 'cal_conf' : 'cal_prev')}</span>
        ${passou ? `<span class="pill">${tx('cal_passou')}</span>` : ''}
        <span class="mono">${esc(calTextoData(x))}${faltam !== null ? ' · ' + esc(tx('cal_em_dias', faltam)) : ''}</span>
      </div>
      <h3 class="cal-titulo">${esc(L(e.titulo))}</h3>
      ${e.texto ? `<p class="nt-texto">${esc(L(e.texto))}</p>` : ''}
      ${quem || noticia ? `<div class="nt-pe">${noticia}${quem ? `<span class="mono">${esc(quem)}</span>` : ''}</div>` : ''}
    </div>
  </article>`
}
function renderCalendario() {
  if (!$('cal-grade')) return
  const hoje = hojeISO()
  if (!CAL_UI.ano) { CAL_UI.ano = +hoje.slice(0, 4); CAL_UI.mes = +hoje.slice(5, 7) }   // primeira vez: abre no mês de hoje
  const todos = calTodos()
  const tipos = Object.keys(CATEGORIAS_CAL).filter(t => todos.some(x => x.e.tipo === t))
  if (CAL_UI.tipo !== 'todos' && !tipos.includes(CAL_UI.tipo)) CAL_UI.tipo = 'todos'
  const vistos = CAL_UI.tipo === 'todos' ? todos : todos.filter(x => x.e.tipo === CAL_UI.tipo)
  const { ano, mes } = CAL_UI
  const primeiro = calMesIso(ano, mes) + '-01', ultimo = calMesIso(ano, mes) + '-' + calPad(calUltimoDia(ano, mes))

  /* PRÓXIMO DESTAQUE: o primeiro que ainda não passou e tem dia ou mês (os que só têm ano ficam na seção própria) */
  const prox = vistos.find(x => x.prec !== 'ano' && !calPassou(x))
  $('cal-prox').hidden = !prox
  $('cal-prox').innerHTML = prox ? `
    <div class="cal-prox-txt">
      <p class="kicker">${tx('cal_prox_k')}</p>
      <b class="cal-prox-t">${esc(L(prox.e.titulo))}</b>
      <span class="mono">${esc(calTipo(prox.e))} · ${esc(calTextoData(prox))}${prox.prec === 'dia' ? ' · ' + esc(tx('cal_em_dias', Math.max(0, calDiasAte(prox.ini)))) : ''}</span>
    </div>
    <button class="btn ghost" type="button" data-action="calir" data-id="${esc(prox.e.id)}">${tx('cal_prox_ir')}</button>` : ''

  /* FILTRO DE TIPO (só aparece com 2 tipos ou mais em uso) */
  $('cal-tipos').hidden = tipos.length < 2
  $('cal-tipos').innerHTML = ['todos'].concat(tipos).map(t =>
    `<button class="chip ${CAL_UI.tipo === t ? 'on' : ''}" type="button" data-action="caltipo" data-v="${t}" aria-pressed="${CAL_UI.tipo === t}">${esc(t === 'todos' ? tx('cal_todos') : L(CATEGORIAS_CAL[t]))}</button>`).join('')

  /* BARRA DO MÊS: seta anterior, nome do mês, seta seguinte, Hoje */
  $('cal-mes').textContent = calMaiuscula(new Date(ano, mes - 1, 1).toLocaleDateString(calLocal(), { month: 'long', year: 'numeric' }))
  const noMesDeHoje = ano === +hoje.slice(0, 4) && mes === +hoje.slice(5, 7)
  $('cal-hoje').disabled = noMesDeHoje && !CAL_UI.dia

  /* GRADE: domingo a sábado. Só os destaques com dia certo aparecem dentro dos quadradinhos. */
  const nomes = [0, 1, 2, 3, 4, 5, 6].map(k => new Date(2023, 0, 1 + k).toLocaleDateString(calLocal(), { weekday: 'short' }).replace('.', ''))
  let celulas = nomes.map(n => `<div class="cal-sem mono">${esc(n)}</div>`).join('')
  const vazias = new Date(ano, mes - 1, 1).getDay()
  for (let k = 0; k < vazias; k++) celulas += '<div class="cal-dia fora" aria-hidden="true"></div>'
  for (let d = 1; d <= calUltimoDia(ano, mes); d++) {
    const iso = calMesIso(ano, mes) + '-' + calPad(d)
    const evs = vistos.filter(x => x.prec === 'dia' && x.ini <= iso && x.fim >= iso)
    const cls = 'cal-dia' + (iso === hoje ? ' hoje' : '') + (iso < hoje ? ' antes' : '')
    if (!evs.length) { celulas += `<div class="${cls}"><span class="cal-n">${d}</span></div>`; continue }
    const sel = CAL_UI.dia === iso
    const mais = evs.length > 4 ? `<span class="cal-mais-img" aria-hidden="true">+${evs.length - 4}</span>` : ''
    const nomes = evs.map(x => L(x.e.titulo)).join(', ')
    celulas += `<button class="${cls} tem${sel ? ' sel' : ''}" type="button" data-action="caldia" data-d="${iso}" aria-haspopup="dialog" aria-label="${esc(dataExata(iso) + ': ' + nomes)}" title="${esc(nomes)}">
      ${calFatias(evs)}<span class="cal-n">${d}</span>${mais}</button>`
  }
  $('cal-grade').innerHTML = celulas

  /* LISTA DO MÊS: destaques com dia (inclui os de vários dias que passam pelo mês) e, depois, os que só têm o mês */
  const doMes = vistos.filter(x => x.prec === 'dia' && x.ini <= ultimo && x.fim >= primeiro)
  const soMes = vistos.filter(x => x.prec === 'mes' && x.y === ano && x.mes === mes)
  const doDia = CAL_UI.dia ? vistos.filter(x => x.prec === 'dia' && x.ini <= CAL_UI.dia && x.fim >= CAL_UI.dia) : null
  const lista = doDia || doMes
  $('cal-lista-h').textContent = doDia ? tx('cal_dia_h', dataExata(CAL_UI.dia)) : tx('cal_mes_h')
  $('cal-count').textContent = tx('cal_count', doDia ? doDia.length : doMes.length + soMes.length)
  $('cal-ver-mes').hidden = !doDia

  let k = 0
  let html = lista.map(x => calCard(x, k++)).join('')
  if (!doDia && soMes.length) html += `<p class="cal-sub mono">${tx('cal_sem_dia')}</p>` + soMes.map(x => calCard(x, k++)).join('')
  $('cal-lista').innerHTML = lista.length || (!doDia && soMes.length) ? html : `<p class="vazio">${tx('cal_vazio')}</p>`

  /* SEM DATA FECHADA: só o ano previsto, separados por ano (independe do mês que está na tela) */
  const soAno = vistos.filter(x => x.prec === 'ano')
  $('cal-ano').hidden = !soAno.length
  let anoAtual = 0
  $('cal-ano-lista').innerHTML = soAno.map((x, i) => {
    const cab = x.y !== anoAtual ? `<p class="cal-sub mono">${x.y}</p>` : ''
    anoAtual = x.y
    return cab + calCard(x, i)
  }).join('')
}

/* Rola até o card do destaque e dá um destaque visual rápido (a classe sai sozinha depois de 1,8 s). */
function calMostrar(id) {
  const alvo = $('cal-ev-' + calSeguro(id))
  if (!alvo) return
  const suave = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  alvo.scrollIntoView({ behavior: suave ? 'smooth' : 'auto', block: 'center' })
  alvo.focus({ preventScroll: true })
  alvo.classList.add('flash')
  setTimeout(() => alvo.classList.remove('flash'), 1800)
}

/* REVELAÇÃO DO DIA: clicou no dia, as fatias se abrem em cards que viram (como a revelação de um card). Um destaque só = um card grande. */
let CAL_FOCO = null
function calPills(x) {
  const e = x.e, passou = calPassou(x)
  return `<div class="nt-meta"><span class="pill cal-tipo">${esc(calTipo(e))}</span><span class="pill ${e.conf ? 'ok' : 'warn'}">${tx(e.conf ? 'cal_conf' : 'cal_prev')}</span>${passou ? `<span class="pill">${tx('cal_passou')}</span>` : ''}</div>`
}
function calRCard(x, i, n) {
  const e = x.e, quem = [e.jogo, e.plataformas].filter(Boolean).join(' · ')
  const noticia = calTemNoticia(e) ? `<button class="nt-go cal-noticia" type="button" data-action="calnoticia" data-id="${esc(e.noticia)}">${tx('cal_ler')}</button>` : ''
  return `<article class="cal-rc c-${calCor(e)}${calPassou(x) ? ' passou' : ''}" style="--i:${i};--k:${(n - 1) / 2 - i}">
    <div class="cal-rc-in">
      <div class="cal-rc-verso" aria-hidden="true"><span>${calLetra(e)}</span></div>
      <div class="cal-rc-frente">
        <div class="cal-rc-img"><b class="cal-fg" aria-hidden="true">${calLetra(e)}</b>${calImg(e)}</div>
        <div class="cal-rc-info">
          ${calPills(x)}
          <h3 class="cal-titulo">${esc(L(e.titulo))}</h3>
          ${e.texto ? `<p class="nt-texto">${esc(L(e.texto))}</p>` : ''}
          ${quem || noticia ? `<div class="nt-pe">${noticia}${quem ? `<span class="mono">${esc(quem)}</span>` : ''}</div>` : ''}
        </div>
      </div>
    </div>
  </article>`
}
function calAbrir(iso, el) {
  const evs = calTodos().filter(x => (CAL_UI.tipo === 'todos' || x.e.tipo === CAL_UI.tipo) && x.prec === 'dia' && x.ini <= iso && x.fim >= iso)
  if (!evs.length) return
  CAL_FOCO = el || null
  let box = $('cal-rev')
  if (!box) { box = document.createElement('div'); box.id = 'cal-rev'; box.className = 'cal-rev'; document.body.appendChild(box) }
  const n = evs.length
  box.innerHTML = `<div class="cal-rev-fundo" data-action="calfechar"></div>
    <div class="cal-rev-caixa" role="dialog" aria-modal="true" aria-label="${esc(dataExata(iso))}">
      <button class="cal-rev-x" type="button" data-action="calfechar" aria-label="${esc(tx('cal_fechar'))}">×</button>
      <p class="cal-rev-dia mono">${esc(dataExata(iso))}</p>
      <div class="cal-rev-cards n${Math.min(n, 4)}">${evs.map((x, i) => calRCard(x, i, n)).join('')}</div>
    </div>`
  box.hidden = false
  document.body.classList.add('cal-rev-aberto')
  box.querySelector('.cal-rev-x').focus({ preventScroll: true })
}
function calFechar() {
  const box = $('cal-rev')
  if (!box || box.hidden) return
  box.hidden = true; box.innerHTML = ''
  document.body.classList.remove('cal-rev-aberto')
  if (CAL_FOCO && document.contains(CAL_FOCO)) CAL_FOCO.focus({ preventScroll: true })
  CAL_FOCO = null
}
document.addEventListener('keydown', e => {
  const box = $('cal-rev')
  if (!box || box.hidden) return
  if (e.key === 'Escape') { calFechar(); return }
  if (e.key === 'Tab') {                                   // o foco fica dentro da janela enquanto ela está aberta
    const f = [...box.querySelectorAll('button, a[href]')].filter(x => !x.disabled)
    if (!f.length) return
    const p = f[0], u = f[f.length - 1]
    if (e.shiftKey && document.activeElement === p) { e.preventDefault(); u.focus() }
    else if (!e.shiftKey && document.activeElement === u) { e.preventDefault(); p.focus() }
  }
})

Object.assign(ACOES, {
  calmes:  el => { const t = CAL_UI.ano * 12 + (CAL_UI.mes - 1) + (+el.dataset.d); CAL_UI.ano = Math.floor(t / 12); CAL_UI.mes = (t % 12) + 1; CAL_UI.dia = ''; renderCalendario() },
  calhoje: () => { const h = hojeISO(); CAL_UI.ano = +h.slice(0, 4); CAL_UI.mes = +h.slice(5, 7); CAL_UI.dia = ''; renderCalendario() },
  caltipo: el => { CAL_UI.tipo = el.dataset.v; CAL_UI.dia = ''; renderCalendario() },
  caldia:  el => calAbrir(el.dataset.d, el),            // clica no dia: abre a revelação dos cards daquele dia
  calfechar: () => calFechar(),
  calver:  () => { CAL_UI.dia = ''; renderCalendario() },
  calir:   el => {                                     // vem do "próximo destaque" e do botão "Ver no calendário" das notícias
    const x = calTodos().find(v => v.e.id === el.dataset.id)
    if (!x) return
    calFechar(); CAL_UI.tipo = 'todos'; CAL_UI.dia = ''
    if (x.prec !== 'ano') { CAL_UI.ano = x.y; CAL_UI.mes = x.prec === 'dia' ? +x.ini.slice(5, 7) : x.mes }
    renderCalendario(); showTab('calendario')
    calMostrar(x.e.id)
  },
  calnoticia: el => {                                  // do destaque para a notícia: abre a página da notícia (texto inteiro)
    calFechar()
    showTab('noticia/' + ntSeguro(el.dataset.id))
  }
})
