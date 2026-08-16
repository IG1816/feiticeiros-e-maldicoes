/* ============================================================
   story.js — Modo História: party 2–4, XP, loot
   ============================================================ */
(function () {
  window.FEM = window.FEM || {};
  window.FEM.views = window.FEM.views || {};

  window.FEM.views.story = function () {
    const wrap = document.createElement("div");
    const SP = window.FEM.StoryProgress;
    const Prog = window.FEM.Progression;

    function renderList() {
      let html =
        '<h1 class="section-title">Modo História</h1>' +
        '<p class="section-sub">Reviva os arcos de Jujutsu Kaisen. Monte um grupo de <b>2 a 4 feiticeiros</b>, invoque shikigamis no combate e ganhe XP e ferramentas amaldiçoadas.</p>' +
        '<div class="chapter-list">';
      window.FEM.story.forEach((c, i) => {
        const unlocked = SP.isUnlocked(c.id);
        const cleared = SP.isCleared(c.id);
        const mp = window.FEM.maps[c.map];
        const xp = window.FEM.chapterXP[c.id] || 500;
        html += '<div class="chapter-card' + (unlocked ? "" : " locked") + (cleared ? " cleared" : "") + '" data-id="' + c.id + '" style="--accent:' + (mp ? mp.accent : "#8b5cf6") + '">' +
          '<div class="chap-jp">' + c.jp + '</div>' +
          '<div class="chap-no">Capítulo ' + (i + 1) + (cleared ? ' · ✓' : unlocked ? '' : ' · 🔒') + '</div>' +
          '<div class="chap-title">' + c.title + '</div>' +
          '<div class="chap-arc muted">' + c.arc + ' · +' + xp + ' XP</div></div>';
      });
      html += '</div>';
      wrap.innerHTML = html;
      wrap.querySelectorAll(".chapter-card:not(.locked)").forEach(el => el.onclick = () => renderChapter(el.dataset.id));
    }

    function getFighters() {
      const saved = window.FEM.Store.load().map(pc => ({ type: "Sua ficha", pc }));
      const pre = window.FEM.pregens.map(pc => ({ type: "Pré-pronto", pc }));
      return saved.concat(pre);
    }

    function renderChapter(id) {
      const c = window.FEM.chapterById(id);
      const mp = window.FEM.maps[c.map];
      const fighters = getFighters();
      const selected = [];

      if (fighters.length < 2) {
        wrap.innerHTML =
          '<div class="breadcrumb"><b id="bcStory2">Modo História</b> › ' + c.title + '</div>' +
          '<div class="panel" style="padding:24px;text-align:center;max-width:480px;margin:40px auto">' +
          '<p>O Modo História em grupo exige <b>pelo menos 2 feiticeiros</b>. Crie outra ficha ou use os pré-prontos.</p>' +
          '<div style="margin-top:16px;display:flex;gap:10px;justify-content:center">' +
          '<button class="btn primary" data-route="creator">Criar personagem</button>' +
          '<button class="btn ghost" id="storyBack2">← Voltar</button></div></div>';
        wrap.querySelector("#bcStory2").onclick = renderList;
        wrap.querySelector("#storyBack2").onclick = renderList;
        wrap.querySelector('[data-route="creator"]').onclick = () => window.FEM.go("creator");
        return;
      }

      function paint() {
        wrap.innerHTML =
          '<div class="breadcrumb"><b id="bcStory">Modo História</b> › ' + c.title + '</div>' +
          '<div class="detail-head" style="border-color:' + mp.accent + '55">' +
            '<div class="dh-jp" style="color:' + mp.accent + '">' + c.jp + '</div>' +
            '<div class="dh-3d gal-viewer-wrap" id="storyViewer" style="width:min(360px,100%);height:340px"></div>' +
            '<div class="dh-info">' +
              '<div class="tag gold">' + c.arc + '</div>' +
              '<h1>' + c.title + '</h1><p>' + c.intro + '</p>' +
              '<div class="tag">📍 ' + mp.name + '</div>' +
              '<div class="tag">+' + (window.FEM.chapterXP[c.id] || 500) + ' XP</div>' +
              '<div class="tag red">' + c.encounters.length + ' encontro(s)</div>' +
            '</div></div>' +
          '<div class="panel" style="padding:18px 20px">' +
            '<b style="font-family:var(--font-display)">Monte seu grupo (2–4)</b>' +
            '<p class="muted" style="font-size:13px;margin:6px 0 12px">Selecione entre 2 e 4 feiticeiros. Cada um age na sua iniciativa; invocações aparecem no grid.</p>' +
            '<div class="fighter-grid" id="fighterGrid"></div>' +
            '<div class="wiz-actions" style="margin-top:18px">' +
              '<button class="btn ghost" id="storyBack">← Voltar</button>' +
              '<button class="btn primary" id="startBattle"' + (selected.length < 2 ? " disabled" : "") + '>⚔️ Iniciar (' + selected.length + '/4)</button>' +
            '</div></div>';
        const grid = wrap.querySelector("#fighterGrid");
        fighters.forEach((f, i) => {
          const tech = f.pc.techniqueId ? window.FEM.techById(f.pc.techniqueId) : null;
          const rec = Prog.getRecord(f.pc);
          const el = document.createElement("div");
          const on = selected.indexOf(i) >= 0;
          el.className = "fighter-opt option" + (on ? " selected" : "");
          el.innerHTML = '<h4>' + (f.pc.name || "Sem nome") + '</h4><p>' + f.type + ' · Nv ' + (f.pc.level || 1) +
            (tech ? ' · ' + tech.name : "") + ' · ' + rec.xp + ' XP camp.</p>';
          el.onclick = () => {
            const pos = selected.indexOf(i);
            if (pos >= 0) selected.splice(pos, 1);
            else if (selected.length < 4) selected.push(i);
            paint();
          };
          grid.appendChild(el);
        });
        wrap.querySelector("#bcStory").onclick = renderList;
        wrap.querySelector("#storyBack").onclick = renderList;
        wrap.querySelector("#startBattle").onclick = () => {
          if (selected.length < 2) return;
          const party = selected.map(ix => JSON.parse(JSON.stringify(fighters[ix].pc)));
          startChapter(c, party);
        };
        setTimeout(() => {
          const lead = fighters[selected[0] || 0];
          const tech = lead && lead.pc.techniqueId ? window.FEM.techById(lead.pc.techniqueId) : null;
          if (window._storyViz) window._storyViz.dispose();
          const pc = f && f.pc;
          window._storyViz = window.FEM.Viz.create(wrap.querySelector("#storyViewer"), {
            color: tech ? tech.color : mp.accent,
            element: tech ? tech.element : "default",
            techniqueId: pc && pc.techniqueId,
            modelUrl: pc && pc.id ? window.FEM.Models.get(pc.id) : null
          });
          window.FEM.UI.registerCleanup(() => { if (window._storyViz) window._storyViz.dispose(); });
        }, 20);
      }
      paint();
    }

    function startChapter(c, party) {
      let idx = 0;
      function runEncounter() {
        const enc = c.encounters[idx];
        const container = document.createElement("div");
        wrap.innerHTML = "";
        const inter = document.createElement("div");
        inter.className = "interlude";
        inter.innerHTML = '<div class="panel" style="padding:26px;max-width:560px;margin:40px auto;text-align:center">' +
          '<div class="tag gold">' + c.title + ' · Encontro ' + (idx + 1) + '/' + c.encounters.length + '</div>' +
          '<p style="font-size:17px;margin:16px 0">' + enc.intro + '</p>' +
          '<p class="muted">Grupo: ' + party.map(p => p.name).join(", ") + '</p>' +
          '<button class="btn primary" id="goFight">Lutar ▶</button></div>';
        wrap.appendChild(inter);
        inter.querySelector("#goFight").onclick = () => {
          wrap.innerHTML = "";
          wrap.appendChild(container);
          window.FEM.Combat.start(container, {
            party: party,
            pc: party[0],
            enemies: enc.enemies,
            mapKey: c.map,
            title: c.title + " — Encontro " + (idx + 1),
            onVictory: () => {
              idx++;
              if (idx >= c.encounters.length) finishChapter(c, party);
              else runEncounter();
            },
            onDefeat: () => { idx = 0; runEncounter(); },
            onQuit: () => renderChapter(c.id)
          });
        };
      }
      runEncounter();
    }

    function finishChapter(c, party) {
      SP.clear(c.id);
      const xpEach = window.FEM.chapterXP[c.id] || 500;
      const loot = window.FEM.rollChapterLoot(c.id);
      const results = party.map(pc => {
        const prog = Prog.addXP(pc, xpEach);
        Prog.addLoot(pc, loot.id);
        Prog.applyLevelToSheet(pc);
        return { pc, prog, loot };
      });

      let rows = results.map(r => {
        const next = Prog.xpForNextLevel(r.prog.newLvl);
        return '<div class="reward-row">' +
          '<b>' + (r.pc.name || "Feiticeiro") + '</b>: +' + xpEach + ' XP' +
          (r.prog.leveledUp ? ' · <span class="tag gold">Subiu para Nv ' + r.prog.newLvl + '!</span>' : ' (Nv ' + r.prog.newLvl + ')') +
          (next ? ' · ' + r.prog.xp + '/' + next + ' XP' : '') +
          '</div>';
      }).join("");

      wrap.innerHTML = '<div class="combat-end"><div class="ce-card panel" style="max-width:520px">' +
        '<div class="ce-emoji">🎴</div>' +
        '<h1 style="font-family:var(--font-display)">' + c.title + ' concluído!</h1>' +
        '<p class="muted">' + (c.reward || "") + '</p>' +
        '<div class="reward-panel" style="margin:16px 0;text-align:left">' + rows +
        '<div class="loot-card" style="margin-top:14px;padding:12px;border:1px solid var(--border);border-radius:10px">' +
          '<div class="tag gold">Loot do capítulo</div>' +
          '<b>' + loot.name + '</b> <span class="muted">(' + loot.grade + ')</span>' +
          '<p style="font-size:13px;margin:6px 0 0">' + loot.desc + ' — <i>' + loot.bonus + '</i></p>' +
          '<p class="muted" style="font-size:12px">Adicionado ao inventário de cada membro do grupo.</p>' +
        '</div></div>' +
        '<div style="display:flex;gap:10px;justify-content:center;margin-top:16px;flex-wrap:wrap">' +
        (c.next ? '<button class="btn primary" id="ceNext">Próximo capítulo →</button>' : '<span class="tag gold">Campanha concluída! 🏆</span>') +
        '<button class="btn ghost" id="ceMenu">Mapa de capítulos</button></div></div></div>';
      const nx = wrap.querySelector("#ceNext");
      if (nx) nx.onclick = () => renderChapter(c.next);
      wrap.querySelector("#ceMenu").onclick = renderList;
      window.FEM.UI.toast("Capítulo concluído! +" + xpEach + " XP · " + loot.name);
    }

    renderList();
    return wrap;
  };
})();
