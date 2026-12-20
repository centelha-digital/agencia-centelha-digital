/* Aviso de consentimento de cookies (LGPD) - Centelha Digital
   A escolha fica salva no navegador (localStorage, chave "centelha-cookies").
   Hoje o site não usa cookies de análise nem de publicidade. Quando o GA4 ou o
   Meta Pixel forem instalados, carregue-os dentro de aplicar() abaixo, só se
   a categoria correspondente estiver liberada. Quem quiser ouvir a escolha
   também pode usar: document.addEventListener('centelha:consent', e => e.detail) */
(() => {
   const KEY = 'centelha-cookies', VERSAO = 1;

   const ler = () => {
      try {
         const c = JSON.parse(localStorage.getItem(KEY));
         return c && c.v === VERSAO ? c : null;
      } catch (e) { return null; }
   };

   const aplicar = c => {
      window.centelhaConsent = c;
      // if (c.analise) { carregar o GA4 aqui }
      // if (c.marketing) { carregar o Meta Pixel aqui }
      document.dispatchEvent(new CustomEvent('centelha:consent', { detail: c }));
   };

   const salvar = (analise, marketing) => {
      const c = { v: VERSAO, necessarios: true, analise, marketing, data: new Date().toISOString() };
      try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) { }
      aplicar(c);
      fechar();
   };

   const box = document.createElement('section');
   box.className = 'ck';
   box.hidden = true;
   box.setAttribute('role', 'dialog');
   box.setAttribute('aria-modal', 'false');
   box.setAttribute('aria-labelledby', 'ck-t');
   box.innerHTML =
      '<h2 id="ck-t" tabindex="-1"><img src="img/favicon-32.png" alt="" width="22" height="22">Sua privacidade importa</h2>' +
      '<p>Usamos cookies essenciais para o site funcionar. Cookies de análise e de publicidade só serão usados se você permitir. ' +
      'Saiba mais na <a href="politica-de-cookies.html">Política de Cookies</a> e na <a href="politica-de-privacidade.html">Política de Privacidade</a>.</p>' +
      '<div class="ck-opts" id="ck-opts" hidden>' +
      '<label class="ck-opt"><b>Essenciais</b><small>Necessários para o site funcionar e ficar seguro. Sempre ativos.</small>' +
      '<span class="sw"><input type="checkbox" checked disabled aria-label="Cookies essenciais (sempre ativos)"><span></span></span></label>' +
      '<label class="ck-opt"><b>Desempenho e análise</b><small>Ajudam a entender como o site é usado, para melhorá-lo.</small>' +
      '<span class="sw"><input type="checkbox" id="ck-an" aria-label="Cookies de desempenho e análise"><span></span></span></label>' +
      '<label class="ck-opt"><b>Publicidade e marketing</b><small>Medem campanhas e permitem anúncios mais relevantes.</small>' +
      '<span class="sw"><input type="checkbox" id="ck-mk" aria-label="Cookies de publicidade e marketing"><span></span></span></label>' +
      '</div>' +
      '<div class="ck-acts">' +
      '<button type="button" class="ck-ok" id="ck-ok">Aceitar todos</button>' +
      '<button type="button" class="ck-no" id="ck-no">Rejeitar não essenciais</button>' +
      '<button type="button" class="ck-cfg" id="ck-cfg" aria-expanded="false" aria-controls="ck-opts">Personalizar preferências</button>' +
      '</div>';

   const $ = s => box.querySelector(s);
   const opts = $('#ck-opts'), cfg = $('#ck-cfg'), an = $('#ck-an'), mk = $('#ck-mk');
   let aberto = false;

   const mostrarOpcoes = v => {
      aberto = v;
      opts.hidden = !v;
      cfg.setAttribute('aria-expanded', String(v));
      cfg.textContent = v ? 'Salvar minhas preferências' : 'Personalizar preferências';
   };

   const abrir = (comOpcoes, foco) => {
      const c = ler();
      an.checked = !!(c && c.analise);
      mk.checked = !!(c && c.marketing);
      mostrarOpcoes(!!comOpcoes);
      box.hidden = false;
      if (foco) $('#ck-t').focus();
   };

   const fechar = () => { box.hidden = true; };

   $('#ck-ok').addEventListener('click', () => salvar(true, true));
   $('#ck-no').addEventListener('click', () => salvar(false, false));
   cfg.addEventListener('click', () => aberto ? salvar(an.checked, mk.checked) : mostrarOpcoes(true));
   box.addEventListener('keydown', e => { if (e.key === 'Escape' && ler()) fechar(); });

   // links "Preferências de cookies" (rodapé e página de cookies)
   document.addEventListener('click', e => {
      const a = e.target.closest('[data-cookie-prefs]');
      if (!a) return;
      e.preventDefault();
      abrir(true, true);
   });

   const iniciar = () => {
      document.body.appendChild(box);
      const c = ler();
      if (c) aplicar(c); else abrir(false, false);
   };
   if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
