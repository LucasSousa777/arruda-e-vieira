// Faixa de cookies (LGPD) + evento generate_lead nos cliques do WhatsApp.
// O Google Analytics é carregado no <head> com o consentimento negado por padrão;
// só grava cookies depois que a pessoa toca em "Aceitar".
(function () {
  var CHAVE = 'av-cookies';
  var gtag = window.gtag || function () {};

  function lerEscolha() { try { return localStorage.getItem(CHAVE); } catch (e) { return null; } }
  function salvarEscolha(v) { try { localStorage.setItem(CHAVE, v); } catch (e) {} }

  // ---- faixa ----
  var css = '.ck{position:fixed;left:1rem;right:1rem;bottom:calc(1rem + env(safe-area-inset-bottom));z-index:800;max-width:30rem;padding:1.1rem 1.2rem;background:var(--c2,#2a1c16);border:1px solid var(--line,rgba(230,213,195,.14));box-shadow:0 18px 50px rgba(0,0,0,.45);color:var(--mute,#b9a99b);font:400 .86rem/1.55 var(--f-b,sans-serif);opacity:0;transform:translateY(12px);transition:opacity .5s,transform .5s}' +
    '.ck.on{opacity:1;transform:none}' +
    '.ck p{margin:0 0 .9rem;color:inherit}' +
    '.ck a{color:var(--g1,#d8b98f)}' +
    '.ck__b{display:flex;gap:.6rem;flex-wrap:wrap}' +
    '.ck button{cursor:pointer;padding:.65rem 1.1rem;font:500 .85rem/1 var(--f-b,sans-serif);letter-spacing:.02em;border:1px solid var(--line,rgba(230,213,195,.2));background:none;color:var(--cr,#f2e6d8)}' +
    '.ck button.ck__ok{background:var(--cr,#f2e6d8);color:#1f140f;border-color:transparent}' +
    '@media (min-width:760px){.ck{right:auto;left:1.5rem;bottom:1.5rem}}' +
    '@media (prefers-reduced-motion:reduce){.ck{transition:none}}';

  function mostrarFaixa() {
    if (document.querySelector('.ck')) return;
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var el = document.createElement('div');
    el.className = 'ck'; el.setAttribute('role', 'region'); el.setAttribute('aria-label', 'Aviso de cookies');
    el.innerHTML = '<p>Usamos cookies do Google Analytics para entender como o site é usado. Só ativamos se você aceitar. <a href="/privacidade/#cookies">Saiba mais</a></p>' +
      '<div class="ck__b"><button type="button" class="ck__ok">Aceitar</button><button type="button" class="ck__no">Recusar</button></div>';
    document.body.appendChild(el);
    requestAnimationFrame(function () { requestAnimationFrame(function () { el.classList.add('on'); }); });
    function escolher(v) {
      salvarEscolha(v);
      gtag('consent', 'update', { analytics_storage: v });
      el.classList.remove('on');
      setTimeout(function () { el.remove(); }, 500);
    }
    el.querySelector('.ck__ok').addEventListener('click', function () { escolher('granted'); });
    el.querySelector('.ck__no').addEventListener('click', function () { escolher('denied'); });
  }

  // Um link com data-cookies (na política de privacidade) reabre a faixa para mudar a escolha.
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-cookies]');
    if (b) { e.preventDefault(); mostrarFaixa(); }
  });

  if (!lerEscolha()) {
    // Na página inicial, espera a tela de abertura sair antes de mostrar a faixa.
    var intro = document.getElementById('intro');
    var atraso = intro && getComputedStyle(intro).display !== 'none' ? 3200 : 800;
    setTimeout(mostrarFaixa, atraso);
  }

  // ---- generate_lead: clique em qualquer link do WhatsApp das advogadas ----
  var ADVOGADAS = { '5581998230697': 'Dra. Vivian Yalle', '5581993028195': 'Dra. Daysiane Arruda' };
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="wa.me/"]');
    if (!a) return;
    var num = (a.getAttribute('href').match(/wa\.me\/(\d+)/) || [])[1];
    if (!ADVOGADAS[num]) return; // ignora o link do desenvolvedor do site
    var secao = a.closest('section[id], dialog, footer');
    gtag('event', 'generate_lead', {
      method: 'whatsapp',
      advogada: ADVOGADAS[num],
      local: secao ? (secao.id || secao.tagName.toLowerCase()) : 'pagina',
      pagina: location.pathname
    });
  });
})();
