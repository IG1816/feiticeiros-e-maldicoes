/* ============================================================
   diceTray.js — Bandeja global de rolagem de dados
   ============================================================ */
(function () {
  window.FEM = window.FEM || {};
  const KEY = "fem.dice.log.v1";

  function loadLog() {
    try { return JSON.parse(sessionStorage.getItem(KEY)) || []; }
    catch (e) { return []; }
  }
  function saveLog(arr) { sessionStorage.setItem(KEY, JSON.stringify(arr.slice(0, 40))); }

  const Tray = {
    open() {
      let el = document.getElementById("diceTray");
      if (!el) {
        el = document.createElement("div");
        el.id = "diceTray";
        el.className = "dice-tray";
        document.body.appendChild(el);
      }
      el.classList.add("open");
      this.paint(el);
    },
    close() {
      const el = document.getElementById("diceTray");
      if (el) el.classList.remove("open");
    },
    roll(formula, label) {
      const D = window.FEM.Dice;
      if (!D) return;
      let html = "";
      if (formula === "d20" || formula === "d20adv" || formula === "d20dis") {
        const res = D.d20(0, { advantage: formula === "d20adv", disadvantage: formula === "d20dis" });
        html = '<span class="de-formula">' + (label || formula) + ' [' + res.rolls.join(",") + ']</span> → <span class="de-total">' + res.total + '</span>' +
          (res.crit ? ' <span class="de-crit">CRÍTICO</span>' : res.fumble ? ' <span class="de-fumble">FALHA</span>' : '');
        if (window.FEM.Multiplayer && window.FEM.Multiplayer.isConnected()) {
          window.FEM.Multiplayer.broadcastRoll({ formula, result: res.total, nat: res.nat });
        }
      } else {
        const res = D.roll(formula);
        if (!res) return;
        const detail = res.parts.map(p => p.type === "dice" ? p.text + " [" + (p.kept || p.results).join(",") + "]" : p.text).join(" ");
        html = '<span class="de-formula">' + (label || formula) + " " + detail + '</span> → <span class="de-total">' + res.total + '</span>';
        if (window.FEM.Multiplayer && window.FEM.Multiplayer.isConnected()) {
          window.FEM.Multiplayer.broadcastRoll({ formula, result: res.total });
        }
      }
      const log = loadLog();
      log.unshift('<div class="dice-entry">' + html + '</div>');
      saveLog(log);
      const el = document.getElementById("diceTray");
      if (el && el.classList.contains("open")) this.paint(el);
      window.FEM.UI && window.FEM.UI.toast("🎲 " + (html.match(/de-total">(\d+)/) || [,"?"])[1]);
    },
    paint(el) {
      const log = loadLog();
      el.innerHTML =
        '<div class="dice-tray-head">' +
          '<b>🎲 Dados</b>' +
          '<button class="btn ghost sm" id="dtClose">✕</button>' +
        '</div>' +
        '<div class="dice-tray-body">' +
          '<input type="text" id="dtInput" placeholder="Ex: 2d8+5, 4d6kh3, d20" />' +
          '<button class="btn primary sm" id="dtRoll">Rolar</button>' +
          '<div class="quick-dice" id="dtQuick">' +
            ["d20", "d20adv", "d20dis", "1d4", "1d6", "1d8", "1d10", "1d12", "2d6", "3d6", "4d6kh3", "8d6"].map(f =>
              '<button class="chip" data-f="' + f + '">' + f + '</button>'
            ).join("") +
          '</div>' +
          '<div class="dice-tray-log" id="dtLog">' + log.join("") + '</div>' +
        '</div>';
      el.querySelector("#dtClose").onclick = () => this.close();
      el.querySelector("#dtRoll").onclick = () => {
        const v = el.querySelector("#dtInput").value.trim();
        if (v) this.roll(v);
      };
      el.querySelector("#dtInput").onkeydown = (e) => { if (e.key === "Enter") el.querySelector("#dtRoll").click(); };
      el.querySelectorAll("#dtQuick .chip").forEach(b => b.onclick = () => this.roll(b.dataset.f));
    }
  };

  window.FEM.DiceTray = Tray;

  function injectFab() {
    if (document.getElementById("diceFab")) return;
    const fab = document.createElement("button");
    fab.id = "diceFab";
    fab.className = "dice-fab";
    fab.title = "Rolar dados";
    fab.textContent = "🎲";
    fab.onclick = () => Tray.open();
    document.body.appendChild(fab);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", injectFab);
  else injectFab();
})();
