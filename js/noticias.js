'use strict'

// ══════════════════════════════════════════════════════════════════════════
// js/noticias.js — a aba NOTÍCIAS (menu do topo)
// ══════════════════════════════════════════════════════════════════════════
// O QUE É: junta as novidades de cada guia (JOGOS[id].novidades) com as notícias gerais (dados/noticias.js), ordena pela data
//          e desenha a faixa de cards recentes (#nt-recentes) e os cards grandes (#nt-lista), com filtro por categoria.
// QUANDO MEXER: só para mudar o comportamento da aba. Para publicar notícia, edite dados/noticias.js.
// ORDEM: este arquivo carrega depois de js/eventos.js (usa ACOES) e antes de js/inicio.js (que desenha a página).
// ══════════════════════════════════════════════════════════════════════════

const NT_UI = { cat: 'todas', lim: NT_LOTE, artigo: '' }   // artigo = notícia aberta na página própria ('' = mostrando a lista)

const ntSeguro = s => String(s).replace(/[^a-z0-9-]/gi, '-')
const ntCat = n => CATEGORIAS_NT[n.cat] ? L(CATEGORIAS_NT[n.cat]) : String(n.cat || '')
const ntHttp = u => typeof u === 'string' && /^https?:\/\//i.test(u)

/* Resumo automático (quando a notícia não tem "resumo"): o primeiro parágrafo, cortado em uma palavra inteira, com reticências que convidam a abrir. */
function ntResumo(texto, max = 190) {
  const p = String(texto).split(/\n\s*\n/)[0].trim()
  if (p.length <= max) return p + (String(texto).trim().length > p.length ? '…' : '')
  return p.slice(0, max).replace(/\s+\S*$/, '') + '…'
}

/* Todas as notícias numa lista só: as novidades de cada guia + as gerais, da mais recente para a mais antiga. */
function noticiasTodas() {
  const lista = []
  GUIAS.forEach(g => {
    const d = JOGOS[g.id]
    ;((d && d.novidades) || []).forEach((x, i) => {
      const nid = nvId(x, i)
      lista.push({
        dom: 'nt-jogo-' + ntSeguro(g.id) + '-' + ntSeguro(nid), cat: 'jogo', data: x.data || '', img: x.img || '', imgAlt: x.t,
        titulo: g.jogo + ' — ' + L(x.t), texto: L(x.d), resumo: L(x.d), href: '#jogo/' + g.id + '/novidades/' + encodeURIComponent(nid), jogo: g.jogo
      })
    })
  })
  NOTICIAS.forEach((n, i) => {
    lista.push({
      dom: 'nt-' + ntSeguro(n.id || i), nid: n.id, slug: ntSeguro(n.id || i), cat: n.cat, data: n.data || '', img: n.img || '', imgAlt: n.imgAlt || n.titulo,
      titulo: L(n.titulo), texto: L(n.texto), resumo: n.resumo ? L(n.resumo) : ntResumo(L(n.texto)),   // resumo = a "chamada" do card; sem ele, usa o começo do texto
      href: '#noticia/' + ntSeguro(n.id || i), completa: true,                                          // completa = tem página própria com o texto inteiro
      fonte: n.fonte && ntHttp(n.fonte.href) ? n.fonte : null
    })
  })
  return lista.map((n, k) => [n, k]).sort((a, b) => (b[0].data > a[0].data ? 1 : b[0].data < a[0].data ? -1 : a[1] - b[1])).map(p => p[0])
}

/* Card da faixa de cima: mesmo molde dos cards de novidades do Início (selo da categoria + idade da postagem). */
function ntCardRecente(n, i) {
  const miolo = `
    ${imagemNv({ img: n.img, imgAlt: n.imgAlt })}
    <span class="nv-top"><span class="pill">${esc(ntCat(n))}</span><span class="mono">${esc(quando(n.data))}</span></span>
    <b class="nv-titulo">${esc(n.titulo)}</b>
    <span class="nv-texto">${esc(n.resumo)}</span>
    <span class="nv-go" aria-hidden="true">→</span>`
  return n.href
    ? `<a class="nv-card" style="--i:${i}" href="${esc(n.href)}">${miolo}</a>`
    : `<button class="nv-card" type="button" style="--i:${i}" data-action="ntir" data-dom="${esc(n.dom)}">${miolo}</button>`
}

/* Card grande = VITRINE da notícia: foto, categoria, data, título, a chamada (resumo) e o convite para abrir.
   O texto inteiro fica na página da notícia (#noticia/<id>), desenhada por ntArtigo(). Novidade de guia leva ao guia do jogo. */
function ntCardGrande(n, i) {
  const exata = dataExata(n.data), idade = quando(n.data)
  const foto = n.img
    ? `<a class="nt-img" href="${esc(n.href)}" tabindex="-1" aria-hidden="true"><img src="${esc(n.img)}" alt="" loading="lazy" decoding="async" onerror="this.parentNode.remove()"></a>`
    : ''
  return `<article class="nt-card${foto ? '' : ' sem-img'}" id="${esc(n.dom)}" tabindex="-1" style="--i:${i}">
    ${foto}
    <div class="nt-corpo">
      <div class="nt-meta"><span class="pill">${esc(ntCat(n))}</span><span class="mono">${esc(exata)}${idade !== exata ? ' · ' + esc(idade) : ''}</span></div>
      <h3 class="nt-titulo"><a href="${esc(n.href)}">${esc(n.titulo)}</a></h3>
      <p class="nt-chamada">${esc(n.resumo)}</p>
      <div class="nt-pe"><a class="nt-go nt-cta" href="${esc(n.href)}">${tx(n.completa ? 'nt_ler_completa' : 'nt_ler_guia')}</a></div>
    </div>
  </article>`
}

/* BASE DA PÁGINA: a notícia mais recente em destaque (bloco grande) + as 3 seguintes ao lado. Veja NT_RECENTES em dados/noticias.js. */
function ntCardDestaque(n) {
  return `<a class="nt-dest" href="${esc(n.href)}">
    <span class="nt-dest-img">${imagemNv({ img: n.img, imgAlt: n.imgAlt })}</span>
    <span class="nt-dest-corpo">
      <span class="nv-top"><span class="pill hot">${esc(tx('nt_dest'))}</span><span class="pill">${esc(ntCat(n))}</span><span class="mono">${esc(quando(n.data))}</span></span>
      <b class="nt-dest-t">${esc(n.titulo)}</b>
      <span class="nt-dest-txt">${esc(n.resumo)}</span>
      <span class="nv-go" aria-hidden="true">→</span>
    </span>
  </a>`
}
function ntCardLateral(n, i) {
  return `<a class="nt-lat" style="--i:${i}" href="${esc(n.href)}">
    <span class="nv-top"><span class="pill">${esc(ntCat(n))}</span><span class="mono">${esc(quando(n.data))}</span></span>
    <b class="nt-lat-t">${esc(n.titulo)}</b>
    <span class="nv-go" aria-hidden="true">→</span>
  </a>`
}
function ntBase(rec) {
  const lat = rec.slice(1)
  return ntCardDestaque(rec[0]) + (lat.length ? `<div class="nt-laterais">${lat.map((n, i) => ntCardLateral(n, i + 1)).join('')}</div>` : '')
}

/* Carrossel "Mais notícias": setas só aparecem quando há o que rolar (mesmo jeito do carrossel de Dicas). */
let ntRailPronto = false
function ntRailAtualiza() {
  const r = $('nt-carrossel'), ctl = $('nt-car-ctl')
  if (!r || !ctl) return
  ctl.hidden = !(r.scrollWidth - r.clientWidth > 4)
  const [ant, prox] = ctl.querySelectorAll('.rail-btn')
  ant.disabled = r.scrollLeft <= 4
  prox.disabled = r.scrollLeft >= r.scrollWidth - r.clientWidth - 4
}
function ntRailIniciar() {
  if (ntRailPronto) return
  const r = $('nt-carrossel')
  if (!r) return
  ntRailPronto = true
  r.addEventListener('scroll', ntRailAtualiza, { passive: true })
  if ('ResizeObserver' in window) new ResizeObserver(ntRailAtualiza).observe(r)
  window.addEventListener('resize', ntRailAtualiza)
}

/* PÁGINA DA NOTÍCIA (#noticia/<id>): o texto inteiro, a fonte (se houver), o link para o Calendário (se houver) e "continue lendo". */
function ntArtigo(n, todas) {
  const paragrafos = String(n.texto).split(/\n\s*\n/).map(p => p.trim()).filter(Boolean).map(p => `<p>${esc(p)}</p>`).join('')
  const exata = dataExata(n.data), idade = quando(n.data)
  const cal = n.nid && typeof EVENTOS_CAL !== 'undefined' ? EVENTOS_CAL.find(e => e.noticia === n.nid) : null   // destaque do Calendário ligado a esta notícia (campo "noticia" em dados/calendario.js)
  const rodape = (cal || n.fonte)
    ? `<div class="nt-art-pe">${cal ? `<button class="btn ghost" type="button" data-action="calir" data-id="${esc(cal.id)}">${tx('cal_ver_cal')}</button>` : ''}${n.fonte ? `<a class="nt-go" href="${esc(n.fonte.href)}" target="_blank" rel="noopener noreferrer">${tx('nt_ler_fonte')}</a>` : ''}</div>`
    : ''
  const outras = todas.filter(x => x.dom !== n.dom).slice(0, 3)
  return `<a class="nt-voltar" href="#noticias">${tx('nt_voltar')}</a>
    <div class="nt-meta"><span class="pill">${esc(ntCat(n))}</span><span class="mono">${esc(exata)}${idade !== exata ? ' · ' + esc(idade) : ''}</span></div>
    <h1 class="nt-art-titulo">${esc(n.titulo)}</h1>
    ${n.img ? `<span class="nt-art-img"><img src="${esc(n.img)}" alt="${esc(n.imgAlt ? L(n.imgAlt) : '')}" decoding="async" onerror="this.parentNode.remove()"></span>` : ''}
    <div class="nt-art-texto">${paragrafos}</div>
    ${rodape}
    ${outras.length ? `<section class="nt-art-mais"><p class="kicker">${tx('nt_continue')}</p><div class="nv-lista">${outras.map(ntCardRecente).join('')}</div></section>` : ''}`
}

function renderNoticias() {
  const todas = noticiasTodas()
  const aberta = NT_UI.artigo ? todas.find(n => n.completa && n.slug === NT_UI.artigo) : null   // NT_UI.artigo = id da notícia aberta ('' = lista)
  if (NT_UI.artigo && !aberta) NT_UI.artigo = ''                                                 // id que não existe: volta para a lista
  $('nt-vista-lista').hidden = !!aberta
  $('nt-artigo').hidden = !aberta
  if (aberta) { $('nt-artigo').innerHTML = ntArtigo(aberta, todas); return }
  const presentes = Object.keys(CATEGORIAS_NT).filter(c => todas.some(n => n.cat === c))
  if (NT_UI.cat !== 'todas' && !presentes.includes(NT_UI.cat)) NT_UI.cat = 'todas'   // categoria sem notícia: volta para Todas
  const filtradas = NT_UI.cat === 'todas' ? todas : todas.filter(n => n.cat === NT_UI.cat)
  const recentes = todas.filter(n => n.completa).slice(0, NT_RECENTES)   // faixa de cima: só notícias gerais (escritas fora dos guias)

  $('nt-recentes').parentNode.hidden = !recentes.length
  $('nt-recentes').innerHTML = recentes.length ? ntBase(recentes) : ''
  const carrossel = todas.filter(n => !recentes.includes(n)).slice(0, NT_CARROSSEL)   // o resto (novidades dos guias) vem aqui
  $('nt-car-bloco').hidden = !carrossel.length
  $('nt-carrossel').innerHTML = carrossel.map(ntCardRecente).join('')
  ntRailIniciar()
  ntRailAtualiza()

  $('nt-cats').hidden = presentes.length < 2
  $('nt-cats').innerHTML = ['todas'].concat(presentes).map(c =>
    `<button class="chip ${NT_UI.cat === c ? 'on' : ''}" type="button" data-action="ntcat" data-v="${c}" aria-pressed="${NT_UI.cat === c}">${esc(c === 'todas' ? tx('nt_todas') : L(CATEGORIAS_NT[c]))}</button>`).join('')

  $('nt-count').textContent = tx('nt_count', filtradas.length)
  const visiveis = filtradas.slice(0, NT_UI.lim)
  $('nt-lista').innerHTML = visiveis.length
    ? visiveis.map(ntCardGrande).join('')
    : `<p class="vazio">${tx('nt_vazio')}</p>`
  $('nt-mais').innerHTML = filtradas.length > visiveis.length
    ? `<button class="btn ghost" type="button" data-action="ntmais">${tx('nt_mais')}</button>`
    : ''
}

Object.assign(ACOES, {
  ntcat:  el => { NT_UI.cat = el.dataset.v; NT_UI.lim = NT_LOTE; renderNoticias() },
  ntmais: () => { NT_UI.lim += NT_LOTE; renderNoticias() },
  ntir:   el => {                                      // card da faixa de cima: rola até o card grande da mesma notícia
    const todas = noticiasTodas()
    const k = todas.findIndex(n => n.dom === el.dataset.dom)
    if (k < 0) return
    NT_UI.cat = 'todas'
    while (NT_UI.lim <= k) NT_UI.lim += NT_LOTE        // garante que o card grande já foi desenhado
    renderNoticias()
    const alvo = $(el.dataset.dom)
    if (!alvo) return
    const suave = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    alvo.scrollIntoView({ behavior: suave ? 'smooth' : 'auto', block: 'start' })
    alvo.focus({ preventScroll: true })
  }
})
