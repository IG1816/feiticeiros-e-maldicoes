/* ============================================================
   compendium.js — Telas Compêndio e Detalhe de Técnica
   ============================================================ */
(function () {
  window.FEM = window.FEM || {};
  window.FEM.views = window.FEM.views || {};

  const levelLabel = (lv) => {
    if (lv === "max") return "Técnica Máxima";
    if (lv === "dominio") return "Expansão de Domínio";
    return "Nível " + lv;
  };
  const levelOrder = (lv) => (lv === "max" ? 6 : lv === "dominio" ? 7 : Number(lv));
  const kindTag = (k) => {
    const map = { passiva: ["", "Passiva"], maxima: ["gold", "Máxima"], dominio: ["red", "Domínio"], fenomeno: ["cyan", "Fenômeno"], invocacao: ["cyan", "Invocação"] };
    return map[k] || null;
  };

  // ---- Compêndio ----
  window.FEM.views.compendium = function () {
    const techs = window.FEM.techniques;
    const wrap = document.createElement("div");
    wrap.innerHTML =
      '<h1 class="section-title">Compêndio de Técnicas Amaldiçoadas</h1>' +
      '<p class="section-sub">' + techs.length + ' técnicas catalogadas da Enciclopédia Amaldiçoada — todas as habilidades por nível.</p>' +
      '<div class="toolbar">' +
        '<div class="search"><span>🔍</span><input id="cSearch" placeholder="Buscar técnica, personagem ou conceito..."></div>' +
      '</div>' +
      '<div class="chips" id="cChips" style="margin-bottom:18px"></div>' +
      '<div class="card-grid" id="cGrid"></div>';

    const filters = [
      { id: "all", label: "Todas" },
      { id: "obra", label: "Da Obra" },
      { id: "original", label: "Originais" }
    ];
    let active = "all", query = "";
    const chips = wrap.querySelector("#cChips");
    filters.forEach(f => {
      const b = document.createElement("button");
      b.className = "chip" + (f.id === "all" ? " active" : "");
      b.textContent = f.label;
      b.onclick = () => { active = f.id; chips.querySelectorAll(".chip").forEach(c => c.classList.remove("active")); b.classList.add("active"); render(); };
      chips.appendChild(b);
    });

    const grid = wrap.querySelector("#cGrid");
    function render() {
      grid.innerHTML = "";
      const q = query.toLowerCase();
      techs.filter(t => {
        if (active !== "all" && t.origin !== active) return false;
        if (!q) return true;
        return (t.name + " " + (t.character || "") + " " + t.summary).toLowerCase().indexOf(q) >= 0;
      }).forEach(t => {
        const card = document.createElement("div");
        card.className = "tcard";
        card.innerHTML =
          '<div class="tcard-aura" style="background:radial-gradient(circle at 50% 30%, ' + t.color + '55, transparent 70%)"></div>' +
          '<div class="tcard-jp" style="color:' + t.color + '">' + (t.kanji || "呪") + '</div>' +
          '<div class="tcard-body">' +
            '<div class="tcard-char">' + (t.character || "Técnica Original") + '</div>' +
            '<div class="tcard-name">' + t.name + '</div>' +
            '<div class="tcard-tags">' +
              '<span class="tag ' + (t.origin === "original" ? "cyan" : "") + '">' + (t.origin === "original" ? "Original" : "Da Obra") + '</span>' +
              '<span class="tag">' + t.abilities.length + ' habilidades</span>' +
            '</div>' +
          '</div>';
        card.onclick = () => window.FEM.go("technique/" + t.id);
        grid.appendChild(card);
      });
      if (!grid.children.length) grid.innerHTML = '<div class="empty"><div class="big">🕳️</div>Nenhuma técnica encontrada.</div>';
    }
    wrap.querySelector("#cSearch").addEventListener("input", e => { query = e.target.value; render(); });
    render();
    return wrap;
  };

  // ---- Detalhe da Técnica ----
  window.FEM.views.technique = function (id) {
    const t = window.FEM.techById(id);
    const wrap = document.createElement("div");
    if (!t) { wrap.innerHTML = '<div class="empty">Técnica não encontrada.</div>'; return wrap; }
    const ch = window.FEM.charByTechnique(t.id);

    // agrupar por nível
    const groups = {};
    t.abilities.forEach(a => { (groups[a.level] = groups[a.level] || []).push(a); });
    const order = Object.keys(groups).sort((a, b) => levelOrder(a) - levelOrder(b));

    let html =
      '<div class="breadcrumb"><b id="bcComp">Compêndio</b> › ' + t.name + '</div>' +
      '<div class="detail-head">' +
        '<div class="dh-jp" style="color:' + t.color + '">' + (t.kanji || "呪") + '</div>' +
        '<div class="dh-3d" id="techViewer"></div>' +
        '<div class="dh-info">' +
          '<div class="tag ' + (t.origin === "original" ? "cyan" : "gold") + '">' + (t.origin === "original" ? "Técnica Original" : "Técnica da Obra") + '</div>' +
          '<h1>' + t.name + '</h1>' +
          (t.character ? '<p class="muted" style="margin:0 0 6px">' + t.character + (ch ? ' · ' + ch.grade : "") + '</p>' : "") +
          '<p>' + t.summary + '</p>' +
          (ch ? '<button class="btn ghost sm" id="toChar">Ver ' + ch.name + ' na Galeria 3D</button>' : "") +
        '</div>' +
      '</div>' +
      '<div class="panel" style="padding:18px 20px;margin-bottom:8px">' +
        '<b style="font-family:var(--font-display)">Funcionamento Básico</b>' +
        '<p style="margin:8px 0 0;color:#cfc9e6">' + t.basic + '</p>' +
      '</div>';

    order.forEach(lv => {
      html += '<div class="lvl-section"><h2>' + levelLabel(lv) + '</h2></div>';
      groups[lv].forEach(a => {
        const kt = kindTag(a.kind);
        const meta = [];
        if (a.cast) meta.push('<span><b>Conjuração:</b> ' + a.cast + '</span>');
        if (a.range) meta.push('<span><b>Alcance:</b> ' + a.range + '</span>');
        if (a.area) meta.push('<span><b>Área:</b> ' + a.area + '</span>');
        if (a.target) meta.push('<span><b>Alvo:</b> ' + a.target + '</span>');
        if (a.duration) meta.push('<span><b>Duração:</b> ' + a.duration + '</span>');
        html +=
          '<div class="ability">' +
            '<div class="ab-head"><span class="ab-name">' + a.name + '</span>' +
              (kt ? '<span class="tag ' + kt[0] + '">' + kt[1] + '</span>' : "") + '</div>' +
            (meta.length ? '<div class="ab-meta">' + meta.join("") + '</div>' : "") +
            '<div class="ab-desc">' + a.text + '</div>' +
          '</div>';
      });
    });

    wrap.innerHTML = html;
    wrap.querySelector("#bcComp").onclick = () => window.FEM.go("compendium");
    const toChar = wrap.querySelector("#toChar");
    if (toChar) toChar.onclick = () => window.FEM.go("gallery");

    setTimeout(() => {
      const viz = window.FEM.Viz.create(wrap.querySelector("#techViewer"), {
        color: t.color, element: t.element, techniqueId: t.id
      });
      window.FEM.UI.registerCleanup(() => viz.dispose());
    }, 30);
    return wrap;
  };
})();
