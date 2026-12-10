'use strict'

// ESTA É A LISTA DE ARQUIVOS DO SITE. Todas as páginas (index.html, gta-vi.html...) carregam só este arquivo,
// e ele carrega o resto, na ordem abaixo. A ORDEM IMPORTA: não troque os arquivos de lugar.
// Para colocar um JOGO NOVO no ar, acrescente uma linha com o arquivo dele logo depois do último 'dados/guias/...'.
const ARQUIVOS_DO_SITE = [
  'js/casca.js',
  'js/nucleo.js',
  'dados/site.js',
  'dados/jogos-lista.js',
  'dados/novidades.js',
  'dados/dicas.js',
  'dados/sobre.js',
  'dados/desenvolvedores-base.js',
  'dados/textos.js',
  'dados/noticias.js',
  'dados/noticias-publicadas.js',
  'dados/calendario.js',
  'dados/guias/base-jogos.js',
  'dados/guias/abiotic-factor.js',
  'dados/guias/gta-vi.js',
  'dados/guias/vampire-survivors.js',
  'dados/guias/until-dawn.js',
  'dados/guias/ball-x-pit.js',
  'dados/guias/silent-hill-2.js',
  'dados/guias/bully.js',
  'dados/guias/disco-elysium.js',
  'dados/guias/alfred-hitchcock-vertigo.js',
  'dados/guias/subnautica.js',
  'dados/guias/this-war-of-mine-the-little-ones.js',
  'dados/guias/red-dead-redemption-2.js',
  'dados/guias/dark-souls-ii.js',
  'dados/guias/virginia.js',
  'dados/guias/vampyr.js',
  'dados/guias/shadow-of-the-colossus.js',
  'dados/guias/sanitarium.js',
  'dados/guias/gadget-past-as-future.js',
  'js/base.js',
  'js/paginas.js',
  'js/tela-do-jogo.js',
  'js/trofeus.js',
  'js/itens.js',
  'js/trilha-e-detalhes.js',
  'js/secoes-do-jogo.js',
  'js/busca.js',
  'js/eventos.js',
  'js/noticias.js',
  'js/calendario.js',
  'js/inicio.js'
]
/* ══════════════════════════════════════════════════════════════════════════
   COMO OS ARQUIVOS SÃO CARREGADOS (leia antes de mexer aqui)
   • Os scripts entram sem travar a página (antes era document.write): baixam em paralelo e rodam NA ORDEM da lista (async = false faz o papel do "defer").
   • Os arquivos dados/guias/<id>.js (um por jogo) são os mais pesados. Quem abre bully.html baixa só o do Bully. Os dos outros jogos
     só são baixados quando a pessoa vai para uma tela que precisa deles: Início, Guias, Notícias, Calendário, Dicas, Minha fila, Sobre
     (mostram % de todos os guias, novidades de todos...) ou as seções Vozes/Desenvolvedores (procuram a foto da mesma pessoa em outros jogos).
   • Para isso funcionar basta o que você já faz num jogo novo: o arquivo se chama dados/guias/<id>.js, com o MESMO <id> de dados/jogos-lista.js,
     e está na lista acima. Não há mais nada a registrar. (base-jogos.js é a exceção: cria o JOGOS e sempre carrega.)
   • showTab() e showJogo() (js/paginas.js e js/secoes-do-jogo.js) chamam gxAbrir() antes de abrir uma tela: se faltar dado, ele baixa e só então abre.
══════════════════════════════════════════════════════════════════════════ */
const GX_PASTA = 'dados/guias/'
const gxEhGuia = f => f.indexOf(GX_PASTA) === 0 && f !== GX_PASTA + 'base-jogos.js'
const gxId = f => f.slice(GX_PASTA.length, -3)
const GX_FEITO = {}     // arquivo -> true quando já foi pedido/executado
const GX_ESPERA = {}    // arquivo -> quem espera ele chegar
let GX_SEQ = 0          // conta as aberturas de tela: se a pessoa já foi para outra, a que estava esperando desiste
let GX_PARCIAL = false  // true quando a página abriu sem todos os guias (as telas gerais são refeitas quando o último chega)

/* O que uma tela precisa: 'todos' (todos os guias) ou o id do único jogo que ela mostra. */
function gxPrecisa(rota) {
  const p = String(rota).split('/')
  if (p[0] !== 'jogo') return 'todos'
  if (p[2] === 'vozes' || p[2] === 'desenvolvedores') return 'todos'
  return ARQUIVOS_DO_SITE.indexOf(GX_PASTA + p[1] + '.js') >= 0 ? p[1] : 'todos'
}
const gxFaltam = rota => { const q = gxPrecisa(rota); return ARQUIVOS_DO_SITE.filter(f => gxEhGuia(f) && !GX_FEITO[f] && (q === 'todos' || gxId(f) === q)) }

function gxScript(f, ao) {
  const s = document.createElement('script')
  s.async = false; s.src = f
  s.onload = () => ao(true); s.onerror = () => ao(false)
  document.body.appendChild(s)
}
function gxCarregar(f, ao) {
  if (GX_ESPERA[f]) { GX_ESPERA[f].push(ao); return }          // já está a caminho
  GX_ESPERA[f] = [ao]
  gxScript(f, ok => { if (ok) GX_FEITO[f] = true; const fila = GX_ESPERA[f]; delete GX_ESPERA[f]; fila.forEach(g => g()) })   // se falhar, tenta de novo na próxima navegação
}
/* Devolve false se a tela já pode abrir. Se faltar dado, baixa, devolve true e chama depois() quando tudo chegar. */
function gxAbrir(rota, depois) {
  const seq = ++GX_SEQ, faltam = gxFaltam(rota)
  if (!faltam.length) return false
  let restam = faltam.length
  faltam.forEach(f => gxCarregar(f, () => {
    if (--restam > 0) return
    if (GX_PARCIAL && gxFaltam('home').length === 0) { GX_PARCIAL = false; aplicarIdioma() }   // chegou o último guia: refaz as telas gerais com os dados completos
    if (seq === GX_SEQ) depois()
  }))
  return true
}

/* Primeira carga: tudo, menos os guias que a tela de entrada não usa. */
const GX_ENTRADA = gxPrecisa(location.hash.slice(1) || window.PAGINA_INICIAL || 'home')
const GX_INICIAIS = ARQUIVOS_DO_SITE.filter(f => !gxEhGuia(f) || GX_ENTRADA === 'todos' || gxId(f) === GX_ENTRADA)
GX_PARCIAL = GX_INICIAIS.length < ARQUIVOS_DO_SITE.length
GX_INICIAIS.forEach(f => { GX_FEITO[f] = true; gxScript(f, () => {}) })
