'use strict'

window.addEventListener('hashchange', () => showTab(location.hash.slice(1)))

/* Wallpaper, Logo e Icon (nomes e pasta em dados/site.js, IMAGENS_SITE). Cada um só entra se o arquivo existir; senão fica o visual de sempre. */
function usarSeExistir(url, ao) {
  if (!url) return
  const im = new Image()
  im.onload = () => ao(url)
  im.src = url                                           // sem arquivo, onload nunca dispara e nada muda
}
function aplicarImagensSite() {
  usarSeExistir(IMAGENS_SITE.icon, url => {
    let l = document.querySelector('link[rel="icon"]')
    if (!l) { l = document.createElement('link'); l.rel = 'icon'; document.head.appendChild(l) }
    l.type = /\.ico$/i.test(url) ? 'image/x-icon' : 'image/webp'; l.href = url   // .ico = image/x-icon
  })
  usarSeExistir(IMAGENS_SITE.logo, url => {
    const marca = document.querySelector('.brand svg')
    if (!marca) return
    const img = document.createElement('img')
    img.className = 'brand-logo'; img.src = url; img.alt = ''; img.setAttribute('aria-hidden', 'true')
    marca.replaceWith(img)
    document.querySelector('.brand').classList.add('tem-logo')   // a logo já traz o nome SENNIIIN: o texto ao lado é escondido (css/site.css, .brand.tem-logo)
  })
  usarSeExistir(IMAGENS_SITE.wallpaper, url => {
    document.documentElement.style.setProperty('--wallpaper', 'url("' + new URL(url, location.href).href + '")')   // endereço completo: dentro do CSS, um caminho relativo seria lido a partir da pasta css/
    document.body.classList.add('tem-wallpaper')
  })
}

/* ════════════════════════════════════════════
   INÍCIO
   ════════════════════════════════════════════ */
carregar()
LANG = ESTADO.lang || 'pt'   // português é o padrão para todo mundo (e para o Google, que se apresenta como inglês); outro idioma só se a pessoa escolher no botão (fica salvo)
UI.vistoAnterior = ESTADO.visto
UI.dica = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 864e5) % DICAS.length
renderNav()
aplicarImagensSite()
aplicarIdioma()
iniciarRail()
iniciarRailDicas()
iniciarGrade()
iniciarRapidas()
iniciarBusca()
showTab(location.hash.slice(1) || window.PAGINA_INICIAL || 'home')   // PAGINA_INICIAL: definida só nas páginas de jogo (ex.: gta-vi.html abre direto no guia dele)
ESTADO.visto = hojeISO()
salvar()
document.body.classList.add('pronto')   // o site terminou de montar: solta o espaço reservado do <main> (css/site.css, body:not(.pronto) main)
