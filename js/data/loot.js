/* ============================================================
   loot.js — Ferramentas amaldiçoadas e tabela de loot por capítulo
   ============================================================ */
(function () {
  window.FEM = window.FEM || {};

  window.FEM.cursedTools = [
    { id: "slasher", name: "Slasher", grade: "Grau 3", bonus: "+1 ataque corpo-a-corpo", desc: "Lâmina amaldiçoada que corta com energia residual." },
    { id: "playful-cloud", name: "Nuvem Brincalhona", grade: "Grau 2", bonus: "+1 Defesa", desc: "Cajado leve que amplifica reflexos." },
    { id: "inverted-spear", name: "Lança Invertida", grade: "Grau 1", bonus: "+2 CD em técnicas", desc: "Anula técnicas inimigas ao contato (narrativo)." },
    { id: "black-rope", name: "Corda Negra", grade: "Grau 2", bonus: "+1 alcance (1,5m)", desc: "Corda de energia para amarrar e puxar." },
    { id: "dragon-bone", name: "Osso de Dragão", grade: "Grau Especial", bonus: "+2 dano em habilidades", desc: "Relíquia rara — dano amaldiçoado amplificado." },
    { id: "split-soul-katana", name: "Katana da Alma Dividida", grade: "Grau 1", bonus: "Crítico 19-20", desc: "Corte que atinge a alma diretamente." },
    { id: "comedy-trumpet", name: "Trombeta da Comédia", grade: "Único", bonus: "+1 PE por rodada", desc: "Artefato bizarro que distrai inimigos." }
  ];

  window.FEM.lootTableByChapter = {
    c1: ["slasher", "playful-cloud"],
    c2: ["black-rope", "playful-cloud"],
    c3: ["slasher", "black-rope"],
    c4: ["inverted-spear", "dragon-bone"],
    c5: ["split-soul-katana", "black-rope"],
    c6: ["inverted-spear", "comedy-trumpet"],
    c7: ["dragon-bone", "split-soul-katana"]
  };

  window.FEM.toolById = (id) => window.FEM.cursedTools.find(t => t.id === id) || null;

  window.FEM.rollChapterLoot = function (chapterId) {
    const pool = window.FEM.lootTableByChapter[chapterId] || ["slasher"];
    const id = pool[Math.floor(Math.random() * pool.length)];
    return window.FEM.toolById(id);
  };
})();
