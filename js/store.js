/* ============================================================
   store.js — Persistência em localStorage
   Exposto como window.FEM.Store
   ============================================================ */
(function () {
  window.FEM = window.FEM || {};
  const KEY = "fem.characters.v1";

  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || []; }
    catch (e) { return []; }
  }
  function saveAll(list) {
    localStorage.setItem(KEY, JSON.stringify(list));
  }
  function upsert(ch) {
    const list = load();
    const i = list.findIndex(c => c.id === ch.id);
    ch.updatedAt = Date.now();
    if (i >= 0) list[i] = ch; else { ch.createdAt = Date.now(); list.push(ch); }
    saveAll(list);
    return ch;
  }
  function get(id) { return load().find(c => c.id === id) || null; }
  function remove(id) { saveAll(load().filter(c => c.id !== id)); }
  function newId() { return "pc_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }

  window.FEM.Store = { load, saveAll, upsert, get, remove, newId };
})();
