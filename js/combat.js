/* ============================================================
   combat.js — Motor de combate tático por rodadas
   Party 2–4 · Invocações · Domínio · Dados integrados
   FEM.Combat.start(container, opts)
   opts: { party|pc, enemies, mapKey, title, onVictory, onDefeat, onQuit }
   ============================================================ */
(function () {
  window.FEM = window.FEM || {};
  const R = () => window.FEM.rules;
  const D = () => window.FEM.Dice;

  function finalAttrs(pc) {
    const out = Object.assign({ for: 10, des: 10, con: 10, int: 10, sab: 10, pre: 10 }, pc.base || {});
    if (["inato", "derivado", "feto"].indexOf(pc.originId) >= 0) { out[pc.bonus2] += 2; out[pc.bonus1] += 1; }
    if (pc.originId === "herdado") {
      const o = R().origins.find(x => x.id === "herdado");
      const clan = (o.clans || []).find(c => c.id === pc.clanId);
      if (clan) { if (clan.attrs[0] === "any") { out[pc.bonus2] += 2; out[pc.bonus1] += 1; } else { out[clan.attrs[0]] += 2; out[clan.attrs[1]] += 1; } }
    }
    if (pc.originId === "restringido") { out.for += 1; out.des += 1; out.con += 1; out[pc.bonus2] += 1; out[pc.bonus1] += 1; }
    if (pc.originId === "sem-tecnica") { out[pc.bonus2] += 2; out[pc.bonus1] += 2; }
    return out;
  }

  const meters2cells = (m) => Math.max(1, Math.round(m / 1.5));
  function parseMeters(s) {
    if (!s) return null;
    if (/toque|próprio|proprio|pessoal/i.test(s)) return 1.5;
    if (/infinito/i.test(s)) return 60;
    const m = String(s).match(/([\d.,]+)\s*metros?/i);
    if (m) return parseFloat(m[1].replace(",", "."));
    return null;
  }
  const costByLevel = { 0: 1, 1: 2, 2: 3, 3: 5, 4: 8, 5: 12, max: 25, dominio: 15 };
  const SAVES = { fortitude: "fortitude", reflexos: "reflexos", vontade: "vontade", astúcia: "astucia", astucia: "astucia" };
  const DMG = ["cortante", "perfurante", "impacto", "queimante", "congelante", "chocante", "ácido", "venenoso", "psíquico", "radiante", "força", "radiante"];

  function parseAbilityToAction(a, dmgBonus, extra) {
    const dice = (a.text.match(/\d+d\d+/) || [])[0];
    if (!dice && a.kind !== "dominio") return null;
    let range = parseMeters(a.range);
    const area = parseMeters(a.area);
    if (range == null) range = area != null ? Math.max(area, 9) : 9;
    let mode = "save", save = "reflexos", half = true;
    const sv = a.text.match(/TR de (Fortitude|Reflexos|Vontade|Astúcia|Astucia)|resist[êe]ncia de (Fortitude|Reflexos|Vontade|Astúcia|Astucia)/i);
    if (/teste de ataque|rolagem de ataque|realiza(?:r)? (?:um|uma) ataque|ataque com/i.test(a.text) && !sv) {
      mode = "attack";
    } else if (sv) {
      const which = (sv[1] || sv[2] || "reflexos").toLowerCase().replace("ú", "u");
      save = SAVES[which] || "reflexos";
      half = /metade|reduz/i.test(a.text);
    }
    let dmgType = "Força";
    for (const d of DMG) if (new RegExp(d, "i").test(a.text)) { dmgType = d.charAt(0).toUpperCase() + d.slice(1); break; }
    const dominio = a.kind === "dominio";
    return {
      name: a.name, mode: dominio ? "domain" : mode, range, area: area || (dominio ? 9 : null),
      dice: dice || "4d10", bonus: dmgBonus, dmgType, save, half,
      cost: dominio ? 15 : (costByLevel[a.level] != null ? costByLevel[a.level] : 3),
      level: a.level, isDomain: dominio,
      domainTurnDmg: dominio && /5d10|50d10|rodada/i.test(a.text) ? (/\d+d\d+/.exec(a.text) || ["5d10"])[0] : null,
      domainSave: dominio ? "fortitude" : save
    };
  }

  function pcCombatant(pc, tag) {
    const r = R(), fa = finalAttrs(pc);
    const spec = r.specializations.find(s => s.id === pc.specId) || r.specializations[0];
    const lvl = pc.level || 1;
    const modCon = r.modifier(fa.con), modDes = r.modifier(fa.des), modFor = r.modifier(fa.for);
    const modCd = r.modifier(fa[pc.cdAttr] || "for");
    const tb = r.trainingBonus(lvl);
    const hp = r.startingPV(spec, modCon) + (lvl - 1) * r.pvPerLevel(spec, modCon);
    const pe = spec.usesStamina ? (10 + modCon) * lvl : spec.peBase * lvl + (spec.peAddMod ? Math.max(0, modCd) : 0);
    const saveT = pc.saveTrained || [];
    const sv = (id, attr) => r.modifier(fa[attr]) + (saveT.indexOf(id) >= 0 ? tb : 0);
    const tech = pc.techniqueId ? window.FEM.techById(pc.techniqueId) : null;

    const abilities = [{ name: "Ataque", mode: "attack", range: 1.5, dice: "1d8", bonus: modFor, dmgType: "Físico", cost: 0 }];
    const invocations = [];
    let utility = 0;
    if (tech) tech.abilities.forEach(a => {
      if (a.kind === "invocacao") {
        const inv = window.FEM.parseInvocationAbility(a);
        if (inv) invocations.push(inv);
        return;
      }
      if (a.kind === "passiva") { utility++; return; }
      const act = parseAbilityToAction(a, modCd);
      if (act) abilities.push(act); else utility++;
    });

    const P = window.FEM.Portraits;
    return {
      side: "pc", partyTag: tag, name: pc.name || "Feiticeiro", color: (tech ? tech.color : "#8b5cf6"),
      portrait: P ? P.forPc(pc) : null,
      element: tech ? tech.element : "default",
      hp, maxHp: hp, pe, maxPe: pe,
      def: r.derived.defense(lvl, modDes), atk: tb + Math.max(modFor, modDes),
      cd: 10 + Math.max(1, Math.floor(lvl / 2)) + modCd, init: modDes, speed: 9,
      saves: { fortitude: sv("fortitude", "con"), reflexos: sv("reflexos", "des"), vontade: sv("vontade", "sab"), astucia: sv("astucia", "int") },
      abilities, invocations, utilityCount: utility, ref: pc,
      domainActive: null, summons: []
    };
  }

  function summonCombatant(template, owner, idx) {
    const P = window.FEM.Portraits;
    return {
      side: "summon", ownerId: owner.id, name: template.name, color: template.color,
      portrait: P ? P.forSummon(template) : null, element: template.element,
      hp: template.hp, maxHp: template.hp, pe: 0, maxPe: 0,
      def: template.def, atk: template.atk, cd: owner.cd, init: template.init || 1, speed: template.speed || 6,
      saves: Object.assign({ fortitude: 2, reflexos: 2, vontade: 0, astucia: 0 }, template.saves || {}),
      abilities: (template.abilities || []).map(a => Object.assign({ cost: 0 }, a)),
      ref: template
    };
  }

  function enemyCombatant(def) {
    const P = window.FEM.Portraits;
    return {
      side: "enemy", name: def.name, color: def.color,
      portrait: P ? P.forEnemy(def) : null, element: def.element,
      hp: def.hp, maxHp: def.hp, pe: 999, maxPe: 999,
      def: def.def, atk: def.atk, cd: def.cd, init: def.init || 0, speed: def.speed || 9,
      saves: Object.assign({ fortitude: 0, reflexos: 0, vontade: 0, astucia: 0 }, def.saves || {}),
      abilities: (def.abilities || []).map(a => Object.assign({ cost: a.cost || 0 }, a)),
      traits: def.traits || [], boss: !!def.boss, ref: def
    };
  }

  function playerControlled(t) { return t.side === "pc" || t.side === "summon"; }

  window.FEM.pregens = [
    { id: "pre-megumi", name: "Recruta — Dez Sombras", level: 6, base: { for: 12, des: 14, con: 13, int: 13, sab: 12, pre: 8 }, originId: "herdado", clanId: "zenin", bonus2: "des", bonus1: "con", specId: "controlador", cdAttr: "sab", techniqueId: "dez-sombras", trained: ["feiticaria", "percepcao", "atletismo"], saveTrained: ["reflexos", "vontade"] },
    { id: "pre-nobara", name: "Recruta — Boneco de Palha", level: 6, base: { for: 13, des: 14, con: 12, int: 10, sab: 12, pre: 13 }, originId: "inato", bonus2: "des", bonus1: "for", specId: "combate", cdAttr: "des", techniqueId: "boneco-de-palha", trained: ["luta", "pontaria", "intimidacao"], saveTrained: ["fortitude", "reflexos"] },
    { id: "pre-gojo", name: "Elite — Ilimitado", level: 12, base: { for: 12, des: 15, con: 14, int: 15, sab: 14, pre: 13 }, originId: "herdado", clanId: "gojo", bonus2: "int", bonus1: "sab", specId: "tecnica", cdAttr: "int", techniqueId: "ilimitado", trained: ["feiticaria", "percepcao", "acrobacia"], saveTrained: ["reflexos", "vontade"] },
    { id: "pre-fire", name: "Recruta — Chamas do Desastre", level: 6, base: { for: 10, des: 13, con: 13, int: 14, sab: 12, pre: 12 }, originId: "inato", bonus2: "int", bonus1: "con", specId: "tecnica", cdAttr: "int", techniqueId: "chamas-do-desastre", trained: ["feiticaria", "ocultismo", "intuicao"], saveTrained: ["fortitude", "vontade"] },
    { id: "pre-yuji", name: "Recruta — Dádiva", level: 6, base: { for: 16, des: 14, con: 15, int: 10, sab: 12, pre: 10 }, originId: "feto", bonus2: "for", bonus1: "con", specId: "combate", cdAttr: "for", techniqueId: null, trained: ["luta", "atletismo", "intimidacao"], saveTrained: ["fortitude", "reflexos"] },
    { id: "pre-maki", name: "Recruta — Restrição", level: 7, base: { for: 16, des: 16, con: 14, int: 12, sab: 10, pre: 8 }, originId: "restringido", bonus2: "des", bonus1: "for", specId: "combate", cdAttr: "for", techniqueId: null, trained: ["luta", "atletismo", "acrobacia"], saveTrained: ["fortitude", "reflexos"] }
  ];

  const Combat = {};
  Combat.start = function (container, opts) {
    const maps = window.FEM.maps;
    const mp = maps[opts.mapKey] || maps.colegio;
    const COLS = mp.cols, ROWS = mp.rows;
    const party = (opts.party && opts.party.length) ? opts.party.slice(0, 4) : [opts.pc];

    const tokens = [];
    party.forEach((pc, i) => {
      const t = pcCombatant(pc, i);
      t.id = "T" + i;
      t.x = 1 + (i % 2);
      t.y = Math.floor(ROWS / 2) + Math.floor(i / 2) * 2 - 1;
      t.y = Math.max(0, Math.min(ROWS - 1, t.y));
      tokens.push(t);
    });
    (opts.enemies || []).forEach((eid, i) => {
      const def = window.FEM.enemyById(eid); if (!def) return;
      const t = enemyCombatant(def);
      t.id = "E" + i;
      t.x = COLS - 2 - (i % 2);
      t.y = Math.max(0, Math.min(ROWS - 1, Math.floor(ROWS / 2) + (i - Math.floor((opts.enemies.length - 1) / 2)) * 2));
      tokens.push(t);
    });

    const hazardAt = {};
    (mp.hazards || []).forEach(h => { hazardAt[h.x + "," + h.y] = h.type; });
    const blockedAt = {};

    tokens.forEach(t => { t.initRoll = D().rollDie(20) + t.init; t.defending = false; t.usedMove = false; t.usedAction = false; t.conditions = []; });
    const order = tokens.slice().sort((a, b) => b.initRoll - a.initRoll);
    let turnIndex = 0, round = 1, phase = "idle", selAbility = null, log = [], ended = false;
    let pending = null; // { attacker, ability, tgts, tIdx, hitData }

    function shortName(n) { return (n || "").split("—").pop().trim().split(" ")[0]; }

    function tokenAt(x, y) { return tokens.find(t => t.hp > 0 && t.x === x && t.y === y); }
    function cheb(ax, ay, bx, by) { return Math.max(Math.abs(ax - bx), Math.abs(ay - by)); }
    function active() { return order[turnIndex]; }
    function friendlySide(side) { return side === "pc" || side === "summon"; }
    function logLine(html, cls) { log.unshift('<div class="clog-line ' + (cls || "") + '">' + html + "</div>"); log = log.slice(0, 80); }

    function countSummons(owner) {
      return tokens.filter(t => t.side === "summon" && t.ownerId === owner.id && t.hp > 0).length;
    }

    function adjacentFree(x, y) {
      for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) {
        if (!dx && !dy) continue;
        const nx = x + dx, ny = y + dy;
        if (nx < 0 || ny < 0 || nx >= COLS || ny >= ROWS) continue;
        if (blockedAt[nx + "," + ny]) continue;
        if (!tokenAt(nx, ny)) return [nx, ny];
      }
      return null;
    }

    function spawnSummon(owner, inv) {
      if (countSummons(owner) >= 2) { logLine("⚠️ Máximo de 2 invocações ativas.", "miss"); return false; }
      if (inv.cost > owner.pe) return false;
      const spot = adjacentFree(owner.x, owner.y);
      if (!spot) { logLine("⚠️ Sem espaço adjacente para invocar.", "miss"); return false; }
      owner.pe -= inv.cost;
      const st = summonCombatant(inv.template, owner, countSummons(owner));
      st.id = "S" + owner.id + "_" + Date.now();
      st.x = spot[0]; st.y = spot[1];
      st.initRoll = D().rollDie(20) + st.init;
      tokens.push(st);
      order.push(st);
      order.sort((a, b) => b.initRoll - a.initRoll);
      logLine('🐾 <b>' + owner.name + '</b> invoca <b>' + st.name + '</b> (' + inv.cost + ' PE).', "buff");
      return true;
    }

    function reachable(tok) {
      const maxC = meters2cells(tok.speed);
      const seen = {}; const out = {};
      const start = tok.x + "," + tok.y; seen[start] = 0;
      let frontier = [[tok.x, tok.y, 0]];
      while (frontier.length) {
        const [x, y, d] = frontier.shift();
        if (d >= maxC) continue;
        for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) {
          if (!dx && !dy) continue;
          const nx = x + dx, ny = y + dy;
          if (nx < 0 || ny < 0 || nx >= COLS || ny >= ROWS) continue;
          const key = nx + "," + ny;
          if (blockedAt[key]) continue;
          const occ = tokenAt(nx, ny);
          if (occ && occ !== tok) continue;
          const nd = d + 1;
          if (seen[key] == null || nd < seen[key]) { seen[key] = nd; out[key] = nd; frontier.push([nx, ny, nd]); }
        }
      }
      delete out[start];
      return out;
    }

    function inDomain(tok, domain) {
      if (!domain) return false;
      const caster = tokens.find(t => t.id === domain.casterId);
      if (!caster || caster.hp <= 0) return false;
      return cheb(tok.x, tok.y, caster.x, caster.y) <= domain.radius;
    }

    function domainHazardTurn(tok) {
      tokens.filter(t => t.domainActive).forEach(caster => {
        const d = caster.domainActive;
        if (!d.domainTurnDmg || tok.id === caster.id) return;
        if (tok.side === caster.side || !inDomain(tok, d)) return;
        const sv = tok.saves[d.domainSave] || 0;
        const roll = D().d20(sv);
        if (roll.total < caster.cd + d.cdBonus) {
          const dmg = rollDmg(d.domainTurnDmg, d.cdBonus, false);
          tok.hp -= dmg;
          logLine('🌀 Domínio de <b>' + caster.name + '</b>: ' + tok.name + ' sofre ' + dmg + ' (' + d.domainTurnDmg + ').', "hit");
        }
      });
    }

    const root = document.createElement("div");
    root.className = "combat-root";
    container.innerHTML = "";
    container.appendChild(root);

    function render() {
      const me = active();
      const ctrl = playerControlled(me);
      root.innerHTML =
        '<div class="combat-top">' +
          '<div><div class="ct-title">' + (opts.title || "Combate") + '</div>' +
          '<div class="ct-sub muted">' + mp.name + ' · Rodada ' + round + (party.length > 1 ? ' · Grupo ' + party.length : '') + '</div></div>' +
          '<div class="ct-turn">Turno: <b style="color:' + me.color + '">' + me.name + '</b>' +
          (ctrl ? ' <span class="tag">você</span>' : ' <span class="tag red">inimigo</span>') +
          (me.domainActive ? ' <span class="tag gold">Domínio ativo</span>' : '') + '</div>' +
          '<button class="btn ghost sm" id="cbDice" title="Rolar dados">🎲</button>' +
          '<button class="btn ghost sm" id="cbQuit">Sair</button>' +
        '</div>' +
        '<div class="combat-main combat-arena-layout">' +
          '<div class="combat-board-wrap map-theme-' + (mp.theme || "default") + '">' +
            '<div class="arena-label">Campo de batalha · ' + mp.name + '</div>' +
            '<div class="move-hint" id="moveHint">🥾 Clique nas células <b style="color:#4ade80">verdes</b> para se mover</div>' +
            '<div class="cboard" id="cboard"></div></div>' +
          '<div class="combat-side">' + initiativePanel() + actorPanel() +
            '<div class="panel" style="padding:12px 14px;margin-top:12px"><b style="font-family:var(--font-display)">Registro</b><div class="clog" id="clog"></div></div>' +
          '</div></div>';
      root.style.setProperty("--map-bg", mp.bg);
      root.style.setProperty("--tile-a", mp.a || "#141422");
      root.style.setProperty("--tile-b", mp.b || "#101018");
      root.style.setProperty("--map-accent", mp.accent || "#8b5cf6");
      const moveHint = root.querySelector("#moveHint");
      if (moveHint) moveHint.classList.toggle("visible", phase === "move" && ctrl);
      root.querySelector("#cbQuit").onclick = () => { if (opts.onQuit) opts.onQuit(); };
      const db = root.querySelector("#cbDice");
      if (db) db.onclick = () => window.FEM.DiceTray && window.FEM.DiceTray.open();
      buildBoard();
      bindActor();
      root.querySelector("#clog").innerHTML = log.join("");
    }

    function initiativePanel() {
      return '<div class="panel" style="padding:12px 14px;margin-bottom:12px"><b style="font-family:var(--font-display)">Iniciativa</b><div class="init-list">' +
        order.map((t, i) => {
          const dead = t.hp <= 0;
          const tag = t.side === "summon" ? " 🐾" : t.side === "pc" ? "" : " ☠";
          const pimg = t.portrait ? '<img class="init-portrait" src="' + t.portrait + '" alt="">' : '<span class="init-dot" style="background:' + t.color + '"></span>';
          return '<div class="init-item' + (i === turnIndex ? " now" : "") + (dead ? " dead" : "") + '">' +
            pimg +
            '<span class="init-name">' + t.name + tag + '</span>' +
            '<span class="init-hp">' + Math.max(0, t.hp) + '/' + t.maxHp + '</span></div>';
        }).join("") + '</div></div>';
    }

    function actorPanel() {
      const me = active();
      if (!playerControlled(me)) return '<div class="panel" style="padding:14px"><span class="muted">Turno do inimigo…</span></div>';

      let abil = me.abilities.map((a, i) => {
        const dis = a.cost > me.pe && me.side === "pc";
        const dom = a.isDomain && me.domainActive;
        return '<button class="ability-btn' + (a.isDomain ? " domain" : "") + '" data-ab="' + i + '"' + (dis || dom ? " disabled" : "") + '>' +
          '<span>' + a.name + (a.isDomain ? " 🌀" : "") + '</span>' +
          '<span class="ab-cost">' + (a.cost ? a.cost + " PE" : "—") + ' · ' + (a.mode === "domain" ? "domínio" : a.mode === "attack" ? "ataque" : "TR " + a.save) + '</span></button>';
      }).join("");

      let invBtns = "";
      if (me.side === "pc" && me.invocations && me.invocations.length) {
        invBtns = '<div style="font-size:11px;color:var(--muted);margin:12px 0 4px">Invocações (' + countSummons(me) + '/2)</div><div class="ability-grid">';
        me.invocations.forEach((inv, i) => {
          const dis = inv.cost > me.pe || countSummons(me) >= 2;
          invBtns += '<button class="ability-btn summon" data-inv="' + i + '"' + (dis ? " disabled" : "") + '><span>🐾 ' + inv.abilityName + '</span><span class="ab-cost">' + inv.cost + ' PE</span></button>';
        });
        invBtns += '</div>';
      }

      return '<div class="panel actor-panel-card" style="padding:14px 16px;margin-bottom:12px">' +
        '<div class="actor-portrait-row">' +
          '<img class="actor-portrait-lg" src="' + (me.portrait || "") + '" alt="">' +
          '<div><b style="font-family:var(--font-display)">' + me.name + '</b>' +
          '<div class="muted" style="font-size:12px">Def ' + me.def + ' · CD ' + (me.cd + (me.domainActive ? me.domainActive.cdBonus : 0)) + '</div></div></div>' +
        '<div class="resource" style="margin-top:8px"><div class="rl"><span>❤️ PV</span><span>' + Math.max(0, me.hp) + '/' + me.maxHp + '</span></div>' +
        '<div class="bar hp"><span style="width:' + Math.max(0, me.hp / me.maxHp * 100) + '%"></span></div></div>' +
        (me.side === "pc" ? '<div class="resource"><div class="rl"><span>🟣 PE</span><span>' + me.pe + '/' + me.maxPe + '</span></div>' +
        '<div class="bar pe"><span style="width:' + (me.maxPe ? me.pe / me.maxPe * 100 : 0) + '%"></span></div></div>' : "") +
        '<div class="action-row">' +
          '<button class="btn sm' + (me.usedMove ? " ghost" : " primary") + '" id="actMove"' + (me.usedMove ? " disabled" : "") + '>🥾 Mover</button>' +
          '<button class="btn sm" id="actDef"' + (me.usedAction ? " disabled" : "") + '>🛡️ Defender</button>' +
          '<button class="btn sm ghost" id="actEnd">⏭️ Passar</button></div>' +
        '<div style="font-size:11px;color:var(--muted);margin:8px 0 4px">Ações (' + (me.usedAction ? "usada" : "disponível") + ')</div>' +
        '<div class="ability-grid"' + (me.usedAction ? ' style="opacity:.45;pointer-events:none"' : "") + '>' + abil + '</div>' +
        invBtns + '</div>';
    }

    function buildBoard() {
      const board = root.querySelector("#cboard");
      if (!board) return;
      board.style.gridTemplateColumns = "repeat(" + COLS + ", 1fr)";
      const me = active();
      const inMovePhase = phase === "move" && playerControlled(me);
      const reach = inMovePhase ? reachable(me) : {};
      const decor = mp.decor || {};
      let html = "";
      for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
        const key = x + "," + y;
        const haz = hazardAt[key];
        const tok = tokenAt(x, y);
        let cls = "ccell " + ((x + y) % 2 ? "cb" : "ca");
        if (mp.theme) cls += " mt-" + mp.theme;
        if (decor[key]) cls += " map-prop map-prop-" + decor[key];
        if (haz) cls += " hz-" + haz;
        if (reach[key] != null) cls += " reachable";
        let domainOverlay = false;
        tokens.forEach(c => {
          if (c.domainActive && inDomain({ x, y }, c.domainActive)) domainOverlay = true;
        });
        if (domainOverlay) cls += " domain-cell";
        let inner = "";
        if (tok) {
          const pct = Math.max(0, tok.hp / tok.maxHp * 100);
          const enemyTarget = tok.side === "enemy";
          const range = selAbility ? meters2cells(selAbility.range) : 1;
          const targetable = phase === "target" && playerControlled(me) && enemyTarget &&
            cheb(me.x, me.y, x, y) <= range;
          const sideCls = tok.side === "summon" ? " summon" : tok.side;
          const img = tok.portrait || "";
          inner = '<div class="ctoken ' + sideCls + (tok === me ? " active" : "") + (tok.defending ? " def" : "") +
            (targetable ? " targetable" : "") + (tok.hp <= 0 ? " dead" : "") + '" style="--tc:' + tok.color + '" data-tx="' + x + '" data-ty="' + y + '">' +
            '<img class="ctk-portrait" src="' + img + '" alt="" loading="lazy" onerror="this.style.display=\'none\'">' +
            '<span class="ctk-name">' + shortName(tok.name) + '</span>' +
            '<span class="ctk-hp"><span style="width:' + pct + '%"></span></span></div>';
        }
        html += '<div class="' + cls + '" data-x="' + x + '" data-y="' + y + '">' + inner + '</div>';
      }
      board.innerHTML = html;
      if (phase === "move" && playerControlled(me)) {
        board.querySelectorAll(".ccell.reachable").forEach(c => c.onclick = () => {
          me.x = parseInt(c.dataset.x, 10); me.y = parseInt(c.dataset.y, 10);
          me.usedMove = true; phase = "idle"; render();
        });
      }
      if (phase === "rolling") return;
      if (phase === "target" && playerControlled(me)) {
        board.querySelectorAll(".ctoken.targetable").forEach(tk => tk.onclick = () => {
          beginAction(me, selAbility, parseInt(tk.dataset.tx, 10), parseInt(tk.dataset.ty, 10));
        });
        if (selAbility && selAbility.mode === "domain") {
          board.querySelectorAll(".ccell").forEach(c => c.onclick = () => {
            resolveAction(me, selAbility, parseInt(c.dataset.x, 10), parseInt(c.dataset.y, 10));
          });
        }
      }
    }

    function bindActor() {
      const me = active();
      if (!playerControlled(me) || phase === "rolling") return;
      const mv = root.querySelector("#actMove");
      if (mv) mv.onclick = () => { phase = phase === "move" ? "idle" : "move"; selAbility = null; buildBoard(); };
      const df = root.querySelector("#actDef");
      if (df) df.onclick = () => { me.defending = true; me.usedAction = true; logLine("🛡️ <b>" + me.name + "</b> assume defesa (+2 Def).", "buff"); phase = "idle"; render(); };
      root.querySelector("#actEnd").onclick = () => endTurn();
      root.querySelectorAll(".ability-btn[data-ab]").forEach(b => b.onclick = () => {
        const a = me.abilities[parseInt(b.dataset.ab, 10)];
        if (a.cost > me.pe && me.side === "pc") return;
        if (a.isDomain && me.domainActive) return;
        selAbility = a;
        if (a.mode === "domain") {
          activateDomain(me, a);
          return;
        }
        phase = "target"; buildBoard();
      });
      root.querySelectorAll(".ability-btn[data-inv]").forEach(b => b.onclick = () => {
        const inv = me.invocations[parseInt(b.dataset.inv, 10)];
        if (!inv || me.usedAction) return;
        if (spawnSummon(me, inv)) { me.usedAction = true; phase = "idle"; render(); }
      });
    }

    function activateDomain(me, ability) {
      if (ability.cost) me.pe = Math.max(0, me.pe - ability.cost);
      const rounds = 3 + Math.max(0, Math.floor((me.ref.level || 1) / 4));
      me.domainActive = {
        casterId: me.id, rounds, radius: meters2cells(ability.area || 9),
        cdBonus: 5, guaranteedHit: true, domainTurnDmg: ability.domainTurnDmg,
        domainSave: ability.domainSave || "fortitude", name: ability.name
      };
      me.usedAction = true;
      logLine('🌀 <b>' + me.name + '</b> expande <b>' + ability.name + '</b>! Acerto garantido e CD +' + me.domainActive.cdBonus + ' por ' + rounds + ' rodadas.', "buff");
      phase = "idle"; selAbility = null;
      if (checkEnd()) return;
      render();
    }

    function rollDmg(dice, bonus, crit) {
      const res = D().roll(dice, { critForDamage: !!crit });
      let total = (res ? res.total : 0) + (bonus || 0);
      const caster = tokens.find(t => t.domainActive && playerControlled(t));
      if (caster && caster.domainActive) total += caster.domainActive.cdBonus;
      return total;
    }

    function effectiveCd(attacker) {
      let cd = attacker.cd;
      if (attacker.domainActive) cd += attacker.domainActive.cdBonus;
      tokens.forEach(c => { if (c.domainActive && c.id === attacker.id) cd += c.domainActive.cdBonus; });
      return cd;
    }

    function targetsFor(ability, cx, cy, side) {
      if (ability.mode === "domain") {
        const caster = tokens.find(t => t.id === (active().domainActive || {}).casterId) || active();
        return tokens.filter(t => t.hp > 0 && t.side !== side && inDomain(t, caster.domainActive));
      }
      if (ability.area) {
        const ac = meters2cells(ability.area);
        return tokens.filter(t => t.hp > 0 && t.side !== side && cheb(t.x, t.y, cx, cy) <= ac);
      }
      const t = tokenAt(cx, cy);
      return t && t.side !== side ? [t] : [];
    }

    function defOf(t) { return t.def + (t.defending ? 2 : 0); }

    function isAttackMode(ability, domainHit) {
      return ability.mode === "attack" || (domainHit && ability.mode !== "save");
    }

    function closeRollOverlay() {
      const ov = root.querySelector("#rollOverlay");
      if (ov) ov.remove();
    }

    function animateDie(faceEl, value) {
      if (!faceEl) return;
      faceEl.classList.add("rolling");
      let n = 0;
      const iv = setInterval(() => { faceEl.textContent = D().rollDie(20); n++; if (n > 8) { clearInterval(iv); faceEl.textContent = value; faceEl.classList.remove("rolling"); } }, 55);
    }

    function showRollOverlay(step, tgt, hitInfo) {
      closeRollOverlay();
      const p = pending;
      if (!p) return;
      const atk = p.attacker, ab = p.ability;
      const domainHit = atk.domainActive && atk.domainActive.guaranteedHit;
      const attackRoll = isAttackMode(ab, domainHit);

      const ov = document.createElement("div");
      ov.id = "rollOverlay";
      ov.className = "roll-overlay";
      ov.innerHTML =
        '<div class="roll-card panel">' +
          '<div class="roll-duel">' +
            '<div class="roll-fighter"><img src="' + (atk.portrait || "") + '"><span>' + shortName(atk.name) + '</span></div>' +
            '<div class="roll-vs">VS</div>' +
            '<div class="roll-fighter"><img src="' + (tgt.portrait || "") + '"><span>' + shortName(tgt.name) + '</span></div>' +
          '</div>' +
          '<div class="roll-ability tag">' + ab.name + '</div>' +
          (step === 1 ?
            '<div class="roll-step-title">' + (attackRoll ? "Passo 1 — Rolagem de ataque" : "Passo 1 — Teste de resistência") + '</div>' +
            '<p class="roll-hint muted">' + (attackRoll ?
              "Rode <b>1d20 + " + atk.atk + "</b> e compare com Defesa <b>" + defOf(tgt) + "</b> do alvo." :
              "Rode <b>1d20 + TR " + (ab.save || "reflexos") + "</b> do alvo vs CD <b>" + effectiveCd(atk) + "</b>.") + '</p>' +
            '<div class="d20-face" id="d20Face">?</div>' +
            '<div id="rollOutcome" class="roll-outcome"></div>' +
            '<button class="btn primary" id="btnDoRoll">🎲 Rolar ' + (attackRoll ? "ataque" : "resistência") + '</button>' :
            '<div class="roll-step-title">Passo 2 — Rolagem de dano</div>' +
            '<p class="roll-hint muted">Acerto! Agora rode o dano: <b>' + ab.dice + (ab.bonus ? " + " + ab.bonus : "") + '</b> (' + ab.dmgType + ')</p>' +
            '<div class="dmg-pool" id="dmgPool">?</div>' +
            '<div id="rollOutcome" class="roll-outcome">' + (hitInfo ? hitInfo : "") + '</div>' +
            '<button class="btn primary" id="btnDoDmg">🎲 Rolar dano</button>') +
          '<button class="btn ghost" id="btnRollCancel">Cancelar</button>' +
        '</div>';
      root.appendChild(ov);

      ov.querySelector("#btnRollCancel").onclick = () => { pending = null; phase = "idle"; closeRollOverlay(); render(); };

      if (step === 1) {
        ov.querySelector("#btnDoRoll").onclick = () => {
          const face = ov.querySelector("#d20Face");
          const out = ov.querySelector("#rollOutcome");
          let roll, passed, html;
          if (attackRoll) {
            roll = D().d20(atk.atk);
            passed = domainHit ? !roll.fumble : (roll.total >= defOf(tgt) || roll.crit);
            animateDie(face, roll.nat);
            html = 'd20: <b>' + roll.rolls.join(", ") + '</b> + ' + atk.atk + ' = <span class="de-total">' + roll.total + '</span> vs Def ' + defOf(tgt) +
              (roll.crit ? ' <span class="de-crit">CRÍTICO!</span>' : '') + (roll.fumble ? ' <span class="de-fumble">FALHA CRÍTICA</span>' : '') +
              '<br>' + (passed ? '<span class="de-crit">ACERTOU!</span>' : '<span class="de-fumble">ERROU</span>');
            p.hitData = { passed, crit: roll.crit, fumble: roll.fumble, attackRoll: true, rollTotal: roll.total };
          } else {
            const sv = tgt.saves[ab.save] || 0;
            roll = D().d20(sv);
            const resisted = !domainHit && roll.total >= effectiveCd(atk);
            passed = !resisted;
            animateDie(face, roll.nat);
            html = 'TR ' + ab.save + ': <b>' + roll.rolls.join(", ") + '</b> + ' + sv + ' = <span class="de-total">' + roll.total + '</span> vs CD ' + effectiveCd(atk) +
              '<br>' + (resisted ? '<span class="de-fumble">RESISTIU</span>' : '<span class="de-crit">FALHOU NA TR</span>');
            p.hitData = { passed, crit: false, halfOnResist: true, resisted, attackRoll: false, rollTotal: roll.total };
          }
          out.innerHTML = html;
          ov.querySelector("#btnDoRoll").disabled = true;
          if (passed && !p.hitData.fumble) {
            setTimeout(() => showRollOverlay(2, tgt, html), 900);
          } else {
            logLine((attackRoll ? "⚔️" : "✨") + ' <b>' + atk.name + '</b> · <b>' + ab.name + '</b> → ' + tgt.name + ': <b>sem dano</b> (' + (attackRoll ? "erro" : "resistiu") + ').', "miss");
            setTimeout(() => { advanceAfterTarget(); }, 1200);
          }
        };
      } else {
        ov.querySelector("#btnDoDmg").onclick = () => {
          const pool = ov.querySelector("#dmgPool");
          const res = D().roll(ab.dice, { critForDamage: !!p.hitData.crit });
          let dmg = (res ? res.total : 0) + (ab.bonus || 0);
          if (domainHit) dmg += atk.domainActive.cdBonus;
          if (p.hitData.halfOnResist && p.hitData.resisted) dmg = ab.half ? Math.floor(dmg / 2) : 0;
          pool.textContent = res ? res.parts.map(pt => pt.type === "dice" ? pt.kept.join("+") : pt.text).join(" ") : dmg;
          pool.classList.add("revealed");
          applyDamageToTarget(tgt, dmg, p.hitData.crit);
          ov.querySelector("#btnDoDmg").disabled = true;
          setTimeout(() => { advanceAfterTarget(); }, 1100);
        };
      }
    }

    function applyDamageToTarget(tg, dmg, crit) {
      const p = pending;
      if (!p) return;
      const atk = p.attacker, ab = p.ability;
      const domainHit = atk.domainActive && atk.domainActive.guaranteedHit;
      tg.hp -= dmg;
      logLine('💥 <b>' + atk.name + '</b> · <b>' + ab.name + '</b> → ' + tg.name + ': dano <b>' + dmg + '</b> ' + ab.dmgType +
        (crit ? ' <span class="de-crit">CRÍTICO</span>' : '') + (domainHit ? ' (domínio)' : '') + '.', "hit");
      if (tg.hp <= 0) logLine('☠️ <b>' + tg.name + '</b> derrotado!', "ko");
    }

    function advanceAfterTarget() {
      closeRollOverlay();
      const p = pending;
      if (!p) return;
      p.tIdx++;
      if (p.tIdx < p.tgts.length) {
        showRollOverlay(1, p.tgts[p.tIdx]);
        return;
      }
      p.attacker.usedAction = true;
      pending = null;
      phase = "idle";
      selAbility = null;
      if (checkEnd()) return;
      render();
    }

    function runAutoRolls(attacker, ability, tgts) {
      const domainHit = attacker.domainActive && attacker.domainActive.guaranteedHit;
      const cd = effectiveCd(attacker);
      tgts.forEach(tg => {
        if (isAttackMode(ability, domainHit)) {
          const roll = D().d20(attacker.atk);
          const hit = domainHit ? !roll.fumble : (roll.total >= defOf(tg) || roll.crit);
          if (hit && !roll.fumble) {
            const dmg = rollDmg(ability.dice, ability.bonus, roll.crit);
            tg.hp -= dmg;
            logLine('⚔️ <b>' + attacker.name + '</b> · <b>' + ability.name + '</b> → ' + tg.name + ': ataque <b>' + roll.total + '</b> vs Def ' + defOf(tg) + ' → dano <b>' + dmg + '</b>.', "hit");
          } else {
            logLine('⚔️ <b>' + attacker.name + '</b> errou ' + tg.name + ' (' + roll.total + ' vs Def ' + defOf(tg) + ').', "miss");
          }
        } else {
          const svMod = tg.saves[ability.save] || 0;
          const roll = D().d20(svMod);
          const success = !domainHit && roll.total >= cd;
          let dmg = rollDmg(ability.dice, ability.bonus, false);
          if (success) dmg = ability.half ? Math.floor(dmg / 2) : 0;
          tg.hp -= dmg;
          logLine('✨ <b>' + attacker.name + '</b> · <b>' + ability.name + '</b> → ' + tg.name + ': TR ' + roll.total + ' vs CD ' + cd + ' → dano <b>' + dmg + '</b>.', success ? "miss" : "hit");
        }
        if (tg.hp <= 0) logLine('☠️ <b>' + tg.name + '</b> derrotado!', "ko");
      });
      attacker.usedAction = true;
      phase = "idle";
      selAbility = null;
      if (checkEnd()) return;
      render();
    }

    function beginAction(attacker, ability, cx, cy) {
      const tgts = targetsFor(ability, cx, cy, attacker.side);
      if (!tgts.length && ability.mode !== "domain") return;
      if (ability.cost && attacker.side === "pc") attacker.pe = Math.max(0, attacker.pe - ability.cost);

      if (playerControlled(attacker)) {
        pending = { attacker, ability, tgts, tIdx: 0, hitData: null };
        phase = "rolling";
        render();
        showRollOverlay(1, tgts[0]);
        return;
      }
      runAutoRolls(attacker, ability, tgts);
    }

    function resolveAction(attacker, ability, cx, cy) {
      beginAction(attacker, ability, cx, cy);
    }

    function checkEnd() {
      const pcs = tokens.filter(t => (t.side === "pc" || t.side === "summon") && t.hp > 0);
      const hasPc = tokens.some(t => t.side === "pc" && t.hp > 0);
      const ens = tokens.filter(t => t.side === "enemy");
      if (ens.every(t => t.hp <= 0)) { ended = true; finish(true); return true; }
      if (!hasPc || pcs.length === 0) { ended = true; finish(false); return true; }
      return false;
    }

    function finish(victory) {
      root.innerHTML = '<div class="combat-end" style="--map-bg:' + mp.bg + '"><div class="ce-card panel">' +
        '<div class="ce-emoji">' + (victory ? "🏆" : "💀") + '</div>' +
        '<h1 style="font-family:var(--font-display)">' + (victory ? "Vitória!" : "Derrota") + '</h1>' +
        '<p class="muted">' + (victory ? "Os inimigos foram exorcizados." : "Seu grupo foi derrotado.") + '</p>' +
        '<div style="display:flex;gap:10px;justify-content:center;margin-top:16px">' +
        '<button class="btn primary" id="ceCont">' + (victory ? "Continuar" : "Tentar de novo") + '</button>' +
        '<button class="btn ghost" id="ceQuit">Sair</button></div></div></div>';
      root.querySelector("#ceCont").onclick = () => { if (victory && opts.onVictory) opts.onVictory(); else if (!victory && opts.onDefeat) opts.onDefeat(); };
      root.querySelector("#ceQuit").onclick = () => { if (opts.onQuit) opts.onQuit(); };
    }

    function tickDomains() {
      tokens.forEach(t => {
        if (t.domainActive) {
          t.domainActive.rounds--;
          if (t.domainActive.rounds <= 0) {
            logLine('🌀 Domínio de <b>' + t.name + '</b> se dissipa.', "buff");
            t.domainActive = null;
          }
        }
      });
    }

    function startTurn() {
      if (ended) return;
      let me = active();
      while (me && me.hp <= 0) {
        turnIndex++;
        if (turnIndex >= order.length) { turnIndex = 0; round++; tickDomains(); }
        me = active();
      }
      if (!me || me.hp <= 0) return endTurn();
      me.usedMove = false; me.usedAction = false; me.defending = false;
      domainHazardTurn(me);
      const haz = hazardAt[me.x + "," + me.y];
      if (haz === "fire") { const d = rollDmg("2d6", 0); me.hp -= d; logLine('🔥 ' + me.name + ' sofre ' + d + ' queimante.', "hit"); }
      if (me.side === "enemy" && me.traits && me.traits.some(t => /Absorção Vital/i.test(t))) me.hp = Math.min(me.maxHp, me.hp + 10);
      if (checkEnd()) return;
      phase = "idle"; selAbility = null;
      render();
      if (me.side === "enemy") setTimeout(enemyTurn, 650);
    }

    function endTurn() {
      if (ended) return;
      turnIndex++;
      if (turnIndex >= order.length) { turnIndex = 0; round++; tickDomains(); }
      startTurn();
    }

    function enemyTurn() {
      if (ended) return;
      const me = active();
      const foes = tokens.filter(t => (t.side === "pc" || t.side === "summon") && t.hp > 0);
      if (!foes.length) return endTurn();
      foes.sort((a, b) => cheb(me.x, me.y, a.x, a.y) - cheb(me.x, me.y, b.x, b.y));
      const tgt = foes[0];
      function usableNow() {
        return me.abilities.filter(a => cheb(me.x, me.y, tgt.x, tgt.y) <= meters2cells(a.range));
      }
      let opts2 = usableNow();
      if (!opts2.length) {
        const reach = reachable(me);
        let best = null, bestD = cheb(me.x, me.y, tgt.x, tgt.y);
        Object.keys(reach).forEach(k => {
          const [x, y] = k.split(",").map(Number);
          const d = cheb(x, y, tgt.x, tgt.y);
          if (d < bestD) { bestD = d; best = [x, y]; }
        });
        if (best) { me.x = best[0]; me.y = best[1]; }
        render();
        opts2 = usableNow();
      }
      if (opts2.length) {
        opts2.sort((a, b) => parseInt((b.dice || "0").match(/\d+/) || 0) - parseInt((a.dice || "0").match(/\d+/) || 0));
        const a = opts2[0];
        setTimeout(() => { if (!ended) resolveAction(me, a, tgt.x, tgt.y); setTimeout(() => { if (!ended) endTurn(); }, 500); }, 450);
      } else setTimeout(() => { if (!ended) endTurn(); }, 400);
    }

    logLine('🎴 Combate iniciado · <b>' + party.map(p => p.name).join(", ") + '</b>. Ataques: role <b>acerto</b> (d20) depois <b>dano</b>.', "buff");
    startTurn();
  };

  window.FEM.Combat = Combat;
})();
