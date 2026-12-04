'use strict'

// ══════════════════════════════════════════════════════════════════════════
// editor/editor.js — funcionamento do editor de notícias (editor-noticias.html)
// ══════════════════════════════════════════════════════════════════════════
// O QUE FAZ: deixa você escrever notícias num formulário e gera o arquivo dados/noticias-publicadas.js pronto para subir no GitHub.
// NÃO publica sozinho: um site no GitHub Pages não deixa uma página gravar arquivos. O que ele faz é montar o arquivo certinho.
// CAMPOS: categoria, data, título, chamada do card (resumo, opcional), texto completo, imagem e id. A chamada atrai o clique; o texto inteiro abre na página da notícia.
// RASCUNHO: a lista fica salva neste navegador (localStorage) enquanto você trabalha, para não perder nada ao fechar a aba.
// ORGANIZAÇÃO DESTE ARQUIVO (de cima para baixo): 1 Configurações · 2 Estado · 3 Utilidades · 4 Gerador do arquivo ·
//                                                  5 Formulário · 6 Desenho da tela · 7 Ações dos botões · 8 Início
// ══════════════════════════════════════════════════════════════════════════

/* ══ 1. CONFIGURAÇÕES ══ */
const CHAVE_RASCUNHO = 'senniiin-editor-noticias-v1'      // nome da "gaveta" do navegador onde o rascunho fica
const NOME_ARQUIVO = 'noticias-publicadas.js'            // nome do arquivo gerado (vai em dados/)
const CATEGORIAS = {                                      // mesmos nomes de CATEGORIAS_NT em dados/noticias.js
  futuro: 'Jogos futuros', empresas: 'Empresas e planos', criadores: 'Criadores e design', mecanicas: 'Mecânicas e criação'
}

/* ══ 2. ESTADO (o que está na memória da página) ══ */
const estado = {
  lista: [],          // as notícias da lista (a mesma estrutura de NOTICIAS_PUBLICADAS)
  editandoId: null,   // id da notícia que está no formulário para edição (null = notícia nova)
  rascunho: false     // true quando a lista veio do rascunho do navegador e não do arquivo do site
}

/* ══ 3. UTILIDADES ══ */
const $ = id => document.getElementById(id)

function hoje() {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

/* Título -> id: tira acentos, deixa minúsculo, troca espaços por hífen (ex.: "Novo jogo!" -> "novo-jogo"). */
function fazerId(titulo) {
  return titulo.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60)
}

/* Data 'AAAA-MM-DD' -> '03/12/2026' (só para mostrar na tela). */
function dataBR(iso) { return iso ? iso.split('-').reverse().join('/') : '' }

function esc(s) { return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])) }

function mostrarOk(msg) {
  const el = $('ed-ok')
  el.textContent = msg; el.hidden = false
  clearTimeout(mostrarOk.t); mostrarOk.t = setTimeout(() => { el.hidden = true }, 3500)
}

/* Chamada automática (igual à do site): o primeiro parágrafo, cortado numa palavra inteira, com reticências. Só para a prévia. */
function resumoAuto(texto, max = 190) {
  const p = texto.split(/\n\s*\n/)[0].trim()
  if (p.length <= max) return p + (texto.trim().length > p.length ? '…' : '')
  return p.slice(0, max).replace(/\s+\S*$/, '') + '…'
}

/* ══ 4. GERADOR DO ARQUIVO ══ */
/* Texto -> trecho JavaScript entre aspas simples, já com as barras e quebras de linha certas. É isto que dispensa você de cuidar de aspas. */
function aspas(s) {
  return "'" + String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\r?\n/g, '\\n') + "'"
}

/* { pt, en } -> bloco do arquivo. A versão em inglês só entra se foi preenchida. */
function blocoPtEn(o, recuo) {
  const linhas = ['pt: ' + aspas(o.pt)]
  if (o.en) linhas.push('en: ' + aspas(o.en))
  return '{\n' + linhas.map(l => recuo + '  ' + l).join(',\n') + '\n' + recuo + '}'
}

function blocoNoticia(n) {
  return [
    '  {',
    '    id: ' + aspas(n.id) + ',',
    '    cat: ' + aspas(n.cat) + ',',
    '    data: ' + aspas(n.data) + ',',
    '    titulo: ' + blocoPtEn(n.titulo, '    ') + ',',
    (n.resumo && n.resumo.pt ? '    resumo: ' + blocoPtEn(n.resumo, '    ') + ',\n' : '') + '    texto: ' + blocoPtEn(n.texto, '    ') + ',',
    '    img: ' + aspas(n.img || ''),
    '  }'
  ].join('\n')
}

/* Cabeçalho do arquivo: o texto que aparece no topo de dados/noticias-publicadas.js. */
const CABECALHO = `'use strict'

// ══════════════════════════════════════════════════════════════════════════
// dados/noticias-publicadas.js — as notícias gerais PUBLICADAS na aba Notícias
// ══════════════════════════════════════════════════════════════════════════
// ESTE ARQUIVO É GERADO PELO editor-noticias.html. Você não precisa escrever nada aqui à mão:
//   1) abra editor-noticias.html, escreva/edite as notícias;
//   2) clique em "Baixar arquivo" (ou "Copiar");
//   3) substitua ESTE arquivo (dados/noticias-publicadas.js) no GitHub pelo que o editor gerou.
// Mesmo assim, se quiser mexer na mão: cada notícia é um bloco { ... } separado por vírgula; o último sem vírgula.
// Os campos são os mesmos explicados em dados/noticias.js (id, cat, data, titulo, texto, img). \\n dentro do texto = quebra de linha.
// A última linha do arquivo entrega a lista para a aba Notícias; não apague.
// ══════════════════════════════════════════════════════════════════════════
`
const RODAPE = `
NOTICIAS.push(...NOTICIAS_PUBLICADAS)   // entrega a lista para a aba Notícias (NOTICIAS vem de dados/noticias.js, que carrega antes)
`

/* A lista inteira -> conteúdo completo do arquivo. Mais recentes primeiro. */
function gerarArquivo() {
  const ordenada = estado.lista.slice().sort((a, b) => (a.data < b.data ? 1 : a.data > b.data ? -1 : 0))
  return CABECALHO + 'const NOTICIAS_PUBLICADAS = [' + (ordenada.length ? '\n' + ordenada.map(blocoNoticia).join(',\n') + '\n' : '') + ']\n' + RODAPE
}

/* ══ 5. FORMULÁRIO ══ */
function lerFormulario() {
  const pt = { pt: $('f-titulo-pt').value.trim() }, tx = { pt: $('f-texto-pt').value.trim() }, rs = { pt: $('f-resumo-pt').value.trim() }
  const tEn = $('f-titulo-en').value.trim(), xEn = $('f-texto-en').value.trim(), rEn = $('f-resumo-en').value.trim()
  if (tEn) pt.en = tEn
  if (xEn) tx.en = xEn
  if (rEn) rs.en = rEn
  return {
    id: $('f-id').value.trim() || fazerId(pt.pt) || 'noticia-' + Date.now(),
    cat: $('f-cat').value, data: $('f-data').value || hoje(), titulo: pt, resumo: rs, texto: tx, img: $('f-img').value.trim()
  }
}

function preencherFormulario(n) {
  $('f-cat').value = n ? n.cat : 'futuro'
  $('f-data').value = n ? n.data : hoje()
  $('f-titulo-pt').value = n ? n.titulo.pt : ''
  $('f-titulo-en').value = n ? n.titulo.en || '' : ''
  $('f-texto-pt').value = n ? n.texto.pt : ''
  $('f-resumo-pt').value = n && n.resumo ? n.resumo.pt || '' : ''
  $('f-resumo-en').value = n && n.resumo ? n.resumo.en || '' : ''
  $('f-texto-en').value = n ? n.texto.en || '' : ''
  $('f-img').value = n ? n.img || '' : ''
  $('f-id').value = n ? n.id : ''
  estado.editandoId = n ? n.id : null
  document.querySelectorAll('.ed-det').forEach(d => { d.open = !!n && !!d.querySelector('input[id], textarea[id]') && [...d.querySelectorAll('input, textarea')].some(c => c.value) })   // abre a seção opcional se ela já tem algo preenchido
}

/* ══ 6. DESENHO DA TELA ══ */
function desenharPrevia() {
  const n = lerFormulario()
  $('ed-previa').innerHTML = n.titulo.pt || n.texto.pt
    ? `<div class="meta"><span class="pill">${esc(CATEGORIAS[n.cat])}</span><span>${esc(dataBR(n.data))}</span></div>
       <h3>${esc(n.titulo.pt || '(sem título)')}</h3><p>${esc(n.resumo.pt || resumoAuto(n.texto.pt))}</p><span class="cta">Ler a notícia completa →</span>`
    : '<p class="vazio">A prévia aparece aqui enquanto você escreve.</p>'
}

function desenharLista() {
  const ordenada = estado.lista.slice().sort((a, b) => (a.data < b.data ? 1 : a.data > b.data ? -1 : 0))
  $('ed-conta').textContent = ordenada.length + (ordenada.length === 1 ? ' notícia' : ' notícias')
  $('ed-lista').innerHTML = ordenada.length ? ordenada.map(n => `
    <div class="ed-item${n.id === estado.editandoId ? ' editando' : ''}">
      <div><b>${esc(n.titulo.pt)}</b><small>${esc(dataBR(n.data))} · ${esc(CATEGORIAS[n.cat] || n.cat)} · id: ${esc(n.id)}</small></div>
      <div class="acoes">
        <button type="button" class="ed-btn ghost mini" data-acao="editar" data-id="${esc(n.id)}">Editar</button>
        <button type="button" class="ed-btn ghost mini perigo" data-acao="excluir" data-id="${esc(n.id)}">Excluir</button>
      </div>
    </div>`).join('') : '<p class="ed-vazio">Nenhuma notícia na lista ainda.</p>'
}

function desenharTudo() {
  $('ed-modo').textContent = estado.editandoId ? 'editando' : 'nova'
  $('b-salvar').textContent = estado.editandoId ? 'Atualizar notícia' : 'Salvar na lista'
  const aviso = $('ed-aviso')
  aviso.hidden = !estado.rascunho
  aviso.textContent = 'Você está vendo o seu rascunho salvo neste navegador. Para ele valer no site, baixe o arquivo (passo 4) e suba no GitHub.'
  desenharPrevia(); desenharLista()
  $('ed-saida').value = gerarArquivo()
}

/* ══ 7. AÇÕES DOS BOTÕES ══ */
function salvarRascunho() {
  estado.rascunho = true
  try { localStorage.setItem(CHAVE_RASCUNHO, JSON.stringify(estado.lista)) } catch (e) { /* sem localStorage: só não guarda o rascunho */ }
}

function aoSalvar(ev) {
  ev.preventDefault()
  const n = lerFormulario()
  if (!n.titulo.pt || !n.texto.pt) return
  const i = estado.lista.findIndex(x => x.id === (estado.editandoId || n.id))
  if (estado.editandoId) {
    estado.lista[i] = n
  } else {
    if (estado.lista.some(x => x.id === n.id)) n.id += '-' + Date.now().toString(36)   // id repetido: acrescenta um sufixo
    estado.lista.push(n)
  }
  salvarRascunho()
  preencherFormulario(null)
  desenharTudo()
  mostrarOk('Notícia salva na lista. Agora baixe o arquivo (passo 4).')
}

function aoClicarNaLista(ev) {
  const b = ev.target.closest('[data-acao]')
  if (!b) return
  const n = estado.lista.find(x => x.id === b.dataset.id)
  if (!n) return
  if (b.dataset.acao === 'editar') {
    preencherFormulario(n); desenharTudo()
    $('ed-form').scrollIntoView({ behavior: 'smooth', block: 'start' })
  } else if (confirm('Excluir esta notícia da lista?\n\n' + n.titulo.pt)) {
    estado.lista = estado.lista.filter(x => x.id !== n.id)
    if (estado.editandoId === n.id) preencherFormulario(null)
    salvarRascunho(); desenharTudo()
  }
}

function baixar() {
  const blob = new Blob([gerarArquivo()], { type: 'text/javascript;charset=utf-8' })
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob); a.download = NOME_ARQUIVO
  document.body.appendChild(a); a.click(); a.remove()
  setTimeout(() => URL.revokeObjectURL(a.href), 1000)
  mostrarOk('Arquivo baixado. Troque dados/' + NOME_ARQUIVO + ' no GitHub por ele.')
}

function copiar() {
  const campo = $('ed-saida')
  const pronto = () => mostrarOk('Conteúdo copiado.')
  if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(campo.value).then(pronto, () => { campo.select(); document.execCommand('copy'); pronto() })
  else { campo.select(); document.execCommand('copy'); pronto() }
}

function voltarAoArquivo() {
  if (!confirm('Descartar o rascunho deste navegador e voltar à lista que está no arquivo do site?')) return
  try { localStorage.removeItem(CHAVE_RASCUNHO) } catch (e) {}
  estado.lista = lerDoArquivo(); estado.rascunho = false
  preencherFormulario(null); desenharTudo()
}

/* ══ 8. INÍCIO ══ */
/* A lista que está no arquivo do site (dados/noticias-publicadas.js, carregado antes deste script). Cópia, para não mexer no original. */
function lerDoArquivo() {
  return (typeof NOTICIAS_PUBLICADAS !== 'undefined' ? NOTICIAS_PUBLICADAS : []).map(n => JSON.parse(JSON.stringify(n)))
}

function iniciar() {
  let guardado = null
  try { guardado = JSON.parse(localStorage.getItem(CHAVE_RASCUNHO)) } catch (e) {}
  if (Array.isArray(guardado)) { estado.lista = guardado; estado.rascunho = true } else { estado.lista = lerDoArquivo() }
  preencherFormulario(null)

  $('ed-form').addEventListener('submit', aoSalvar)
  $('ed-form').addEventListener('input', desenharPrevia)
  $('ed-lista').addEventListener('click', aoClicarNaLista)
  $('b-limpar').addEventListener('click', () => { preencherFormulario(null); desenharTudo() })
  $('b-baixar').addEventListener('click', baixar)
  $('b-copiar').addEventListener('click', copiar)
  $('b-recarregar').addEventListener('click', voltarAoArquivo)
  desenharTudo()
}
iniciar()
