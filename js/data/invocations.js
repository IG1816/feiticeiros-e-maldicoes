/* ============================================================
   invocations.js — Templates de shikigami/invocações para combate
   ============================================================ */
(function () {
  window.FEM = window.FEM || {};

  function tpl(id, name, opts) {
    return Object.assign({
      id, name, color: opts.color || "#6366f1", element: opts.element || "shadow",
      hp: 25, def: 17, speed: 9, atk: 5, init: 2,
      abilities: [{ name: "Golpe", mode: "attack", range: 1.5, dice: "2d8", bonus: 3, dmgType: "Perfurante", cost: 0 }]
    }, opts);
  }

  const byKey = {
    "cao-divino": tpl("cao-divino", "Cão Divino", {
      color: "#94a3b8", hp: 25, def: 19, speed: 10.5, atk: 5,
      abilities: [{ name: "Mordida", mode: "attack", range: 1.5, dice: "2d8", bonus: 3, dmgType: "Perfurante", cost: 0 }]
    }),
    "nue": tpl("nue", "Nue", {
      color: "#fbbf24", element: "lightning", hp: 25, def: 19, speed: 10.5, atk: 5,
      abilities: [{ name: "Rasante Elétrica", mode: "attack", range: 3, dice: "2d8", bonus: 3, dmgType: "Chocante", cost: 0 }]
    }),
    "sapo": tpl("sapo", "Sapo", {
      color: "#22c55e", hp: 25, def: 18, speed: 9, atk: 5,
      abilities: [
        { name: "Arremessar", mode: "save", range: 9, dice: "2d8", bonus: 3, save: "reflexos", half: true, dmgType: "Impacto", cost: 0 },
        { name: "Mordida", mode: "attack", range: 1.5, dice: "1d8", bonus: 3, dmgType: "Impacto", cost: 0 }
      ]
    }),
    "serpente": tpl("serpente", "Grande Serpente", {
      color: "#84cc16", hp: 25, def: 19, speed: 10.5, atk: 5,
      abilities: [{ name: "Mordida", mode: "attack", range: 3, dice: "2d8", bonus: 3, dmgType: "Perfurante", cost: 0 }]
    }),
    "garuda": tpl("garuda", "Garuda", {
      color: "#38bdf8", element: "wind", hp: 30, def: 15, speed: 6, atk: 4,
      abilities: [{ name: "Golpear", mode: "attack", range: 1.5, dice: "1d6", bonus: 2, dmgType: "Impacto", cost: 0 }]
    }),
    "rika": tpl("rika", "Rika", {
      color: "#f472b6", hp: 60, def: 18, speed: 12, atk: 9,
      abilities: [
        { name: "Mordida", mode: "attack", range: 1.5, dice: "4d8", bonus: 4, dmgType: "Perfurante", cost: 0 },
        { name: "Disparo de Energia", mode: "attack", range: 9, dice: "4d6", bonus: 4, dmgType: "Força", cost: 0 }
      ]
    }),
    "elefante": tpl("elefante", "Elefante Máximo", {
      color: "#a78bfa", hp: 95, def: 22, speed: 6, atk: 6,
      abilities: [
        { name: "Golpe com Tromba", mode: "attack", range: 3, dice: "2d8", bonus: 4, dmgType: "Impacto", cost: 0 },
        { name: "Torrente de Água", mode: "save", range: 9, dice: "4d10", bonus: 0, save: "fortitude", half: true, dmgType: "Impacto", cost: 0 }
      ]
    })
  };

  const nameMap = [
    [/cão divino|cao divino/i, "cao-divino"],
    [/nue/i, "nue"],
    [/sapo/i, "sapo"],
    [/serpente/i, "serpente"],
    [/garuda/i, "garuda"],
    [/rika/i, "rika"],
    [/elefante/i, "elefante"]
  ];

  window.FEM.invocationKeyFromName = function (name) {
    for (const [re, key] of nameMap) if (re.test(name)) return key;
    return null;
  };

  window.FEM.invocationByKey = function (key) {
    const t = byKey[key];
    return t ? JSON.parse(JSON.stringify(t)) : null;
  };

  window.FEM.parseInvocationAbility = function (a) {
    if (!a || a.kind !== "invocacao") return null;
    const key = window.FEM.invocationKeyFromName(a.name);
    if (!key) return null;
    const base = window.FEM.invocationByKey(key);
    if (!base) return null;
    const costM = (a.cast || "").match(/(\d+)\s*PE/);
    const cost = costM ? parseInt(costM[1], 10) : 2;
    const pvM = (a.text || "").match(/PV\s*(\d+)/i);
    if (pvM) base.hp = parseInt(pvM[1], 10);
    const caM = (a.text || "").match(/CA\s*(\d+)/i);
    if (caM) base.def = parseInt(caM[1], 10);
    const movM = (a.text || "").match(/Mov\s*([\d.,]+)\s*m/i);
    if (movM) base.speed = parseFloat(movM[1].replace(",", "."));
    return { template: base, cost, abilityName: a.name };
  };
})();
