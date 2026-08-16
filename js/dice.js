/* ============================================================
   dice.js — Motor de rolagem de dados
   Suporta fórmulas como "2d8+5", "70d8 + 12", "1d20", "4d6kh3"
   Exposto como window.FEM.Dice
   ============================================================ */
(function () {
  window.FEM = window.FEM || {};

  function rollDie(sides) { return 1 + Math.floor(Math.random() * sides); }

  // Rola NdM, retornando array de resultados
  function rollPool(n, sides) {
    const out = [];
    for (let i = 0; i < n; i++) out.push(rollDie(sides));
    return out;
  }

  // Parse e rola uma fórmula. options: {advantage, disadvantage, critForDamage}
  function roll(formula, options = {}) {
    const clean = String(formula).replace(/\s+/g, "").toLowerCase();
    if (!clean) return null;
    // separa em termos por + e - mantendo sinal
    const terms = clean.match(/[+-]?[^+-]+/g) || [];
    let total = 0;
    const parts = [];

    terms.forEach(term => {
      const sign = term.startsWith("-") ? -1 : 1;
      const body = term.replace(/^[+-]/, "");
      const dm = body.match(/^(\d*)d(\d+)(?:(kh|kl)(\d+))?$/);
      if (dm) {
        let n = parseInt(dm[1] || "1", 10);
        const sides = parseInt(dm[2], 10);
        if (options.critForDamage) n = n * 2; // dobra dados em crítico
        let results = rollPool(n, sides);
        let kept = results.slice();
        if (dm[3] === "kh") { kept = results.slice().sort((a, b) => b - a).slice(0, parseInt(dm[4], 10)); }
        if (dm[3] === "kl") { kept = results.slice().sort((a, b) => a - b).slice(0, parseInt(dm[4], 10)); }
        const sub = kept.reduce((a, b) => a + b, 0) * sign;
        total += sub;
        parts.push({ type: "dice", text: (sign < 0 ? "-" : "") + n + "d" + sides, results, kept, sub });
      } else if (/^\d+$/.test(body)) {
        const v = parseInt(body, 10) * sign;
        total += v;
        parts.push({ type: "mod", text: (sign < 0 ? "-" : "+") + body, sub: v });
      }
    });

    return { formula: clean, total, parts };
  }

  // Rolagem de d20 (ataque/teste) com vantagem/desvantagem
  function d20(mod = 0, options = {}) {
    let rolls = [rollDie(20)];
    if (options.advantage || options.disadvantage) rolls.push(rollDie(20));
    let chosen = rolls[0];
    if (options.advantage) chosen = Math.max(...rolls);
    if (options.disadvantage) chosen = Math.min(...rolls);
    const nat = chosen;
    const total = chosen + mod;
    return { rolls, chosen, nat, mod, total, crit: nat === 20, fumble: nat === 1 };
  }

  window.FEM.Dice = { roll, d20, rollDie, rollPool };
})();
