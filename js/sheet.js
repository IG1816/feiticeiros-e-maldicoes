/* ============================================================
   sheet.js — Lista de fichas + Ficha de personagem com trackers
   ============================================================ */
(function () {
  window.FEM = window.FEM || {};
  window.FEM.views = window.FEM.views || {};
  const R = () => window.FEM.rules;

  function finalAttrs(pc) {
    const r = R();
    const out = Object.assign({}, pc.base);
    if (["inato", "derivado", "feto"].indexOf(pc.originId) >= 0) { out[pc.bonus2] += 2; out[pc.bonus1] += 1; }
    if (pc.originId === "herdado") {
      const o = r.origins.find(x => x.id === "herdado");
      const clan = (o.clans || []).find(c => c.id === pc.clanId);
      if (clan) { if (clan.attrs[0] === "any") { out[pc.bonus2] += 2; out[pc.bonus1] += 1; } else { out[clan.attrs[0]] += 2; out[clan.attrs[1]] += 1; } }
    }
    if (pc.originId === "restringido") { out.for += 1; out.des += 1; out.con += 1; out[pc.bonus2] += 1; out[pc.bonus1] += 1; }
    if (pc.originId === "sem-tecnica") { out[pc.bonus2] += 2; out[pc.bonus1] += 2; }
    return out;
  }
  function derive(pc) {
    const r = R(), fa = finalAttrs(pc);
    const spec = r.specializations.find(s => s.id === pc.specId);
    const modCon = r.modifier(fa.con), modDes = r.modifier(fa.des), modSab = r.modifier(fa.sab), modCd = r.modifier(fa[pc.cdAttr]);
    const tb = r.trainingBonus(pc.level);
    const pv = r.startingPV(spec, modCon) + (pc.level - 1) * r.pvPerLevel(spec, modCon);
    const pe = spec.usesStamina ? (10 + modCon) * pc.level : spec.peBase * pc.level + (spec.peAddMod ? Math.max(0, modCd) : 0);
    return {
      fa, spec, tb, modDes, modCd, pv, pe,
      defesa: r.derived.defense(pc.level, modDes),
      atencao: r.derived.attention(modSab + (pc.trained.indexOf("percepcao") >= 0 ? tb : 0)),
      iniciativa: modDes, cd: 10 + Math.max(1, Math.floor(pc.level / 2)) + modCd,
      usesStamina: spec.usesStamina
    };
  }

  // ---- Lista de fichas ----
  window.FEM.views.sheets = function () {
    const list = window.FEM.Store.load();
    const wrap = document.createElement("div");
    let html = '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px">' +
      '<div><h1 class="section-title">Minhas Fichas</h1><p class="section-sub">Personagens salvos neste navegador.</p></div>' +
      '<button class="btn primary" id="newPc">+ Novo personagem</button></div>';
    if (!list.length) {
      html += '<div class="empty"><div class="big">📜</div>Nenhuma ficha ainda. Crie seu primeiro feiticeiro!</div>';
    } else {
      html += '<div class="sheet-list" id="sl"></div>';
    }
    wrap.innerHTML = html;
    wrap.querySelector("#newPc").onclick = () => window.FEM.go("creator");
    const sl = wrap.querySelector("#sl");
    if (sl) list.sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0)).forEach(pc => {
      const t = pc.techniqueId ? window.FEM.techById(pc.techniqueId) : null;
      const spec = R().specializations.find(s => s.id === pc.specId);
      const card = document.createElement("div");
      card.className = "sheet-card";
      card.style.borderLeft = "4px solid " + (t ? t.color : "#8b5cf6");
      card.innerHTML =
        '<h3>' + (pc.name || "Sem nome") + '</h3>' +
        '<div class="meta">Nível ' + pc.level + ' · ' + (spec ? spec.name : "") + (t ? ' · ' + t.name : "") + '</div>' +
        '<div class="actions">' +
          '<button class="btn sm" data-act="open">Abrir ficha</button>' +
          '<button class="btn sm ghost" data-act="edit">Editar</button>' +
          '<button class="btn sm danger" data-act="del">Excluir</button>' +
        '</div>';
      card.querySelector('[data-act=open]').onclick = () => window.FEM.go("sheet/" + pc.id);
      card.querySelector('[data-act=edit]').onclick = () => window.FEM.go("creator/" + pc.id);
      card.querySelector('[data-act=del]').onclick = () => {
        window.FEM.UI.confirm("Excluir " + (pc.name || "ficha") + "?", () => { window.FEM.Store.remove(pc.id); window.FEM.go("sheets"); });
      };
      sl.appendChild(card);
    });
    return wrap;
  };

  // ---- Ficha ----
  window.FEM.views.sheet = function (id) {
    const r = R();
    const pc = window.FEM.Store.get(id);
    const wrap = document.createElement("div");
    if (!pc) { wrap.innerHTML = '<div class="empty">Ficha não encontrada.</div>'; return wrap; }
    const d = derive(pc);
    const t = pc.techniqueId ? window.FEM.techById(pc.techniqueId) : null;
    // estado runtime
    if (pc.curPV == null) pc.curPV = d.pv;
    if (pc.curPE == null) pc.curPE = d.pe;
    pc.conditions = pc.conditions || [];
    pc.trackers = pc.trackers || [];
    pc.diceLog = pc.diceLog || [];
    const save = () => window.FEM.Store.upsert(pc);

    const color = t ? t.color : "#8b5cf6";
    wrap.innerHTML =
      '<div class="breadcrumb"><b id="bcSheets">Minhas Fichas</b> › ' + (pc.name || "Ficha") + '</div>' +
      '<div class="sheet-grid">' +
        '<div class="sheet-aside">' +
          '<div class="sheet-3d" id="sheetViewer"></div>' +
          '<div class="panel" style="padding:16px">' +
            '<h3 style="font-family:var(--font-display);margin:0 0 2px">' + (pc.name || "Sem nome") + '</h3>' +
            '<div class="muted" style="font-size:13px;margin-bottom:12px">Nv ' + pc.level + ' · ' + d.spec.name + (t ? ' · ' + t.name : "") + '</div>' +
            resourceHtml() +
            '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px">' +
              '<span class="tag">Def ' + d.defesa + '</span><span class="tag">CD ' + d.cd + '</span>' +
              '<span class="tag">Atenção ' + d.atencao + '</span><span class="tag">Inic ' + (d.iniciativa >= 0 ? "+" : "") + d.iniciativa + '</span>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div>' +
          attrPanel() +
          dicePanel() +
          conditionPanel() +
          trackerPanel() +
          abilitiesPanel() +
        '</div>' +
      '</div>';

    function resourceHtml() {
      const pvPct = Math.max(0, Math.min(100, (pc.curPV / d.pv) * 100));
      const pePct = d.pe ? Math.max(0, Math.min(100, (pc.curPE / d.pe) * 100)) : 0;
      return '<div class="resource"><div class="rl"><span>❤️ Pontos de Vida</span><span><b id="pvNow">' + pc.curPV + '</b> / ' + d.pv + '</span></div>' +
        '<div class="bar hp"><span id="pvBar" style="width:' + pvPct + '%"></span></div>' +
        '<div class="res-ctrls"><input type="text" id="pvDelta" placeholder="±valor"><button class="btn sm danger" id="pvDmg">Dano</button><button class="btn sm" id="pvHeal">Curar</button></div></div>' +
        (d.usesStamina ?
          '<div class="resource"><div class="rl"><span>🟢 Estamina</span><span><b id="peNow">' + pc.curPE + '</b> / ' + d.pe + '</span></div><div class="bar pe"><span id="peBar" style="width:' + pePct + '%"></span></div>' +
          '<div class="res-ctrls"><input type="text" id="peDelta" placeholder="±valor"><button class="btn sm" id="peSpend">Gastar</button><button class="btn sm" id="peRest">Repor</button></div></div>'
          :
          '<div class="resource"><div class="rl"><span>🟣 Energia Amaldiçoada</span><span><b id="peNow">' + pc.curPE + '</b> / ' + d.pe + '</span></div><div class="bar pe"><span id="peBar" style="width:' + pePct + '%"></span></div>' +
          '<div class="res-ctrls"><input type="text" id="peDelta" placeholder="±valor"><button class="btn sm" id="peSpend">Gastar</button><button class="btn sm" id="peRest">Repor</button></div></div>');
    }

    function attrPanel() {
      return '<div class="panel" style="padding:16px;margin-bottom:16px"><b style="font-family:var(--font-display)">Atributos & Perícias</b>' +
        '<div class="attr-grid" style="margin-top:12px">' +
        r.attributes.map(a => { const v = d.fa[a.id], m = r.modifier(v); return '<div class="attr-box"><div class="an">' + a.abbr + '</div><div class="av">' + v + '</div><div class="am">' + (m >= 0 ? "+" : "") + m + '</div></div>'; }).join("") +
        '</div>' +
        '<div class="skill-list" style="margin-top:14px">' +
        r.skills.map(s => {
          const trained = pc.trained.indexOf(s.id) >= 0;
          const bonus = r.modifier(d.fa[s.attr]) + (trained ? d.tb : 0);
          return '<div class="skill-row' + (trained ? " checked" : "") + '" style="cursor:default">' + s.name +
            '<span class="sk-attr">' + (bonus >= 0 ? "+" : "") + bonus + (trained ? " ◆" : "") + '</span></div>';
        }).join("") +
        '</div></div>';
    }

    function dicePanel() {
      return '<div class="panel" style="padding:16px;margin-bottom:16px"><b style="font-family:var(--font-display)">🎲 Rolador de Dados</b>' +
        '<div class="res-ctrls" style="margin:12px 0"><input type="text" id="diceInput" placeholder="Ex.: 8d12+5 ou 1d20+7" style="flex:1"><button class="btn sm primary" id="diceRoll">Rolar</button></div>' +
        '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px" id="quickDice">' +
          ['1d20', '2d6', '4d6kh3', '1d100'].map(f => '<button class="chip" data-f="' + f + '">' + f + '</button>').join("") +
          '<button class="chip" data-f="d20adv">d20 vantagem</button>' +
        '</div>' +
        '<div class="dice-log" id="diceLog"></div></div>';
    }

    function conditionPanel() {
      return '<div class="panel" style="padding:16px;margin-bottom:16px"><b style="font-family:var(--font-display)">⚠️ Condições</b>' +
        '<div style="margin:10px 0"><select id="condSel">' + r.conditions.map(c => '<option value="' + c.id + '">' + c.name + (c.stages ? " (etapas)" : "") + '</option>').join("") + '</select> ' +
        '<button class="btn sm" id="condAdd">+ Adicionar</button></div>' +
        '<div id="condList" style="display:flex;gap:6px;flex-wrap:wrap"></div></div>';
    }

    function trackerPanel() {
      return '<div class="panel" style="padding:16px;margin-bottom:16px"><b style="font-family:var(--font-display)">⏱️ Durações & Sustentações</b>' +
        '<div class="res-ctrls" style="margin:10px 0"><input type="text" id="trkName" placeholder="Ex.: Toque Queimante" style="flex:1"><input type="text" id="trkRounds" placeholder="rodadas" style="width:90px"><button class="btn sm" id="trkAdd">+</button></div>' +
        '<div class="tracker-list" id="trkList"></div>' +
        '<button class="btn sm ghost" id="roundTick" style="margin-top:10px">⏭️ Passar rodada (−1 em todas)</button></div>';
    }

    function abilitiesPanel() {
      if (!t) return '<div class="panel" style="padding:16px"><b style="font-family:var(--font-display)">Técnica</b><p class="muted" style="margin:8px 0 0">Personagem sem técnica amaldiçoada (foco marcial).</p></div>';
      return '<div class="panel" style="padding:16px"><div style="display:flex;justify-content:space-between;align-items:center">' +
        '<b style="font-family:var(--font-display)">' + t.name + ' — Habilidades</b>' +
        '<button class="btn sm ghost" id="openTech">Ver detalhes →</button></div>' +
        '<div style="margin-top:12px;display:flex;flex-direction:column;gap:8px" id="abList"></div></div>';
    }

    // ---- montar interações ----
    setTimeout(() => {
      const viz = window.FEM.Viz.create(wrap.querySelector("#sheetViewer"), {
        color, element: t ? t.element : "default",
        techniqueId: pc.techniqueId,
        modelUrl: window.FEM.Models.get(pc.id) || null
      });
      window.FEM.UI.registerCleanup(() => viz.dispose());
    }, 20);

    wrap.querySelector("#bcSheets").onclick = () => window.FEM.go("sheets");
    const openTech = wrap.querySelector("#openTech");
    if (openTech) openTech.onclick = () => window.FEM.go("technique/" + t.id);

    // recursos
    function refreshBars() {
      wrap.querySelector("#pvNow").textContent = pc.curPV;
      wrap.querySelector("#peNow").textContent = pc.curPE;
      wrap.querySelector("#pvBar").style.width = Math.max(0, Math.min(100, (pc.curPV / d.pv) * 100)) + "%";
      wrap.querySelector("#peBar").style.width = (d.pe ? Math.max(0, Math.min(100, (pc.curPE / d.pe) * 100)) : 0) + "%";
      save();
    }
    const pvDelta = () => Math.abs(parseInt(wrap.querySelector("#pvDelta").value, 10) || 0);
    const peDelta = () => Math.abs(parseInt(wrap.querySelector("#peDelta").value, 10) || 0);
    wrap.querySelector("#pvDmg").onclick = () => { pc.curPV = Math.max(0, pc.curPV - pvDelta()); refreshBars(); };
    wrap.querySelector("#pvHeal").onclick = () => { pc.curPV = Math.min(d.pv, pc.curPV + pvDelta()); refreshBars(); };
    wrap.querySelector("#peSpend").onclick = () => { pc.curPE = Math.max(0, pc.curPE - peDelta()); refreshBars(); };
    wrap.querySelector("#peRest").onclick = () => { pc.curPE = Math.min(d.pe, pc.curPE + peDelta()); refreshBars(); };

    // dados
    const logEl = wrap.querySelector("#diceLog");
    function paintLog() {
      logEl.innerHTML = pc.diceLog.slice(0, 14).map(e => e).join("");
    }
    function logRoll(label, html) {
      pc.diceLog.unshift('<div class="dice-entry">' + html + '</div>');
      pc.diceLog = pc.diceLog.slice(0, 30); save(); paintLog();
    }
    function doFormula(f) {
      if (f === "d20adv") {
        const res = window.FEM.Dice.d20(0, { advantage: true });
        logRoll("", '<span class="de-formula">d20 (vantagem) [' + res.rolls.join(", ") + ']</span> → <span class="de-total">' + res.total + '</span>' + (res.crit ? ' <span class="de-crit">CRÍTICO!</span>' : ""));
        return;
      }
      const res = window.FEM.Dice.roll(f);
      if (!res) return;
      const detail = res.parts.map(p => p.type === "dice" ? p.text + " [" + p.results.join(",") + "]" : p.text).join(" ");
      logRoll("", '<span class="de-formula">' + detail + '</span> → <span class="de-total">' + res.total + '</span>');
    }
    wrap.querySelector("#diceRoll").onclick = () => { const v = wrap.querySelector("#diceInput").value.trim(); if (v) doFormula(v); };
    wrap.querySelector("#diceInput").addEventListener("keydown", e => { if (e.key === "Enter") wrap.querySelector("#diceRoll").click(); });
    wrap.querySelector("#quickDice").querySelectorAll(".chip").forEach(b => b.onclick = () => doFormula(b.dataset.f));
    paintLog();

    // condições
    const condList = wrap.querySelector("#condList");
    function paintConds() {
      condList.innerHTML = pc.conditions.length ? "" : '<span class="muted" style="font-size:13px">Nenhuma condição ativa.</span>';
      pc.conditions.forEach((cid, i) => {
        const c = r.conditions.find(x => x.id === cid) || { name: cid };
        const tag = document.createElement("span");
        tag.className = "tag red"; tag.style.cursor = "pointer";
        tag.innerHTML = c.name + " ✕";
        tag.title = "Remover";
        tag.onclick = () => { pc.conditions.splice(i, 1); save(); paintConds(); };
        condList.appendChild(tag);
      });
    }
    wrap.querySelector("#condAdd").onclick = () => { pc.conditions.push(wrap.querySelector("#condSel").value); save(); paintConds(); };
    paintConds();

    // trackers
    const trkList = wrap.querySelector("#trkList");
    function paintTrk() {
      trkList.innerHTML = pc.trackers.length ? "" : '<span class="muted" style="font-size:13px">Nenhuma duração ativa.</span>';
      pc.trackers.forEach((tr, i) => {
        const el = document.createElement("div");
        el.className = "tracker-item";
        el.innerHTML = '<span class="ti-name">' + tr.name + '</span><span class="ti-rounds">' + tr.rounds + ' rod.</span>' +
          '<button class="stepper" data-i="' + i + '" style="width:26px;height:26px">✕</button>';
        el.querySelector("button").onclick = () => { pc.trackers.splice(i, 1); save(); paintTrk(); };
        trkList.appendChild(el);
      });
    }
    wrap.querySelector("#trkAdd").onclick = () => {
      const name = wrap.querySelector("#trkName").value.trim();
      const rounds = parseInt(wrap.querySelector("#trkRounds").value, 10) || 1;
      if (!name) return;
      pc.trackers.push({ name, rounds }); save(); paintTrk();
      wrap.querySelector("#trkName").value = ""; wrap.querySelector("#trkRounds").value = "";
    };
    wrap.querySelector("#roundTick").onclick = () => {
      pc.trackers.forEach(tr => tr.rounds--);
      pc.trackers = pc.trackers.filter(tr => tr.rounds > 0);
      save(); paintTrk();
      window.FEM.UI.toast("Rodada avançada.");
    };
    paintTrk();

    // abilities w/ quick-roll
    if (t) {
      const abList = wrap.querySelector("#abList");
      t.abilities.forEach(a => {
        const dice = (a.text.match(/\d+d\d+/g) || []);
        const el = document.createElement("div");
        el.style.cssText = "display:flex;justify-content:space-between;gap:10px;align-items:center;padding:8px 10px;border:1px solid var(--border);border-radius:9px;background:var(--panel-solid)";
        el.innerHTML = '<span style="font-size:13.5px"><b>' + a.name + '</b> <span class="muted">· ' +
          (a.level === "max" ? "Máxima" : a.level === "dominio" ? "Domínio" : "Nv " + a.level) + (a.cast ? " · " + a.cast : "") + '</span></span>' +
          '<span style="display:flex;gap:5px;flex-wrap:wrap" class="abDice"></span>';
        const dd = el.querySelector(".abDice");
        Array.from(new Set(dice)).slice(0, 4).forEach(f => {
          const b = document.createElement("button"); b.className = "chip"; b.textContent = f;
          b.onclick = () => doFormula(f);
          dd.appendChild(b);
        });
        abList.appendChild(el);
      });
    }

    return wrap;
  };
})();
