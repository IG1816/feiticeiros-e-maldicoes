/* ============================================================
   app.js — Núcleo do app: roteador, UI compartilhada, Início
   Carregado por último.
   ============================================================ */
(function () {
  window.FEM = window.FEM || {};
  window.FEM.views = window.FEM.views || {};

  // ---------- UI utilitária ----------
  let cleanups = [];
  const UI = {
    registerCleanup(fn) { cleanups.push(fn); },
    runCleanups() { cleanups.forEach(fn => { try { fn(); } catch (e) {} }); cleanups = []; },
    toast(msg) {
      let wrap = document.querySelector(".toast-wrap");
      if (!wrap) { wrap = document.createElement("div"); wrap.className = "toast-wrap"; document.body.appendChild(wrap); }
      const t = document.createElement("div"); t.className = "toast"; t.textContent = msg;
      wrap.appendChild(t);
      setTimeout(() => { t.style.opacity = "0"; t.style.transition = "opacity .3s"; setTimeout(() => t.remove(), 300); }, 2200);
    },
    confirm(msg, onYes) {
      const back = document.createElement("div"); back.className = "modal-back";
      back.innerHTML = '<div class="modal"><h3 style="font-family:var(--font-display);margin-top:0">Confirmar</h3><p>' + msg + '</p>' +
        '<div style="display:flex;gap:10px;justify-content:flex-end;margin-top:18px">' +
        '<button class="btn ghost" id="mNo">Cancelar</button><button class="btn danger" id="mYes">Confirmar</button></div></div>';
      document.body.appendChild(back);
      back.querySelector("#mNo").onclick = () => back.remove();
      back.querySelector("#mYes").onclick = () => { back.remove(); onYes(); };
      back.onclick = e => { if (e.target === back) back.remove(); };
    }
  };
  window.FEM.UI = UI;

  // ---------- Navegação ----------
  window.FEM.go = function (route) {
    if (location.hash === "#/" + route) render();
    else location.hash = "#/" + route;
  };

  // ---------- Início ----------
  window.FEM.views.home = function () {
    const nTech = window.FEM.techniques.length;
    const nChar = window.FEM.characters.length;
    const nAb = window.FEM.techniques.reduce((s, t) => s + t.abilities.length, 0);
    const nChap = (window.FEM.story || []).length;
    const wrap = document.createElement("div");
    wrap.innerHTML =
      '<section class="hero">' +
        '<div class="hero-jp">呪術</div>' +
        '<h1>Domínio <span class="accent">Digital</span></h1>' +
        '<p class="lead">Sua mesa online para <b>Feiticeiros &amp; Maldições</b>. Explore a galeria 3D dos feiticeiros, consulte o compêndio completo de técnicas amaldiçoadas e crie personagens com um sistema completo — tudo num só lugar.</p>' +
        '<div class="hero-cta">' +
          '<button class="btn primary" data-route="story">⚔️ Jogar Modo História</button>' +
          '<button class="btn" data-route="creator">✦ Criar Personagem</button>' +
          '<button class="btn ghost" data-route="gallery">Galeria 3D</button>' +
        '</div>' +
        '<div class="stat-row">' +
          '<div class="stat"><b>' + nChar + '</b><span>Feiticeiros</span></div>' +
          '<div class="stat"><b>' + nTech + '</b><span>Técnicas</span></div>' +
          '<div class="stat"><b>' + nAb + '</b><span>Habilidades</span></div>' +
          '<div class="stat"><b>' + nChap + '</b><span>Capítulos</span></div>' +
        '</div>' +
      '</section>' +
      '<div class="feature-grid">' +
        feature("story", "🎴", "Modo História", nChap + " capítulos pelos arcos de JJK: combate tático por rodadas em mapas temáticos, contra maldições e chefes.") +
        feature("gallery", "🌀", "Galeria 3D", "Veja a aura amaldiçoada de cada personagem numa cena 3D interativa — ou plugue seu próprio modelo .glb.") +
        feature("compendium", "📖", "Compêndio Completo", nTech + " técnicas e " + nAb + " habilidades catalogadas, organizadas por nível.") +
        feature("creator", "⚔️", "Criador de Personagem", "Atributos, origens, especializações, técnica e perícias — com cálculo automático de PV, PE e Defesa.") +
        feature("multiplayer", "🌐", "Multiplayer", "Salas online com chat e rolagens compartilhadas — ideal para mesa remota.") +
      '</div>';
    wrap.querySelectorAll("[data-route]").forEach(el => el.onclick = () => window.FEM.go(el.dataset.route));
    function feature(route, ico, title, text) {
      return '<div class="feature" data-route="' + route + '"><div class="ico">' + ico + '</div><h3>' + title + '</h3><p>' + text + '</p></div>';
    }
    return wrap;
  };

  // ---------- Roteador ----------
  function parseHash() {
    const h = location.hash.replace(/^#\/?/, "");
    const parts = h.split("/");
    return { route: parts[0] || "home", arg: parts[1] || null };
  }

  function render() {
    UI.runCleanups();
    const { route, arg } = parseHash();
    const app = document.getElementById("app");
    app.innerHTML = "";
    let view;
    switch (route) {
      case "gallery": view = window.FEM.views.gallery(); break;
      case "story": view = window.FEM.views.story(); break;
      case "compendium": view = window.FEM.views.compendium(); break;
      case "technique": view = window.FEM.views.technique(arg); break;
      case "creator": view = window.FEM.views.creator(arg); break;
      case "sheets": view = window.FEM.views.sheets(); break;
      case "sheet": view = window.FEM.views.sheet(arg); break;
      case "multiplayer": view = window.FEM.views.multiplayer(); break;
      default: view = window.FEM.views.home();
    }
    app.appendChild(view);
    window.scrollTo(0, 0);
    // nav ativo
    document.querySelectorAll(".navlink").forEach(b => b.classList.toggle("active", b.dataset.route === route || (route === "home" && b.dataset.route === "home")));
    // fecha menu mobile
    document.querySelector(".mainnav").classList.remove("open");
  }

  // ---------- Boot ----------
  function boot() {
    document.querySelectorAll(".navlink, .brand").forEach(el => {
      el.addEventListener("click", () => window.FEM.go(el.dataset.route));
    });
    const mt = document.getElementById("menuToggle");
    if (mt) mt.onclick = () => document.querySelector(".mainnav").classList.toggle("open");
    window.addEventListener("hashchange", render);
    if (!location.hash) location.hash = "#/home";
    else render();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
