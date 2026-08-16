/* ============================================================
   progression.js — XP, level-up e recompensas de campanha
   ============================================================ */
(function () {
  window.FEM = window.FEM || {};
  const PKEY = "fem.campaign.v1";

  const XP_PER_LEVEL = [0, 0, 300, 900, 2700, 6500, 14000, 23000, 34000, 48000, 64000, 85000, 100000, 120000, 140000, 165000, 195000, 225000, 265000, 305000, 355000];

  window.FEM.chapterXP = {
    c1: 200, c2: 450, c3: 600, c4: 1200, c5: 1400, c6: 1800, c7: 3000
  };

  function load() {
    try { return JSON.parse(localStorage.getItem(PKEY)) || { chars: {} }; }
    catch (e) { return { chars: {} }; }
  }
  function save(data) { localStorage.setItem(PKEY, JSON.stringify(data)); }

  function charKey(pc) { return pc.id || pc.name || "anon"; }

  function xpToLevel(xp) {
    let lvl = 1;
    for (let i = 2; i < XP_PER_LEVEL.length; i++) {
      if (xp >= XP_PER_LEVEL[i]) lvl = i; else break;
    }
    return Math.min(20, lvl);
  }

  function xpForNextLevel(level) {
    if (level >= 20) return null;
    return XP_PER_LEVEL[level + 1] || XP_PER_LEVEL[level] + 5000;
  }

  window.FEM.Progression = {
    load, save, xpToLevel, xpForNextLevel, charKey,

    getRecord(pc) {
      const data = load();
      const k = charKey(pc);
      if (!data.chars[k]) data.chars[k] = { xp: 0, loot: [], level: pc.level || 1 };
      return data.chars[k];
    },

    addXP(pc, amount) {
      const data = load();
      const k = charKey(pc);
      const rec = data.chars[k] || { xp: 0, loot: [], level: pc.level || 1 };
      const oldLvl = xpToLevel(rec.xp);
      rec.xp += amount;
      const newLvl = xpToLevel(rec.xp);
      rec.level = newLvl;
      data.chars[k] = rec;
      save(data);
      return { oldLvl, newLvl, xp: rec.xp, leveledUp: newLvl > oldLvl };
    },

    addLoot(pc, toolId) {
      const data = load();
      const k = charKey(pc);
      const rec = data.chars[k] || { xp: 0, loot: [], level: pc.level || 1 };
      if (rec.loot.indexOf(toolId) < 0) rec.loot.push(toolId);
      data.chars[k] = rec;
      save(data);
      if (pc.id) {
        const stored = window.FEM.Store.get(pc.id);
        if (stored) {
          stored.loot = stored.loot || [];
          if (stored.loot.indexOf(toolId) < 0) stored.loot.push(toolId);
          stored.level = Math.max(stored.level || 1, rec.level);
          window.FEM.Store.upsert(stored);
        }
      }
      return rec;
    },

    applyLevelToSheet(pc) {
      const rec = this.getRecord(pc);
      const lvl = xpToLevel(rec.xp);
      if (pc.id) {
        const stored = window.FEM.Store.get(pc.id);
        if (stored) {
          stored.level = lvl;
          window.FEM.Store.upsert(stored);
          return stored;
        }
      }
      pc.level = lvl;
      return pc;
    }
  };
})();
