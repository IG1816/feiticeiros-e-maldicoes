/* ============================================================
   creator.js — Criador de Personagem (assistente passo-a-passo)
   ============================================================ */
(function () {
  window.FEM = window.FEM || {};
  window.FEM.views = window.FEM.views || {};
  const R = () => window.FEM.rules;

  function blankPC() {
    return {
      id: window.FEM.Store.newId(),
      name: "", concept: "", level: 1,
      method: "pointbuy",
      base: { for: 10, des: 10, con: 10, int: 10, sab: 10, pre: 10 },
      originId: "inato", clanId: null, bonus2: "for", bonus1: "con",
      specId: "combate", cdAttr: "for",
      techniqueId: "proporcoes",
      trained: [], // skill ids
      saveTrained: [], // save ids
      equipment: ""
    };
  }

  function finalAttrs(pc) {
    const out = Object.assign({}, pc.base);
    const o = R().origins.find(x => x.id === pc.originId);
    if (o && o.hasTechnique !== undefined) {
      // bônus genérico +2/+1 (aplica para inato/derivado/feto/zenin etc.)
      if (["inato", "derivado", "feto"].indexOf(pc.originId) >= 0) {
        out[pc.bonus2] += 2; out[pc.bonus1] += 1;
      }
      if (pc.originId === "herdado") {
        const clan = (o.clans || []).find(c => c.id === pc.clanId);
        if (clan) {
          if (clan.attrs[0] === "any") { out[pc.bonus2] += 2; out[pc.bonus1] += 1; }
          else { out[clan.attrs[0]] += 2; out[clan.attrs[1]] += 1; }
        }
      }
      if (pc.originId === "restringido") { out.for += 1; out.des += 1; out.con += 1; out[pc.bonus2] += 1; out[pc.bonus1] += 1; }
      if (pc.originId === "sem-tecnica") { out[pc.bonus2] += 2; out[pc.bonus1] += 2; }
    }
    return out;
  }

  function derived(pc) {
    const r = R();
    const fa = finalAttrs(pc);
    const spec = r.specializations.find(s => s.id === pc.specId);
    const modCon = r.modifier(fa.con);
    const modDes = r.modifier(fa.des);
    const modSab = r.modifier(fa.sab);
    const modCd = r.modifier(fa[pc.cdAttr]);
    const tb = r.trainingBonus(pc.level);
    const pv = r.startingPV(spec, modCon) + (pc.level - 1) * r.pvPerLevel(spec, modCon);
    let pe;
    if (spec.usesStamina) pe = 0;
    else pe = spec.peBase * pc.level + (spec.peAddMod ? Math.max(0, modCd) : 0);
    const percepTrained = pc.trained.indexOf("percepcao") >= 0;
    const atencao = r.derived.attention(modSab + (percepTrained ? tb : 0));
    return {
      fa, spec, modCon, modDes, modSab, modCd, tb, pv, pe,
      defesa: r.derived.defense(pc.level, modDes),
      atencao, iniciativa: modDes,
      cd: 10 + Math.max(1, Math.floor(pc.level / 2)) + modCd,
      stamina: spec.usesStamina ? (10 + modCon) * pc.level : 0
    };
  }

  function pointsUsed(pc) {
    const r = R();
    return Object.values(pc.base).reduce((sum, v) => sum + (r.pointBuy.cost[v] || 0), 0);
  }

  window.FEM.views.creator = function (existingId) {
    const r = R();
    let pc = existingId ? (window.FEM.Store.get(existingId) || blankPC()) : blankPC();
    let step = 0;
    const steps = ["Identidade", "Atributos", "Origem", "Especialização", "Técnica", "Perícias", "Revisão"];

    const wrap = document.createElement("div");
    wrap.innerHTML =
      '<h1 class="section-title">Criar Personagem</h1>' +
      '<p class="section-sub">Monte um feiticeiro completo seguindo o Livro de Regras v2.5.2.</p>' +
      '<div class="wizard">' +
        '<div class="wiz-steps" id="wizSteps"></div>' +
        '<div><div class="wiz-body panel" id="wizBody" style="padding:24px"></div>' +
        '<div class="wiz-actions"><button class="btn ghost" id="wizPrev">← Voltar</button>' +
        '<button class="btn primary" id="wizNext">Próximo →</button></div></div>' +
      '</div>';

    const stepsEl = wrap.querySelector("#wizSteps");
    function paintSteps() {
      stepsEl.innerHTML = "";
      steps.forEach((s, i) => {
        const b = document.createElement("button");
        b.className = "wiz-step" + (i === step ? " active" : "") + (i < step ? " done" : "");
        b.innerHTML = '<span class="num">' + (i < step ? "✓" : (i + 1)) + '</span>' + s;
        b.onclick = () => { step = i; render(); };
        stepsEl.appendChild(b);
      });
    }

    const body = wrap.querySelector("#wizBody");

    function field(label, inner) { return '<div class="field"><label>' + label + '</label>' + inner + '</div>'; }

    function renderIdentity() {
      body.innerHTML =
        field("Nome do personagem", '<input type="text" id="fName" value="' + (pc.name || "") + '" placeholder="Ex.: Yuji Itadori">') +
        field("Conceito / descrição", '<textarea id="fConcept" rows="3" placeholder="Personalidade, ideais, ligações...">' + (pc.concept || "") + '</textarea>') +
        field("Nível (1–20)", '<input type="text" id="fLevel" value="' + pc.level + '" style="width:90px">');
      body.querySelector("#fName").oninput = e => pc.name = e.target.value;
      body.querySelector("#fConcept").oninput = e => pc.concept = e.target.value;
      body.querySelector("#fLevel").oninput = e => { let v = parseInt(e.target.value, 10); pc.level = isNaN(v) ? 1 : Math.max(1, Math.min(20, v)); };
    }

    function renderAttrs() {
      const used = pointsUsed(pc);
      const remain = r.pointBuy.total - used;
      body.innerHTML =
        '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:16px">' +
          '<div><b style="font-family:var(--font-display);font-size:18px">Compra por Pontos</b><div class="muted" style="font-size:13px">Base 10 · valores 8–15 · custos do livro</div></div>' +
          '<span class="points-badge">Pontos restantes: <b id="ptRemain">' + remain + '</b></span>' +
        '</div>' +
        '<div class="attr-grid" id="attrGrid"></div>' +
        '<p class="muted" style="font-size:12.5px;margin-top:14px">Os bônus de Origem (+2/+1) são aplicados na etapa de Origem. Valores fixos alternativos: 15,14,13,12,10,8.</p>';
      const grid = body.querySelector("#attrGrid");
      r.attributes.forEach(a => {
        const box = document.createElement("div");
        box.className = "attr-box";
        const v = pc.base[a.id];
        box.innerHTML =
          '<div class="an">' + a.name + '</div>' +
          '<div class="av" id="av_' + a.id + '">' + v + '</div>' +
          '<div class="am">mod ' + (r.modifier(v) >= 0 ? "+" : "") + r.modifier(v) + '</div>' +
          '<div class="attr-ctrls"><button class="stepper" data-a="' + a.id + '" data-d="-1">−</button>' +
          '<button class="stepper" data-a="' + a.id + '" data-d="1">+</button></div>';
        grid.appendChild(box);
      });
      grid.querySelectorAll(".stepper").forEach(btn => {
        btn.onclick = () => {
          const id = btn.dataset.a, d = parseInt(btn.dataset.d, 10);
          const nv = pc.base[id] + d;
          if (nv < r.pointBuy.min || nv > r.pointBuy.max) return;
          // checa orçamento
          const test = Object.assign({}, pc.base); test[id] = nv;
          const cost = Object.values(test).reduce((s, x) => s + (r.pointBuy.cost[x] || 0), 0);
          if (cost > r.pointBuy.total) return;
          pc.base[id] = nv;
          renderAttrs();
        };
      });
    }

    function renderOrigin() {
      let html = '<div class="option-grid" id="origGrid"></div><div id="origExtra" style="margin-top:18px"></div>';
      body.innerHTML = html;
      const grid = body.querySelector("#origGrid");
      r.origins.forEach(o => {
        const el = document.createElement("div");
        el.className = "option" + (o.id === pc.originId ? " selected" : "");
        el.innerHTML = '<h4>' + o.icon + " " + o.name + '</h4><p>' + o.blurb + '</p>';
        el.onclick = () => {
          pc.originId = o.id;
          if (o.forcesSpec) pc.specId = o.forcesSpec;
          if (o.banSpec && pc.specId === o.banSpec) pc.specId = "combate";
          if (!o.hasTechnique) pc.techniqueId = null;
          else if (!pc.techniqueId) pc.techniqueId = "proporcoes";
          renderOrigin();
        };
        grid.appendChild(el);
      });
      const o = r.origins.find(x => x.id === pc.originId);
      const extra = body.querySelector("#origExtra");
      let ex = '<div class="panel" style="padding:16px 18px"><b style="font-family:var(--font-display)">' + o.name + '</b>' +
        '<p class="muted" style="margin:6px 0">' + o.attrBonus + '</p>' +
        '<ul style="margin:6px 0 0;padding-left:18px;color:#cfc9e6">' + o.features.map(f => '<li>' + f + '</li>').join("") + '</ul></div>';
      // seletor de clã
      if (o.id === "herdado") {
        ex += '<div class="field" style="margin-top:16px"><label>Clã</label><select id="selClan">' +
          o.clans.map(c => '<option value="' + c.id + '"' + (c.id === pc.clanId ? " selected" : "") + '>' + c.name + ' — ' + c.note + '</option>').join("") + '</select></div>';
      }
      // bônus +2/+1 (origens genéricas)
      if (["inato", "derivado", "feto", "sem-tecnica", "restringido"].indexOf(o.id) >= 0 || (o.id === "herdado")) {
        const showGeneric = ["inato", "derivado", "feto"].indexOf(o.id) >= 0 || (o.id === "herdado" && pc.clanId === "zenin") || o.id === "sem-tecnica" || o.id === "restringido";
        if (showGeneric) {
          const lbl = o.id === "sem-tecnica" ? "Distribua os bônus (+2 e +2)" : o.id === "restringido" ? "Bônus físicos adicionais (+1 e +1)" : "Bônus de atributo (+2 e +1)";
          ex += '<div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:14px">' +
            '<div class="field" style="flex:1;min-width:160px"><label>' + lbl + '</label><select id="selB2">' +
              r.attributes.map(a => '<option value="' + a.id + '"' + (a.id === pc.bonus2 ? " selected" : "") + '>' + a.name + '</option>').join("") + '</select></div>' +
            '<div class="field" style="flex:1;min-width:160px"><label>&nbsp;</label><select id="selB1">' +
              r.attributes.map(a => '<option value="' + a.id + '"' + (a.id === pc.bonus1 ? " selected" : "") + '>' + a.name + '</option>').join("") + '</select></div>' +
          '</div>';
        }
      }
      extra.innerHTML = ex;
      const selClan = body.querySelector("#selClan");
      if (selClan) { if (!pc.clanId) pc.clanId = o.clans[0].id; selClan.value = pc.clanId; selClan.onchange = e => { pc.clanId = e.target.value; renderOrigin(); }; }
      const b2 = body.querySelector("#selB2"), b1 = body.querySelector("#selB1");
      if (b2) b2.onchange = e => pc.bonus2 = e.target.value;
      if (b1) b1.onchange = e => pc.bonus1 = e.target.value;
    }

    function renderSpec() {
      const o = r.origins.find(x => x.id === pc.originId);
      body.innerHTML = '<div class="option-grid" id="specGrid"></div><div id="cdBox" style="margin-top:18px"></div>';
      const grid = body.querySelector("#specGrid");
      r.specializations.forEach(s => {
        const locked = (s.requiresOrigin && pc.originId !== s.requiresOrigin) || (o.banSpec === s.id) || (o.forcesSpec && o.forcesSpec !== s.id);
        const el = document.createElement("div");
        el.className = "option" + (s.id === pc.specId ? " selected" : "");
        if (locked) { el.style.opacity = ".4"; el.style.pointerEvents = "none"; }
        el.innerHTML = '<h4>' + s.icon + " " + s.name + '</h4><p>' + s.blurb + '</p>' +
          '<div style="margin-top:8px;font-size:12px;color:var(--violet-bright)">PV inicial ' + s.pvBase + '+CON · PE ' + (s.usesStamina ? "—" : s.peBase + (s.peAddMod ? "+mod" : "")) + '</div>';
        if (!locked) el.onclick = () => { pc.specId = s.id; if (s.cdAttrs.indexOf(pc.cdAttr) < 0) pc.cdAttr = s.cdAttrs[0]; renderSpec(); };
        grid.appendChild(el);
      });
      const s = r.specializations.find(x => x.id === pc.specId);
      body.querySelector("#cdBox").innerHTML =
        '<div class="field"><label>Atributo para a CD de Especialização</label><select id="selCd">' +
        s.cdAttrs.map(a => '<option value="' + a + '"' + (a === pc.cdAttr ? " selected" : "") + '>' + r.attrName(a) + '</option>').join("") + '</select></div>' +
        '<div class="panel" style="padding:14px 16px"><b style="font-family:var(--font-display)">Habilidades base</b><ul style="margin:6px 0 0;padding-left:18px;color:#cfc9e6">' +
        s.features.map(f => '<li>' + f + '</li>').join("") + '</ul></div>';
      const selCd = body.querySelector("#selCd");
      if (selCd) selCd.onchange = e => pc.cdAttr = e.target.value;
    }

    function renderTechnique() {
      const o = r.origins.find(x => x.id === pc.originId);
      if (!o.hasTechnique) {
        body.innerHTML = '<div class="empty"><div class="big">🥋</div><b>' + o.name + '</b> não possui técnica amaldiçoada.<br>Esta origem foca em técnicas marciais / Novo Estilo da Sombra.</div>';
        pc.techniqueId = null;
        return;
      }
      const techs = window.FEM.techniques;
      body.innerHTML =
        field("Técnica Amaldiçoada", '<select id="selTech">' +
          techs.map(t => '<option value="' + t.id + '"' + (t.id === pc.techniqueId ? " selected" : "") + '>' + t.name + (t.character ? " — " + t.character : " (Original)") + '</option>').join("") +
        '</select>') +
        '<div id="techPreview"></div>';
      function preview() {
        const t = window.FEM.techById(pc.techniqueId);
        const startAb = t.abilities.filter(a => a.level === 0 || a.level === 1).slice(0, 8);
        body.querySelector("#techPreview").innerHTML =
          '<div class="detail-head" style="padding:18px">' +
            '<div class="dh-3d" id="cTechViewer" style="width:220px;height:220px"></div>' +
            '<div class="dh-info"><h1 style="font-size:24px">' + t.name + '</h1>' +
            '<p>' + t.summary + '</p>' +
            '<p class="muted" style="font-size:13px"><b>Básico:</b> ' + t.basic + '</p>' +
            '<button class="btn ghost sm" id="cTechFull">Ver todas as ' + t.abilities.length + ' habilidades →</button></div>' +
          '</div>' +
          '<div class="panel" style="padding:14px 16px"><b style="font-family:var(--font-display)">Habilidades iniciais sugeridas (Nível 0–1)</b>' +
          '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px">' +
          startAb.map(a => '<span class="tag">' + a.name + '</span>').join("") + '</div></div>';
        body.querySelector("#cTechFull").onclick = () => window.FEM.go("technique/" + t.id);
        setTimeout(() => {
          const viz = window.FEM.Viz.create(body.querySelector("#cTechViewer"), {
            color: t.color, element: t.element, techniqueId: t.id
          });
          window.FEM.UI.registerCleanup(() => viz.dispose());
        }, 20);
      }
      body.querySelector("#selTech").onchange = e => { pc.techniqueId = e.target.value; preview(); };
      preview();
    }

    function renderSkills() {
      const tb = r.trainingBonus(pc.level);
      const fa = finalAttrs(pc);
      body.innerHTML =
        '<p class="muted" style="margin-top:0">Marque as perícias em que o personagem é <b>Treinado</b> (soma +' + tb + ' de bônus de treinamento). Perícias marcadas com 🔒 só funcionam se treinadas.</p>' +
        '<div class="skill-list" id="skList"></div>' +
        '<h2 class="lvl-section"><span style="font-family:var(--font-display);font-size:16px">Testes de Resistência treinados</span></h2>' +
        '<div class="skill-list" id="saveList"></div>';
      const sk = body.querySelector("#skList");
      r.skills.forEach(s => {
        const checked = pc.trained.indexOf(s.id) >= 0;
        const row = document.createElement("label");
        row.className = "skill-row" + (checked ? " checked" : "");
        row.innerHTML = '<input type="checkbox"' + (checked ? " checked" : "") + '> ' + (s.trainedOnly ? "🔒 " : "") + s.name +
          '<span class="sk-attr">' + r.attrAbbr(s.attr) + '</span>';
        row.querySelector("input").onchange = e => {
          if (e.target.checked) pc.trained.push(s.id);
          else pc.trained = pc.trained.filter(x => x !== s.id);
          row.classList.toggle("checked", e.target.checked);
        };
        sk.appendChild(row);
      });
      const sv = body.querySelector("#saveList");
      r.saves.forEach(s => {
        const checked = pc.saveTrained.indexOf(s.id) >= 0;
        const row = document.createElement("label");
        row.className = "skill-row" + (checked ? " checked" : "");
        row.innerHTML = '<input type="checkbox"' + (checked ? " checked" : "") + '> ' + s.name + '<span class="sk-attr">' + r.attrAbbr(s.attr) + '</span>';
        row.querySelector("input").onchange = e => {
          if (e.target.checked) pc.saveTrained.push(s.id);
          else pc.saveTrained = pc.saveTrained.filter(x => x !== s.id);
          row.classList.toggle("checked", e.target.checked);
        };
        sv.appendChild(row);
      });
    }

    function renderReview() {
      const d = derived(pc);
      const o = r.origins.find(x => x.id === pc.originId);
      const t = pc.techniqueId ? window.FEM.techById(pc.techniqueId) : null;
      body.innerHTML =
        '<div class="detail-head" style="padding:18px;margin-bottom:18px">' +
          '<div class="dh-3d" id="revViewer" style="width:220px;height:220px"></div>' +
          '<div class="dh-info"><h1 style="font-size:26px">' + (pc.name || "Feiticeiro Sem Nome") + '</h1>' +
          '<p class="muted">Nível ' + pc.level + ' · ' + o.name + ' · ' + d.spec.name + (t ? ' · ' + t.name : "") + '</p>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">' +
            '<span class="tag red">PV ' + d.pv + '</span>' +
            '<span class="tag">' + (d.spec.usesStamina ? "Estamina " + d.stamina : "PE " + d.pe) + '</span>' +
            '<span class="tag">Defesa ' + d.defesa + '</span>' +
            '<span class="tag">CD ' + d.cd + '</span>' +
          '</div></div></div>' +
        '<div class="attr-grid" style="margin-bottom:18px">' +
          r.attributes.map(a => {
            const v = d.fa[a.id]; const m = r.modifier(v);
            return '<div class="attr-box"><div class="an">' + a.abbr + '</div><div class="av">' + v + '</div><div class="am">' + (m >= 0 ? "+" : "") + m + '</div></div>';
          }).join("") +
        '</div>' +
        '<dl class="kv panel" style="padding:16px 18px">' +
          '<dt>Atenção</dt><dd>' + d.atencao + '</dd>' +
          '<dt>Iniciativa</dt><dd>' + (d.iniciativa >= 0 ? "+" : "") + d.iniciativa + '</dd>' +
          '<dt>Deslocamento</dt><dd>9 m</dd>' +
          '<dt>Integridade da Alma</dt><dd>' + d.pv + '</dd>' +
          '<dt>Bônus de Treinamento</dt><dd>+' + d.tb + '</dd>' +
          '<dt>Perícias treinadas</dt><dd>' + (pc.trained.length ? pc.trained.map(id => (r.skills.find(s => s.id === id) || {}).name).join(", ") : "—") + '</dd>' +
        '</dl>' +
        '<div class="wiz-actions" style="margin-top:18px"><span></span><button class="btn primary" id="finBtn">✦ Finalizar e abrir ficha</button></div>';
      setTimeout(() => {
        const color = t ? t.color : "#8b5cf6"; const el = t ? t.element : "default";
        const viz = window.FEM.Viz.create(body.querySelector("#revViewer"), {
          color, element: el, techniqueId: pc.techniqueId,
          modelUrl: window.FEM.Models.get(pc.id) || null
        });
        window.FEM.UI.registerCleanup(() => viz.dispose());
      }, 20);
      body.querySelector("#finBtn").onclick = () => {
        window.FEM.Store.upsert(pc);
        window.FEM.UI.toast("Personagem salvo!");
        window.FEM.go("sheet/" + pc.id);
      };
    }

    function render() {
      paintSteps();
      [renderIdentity, renderAttrs, renderOrigin, renderSpec, renderTechnique, renderSkills, renderReview][step]();
      wrap.querySelector("#wizPrev").style.visibility = step === 0 ? "hidden" : "visible";
      wrap.querySelector("#wizNext").style.display = step === steps.length - 1 ? "none" : "inline-flex";
    }
    wrap.querySelector("#wizPrev").onclick = () => { if (step > 0) { step--; render(); } };
    wrap.querySelector("#wizNext").onclick = () => { if (step < steps.length - 1) { step++; render(); } };

    render();
    return wrap;
  };
})();
