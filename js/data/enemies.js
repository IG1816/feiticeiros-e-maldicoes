/* ============================================================
   enemies.js — Maldições e chefes para o Modo História/Combate
   Fichas simplificadas para o motor de combate tático.
   Exposto como window.FEM.enemies
   Schema de ação:
   { name, mode:'attack'|'save', range(m), dice, bonus, dmgType,
     save:'fortitude'|'reflexos'|'vontade'|'astucia', half(bool),
     cost(PE), area(m), effect, applies(condId) }
   ============================================================ */
(function () {
  window.FEM = window.FEM || {};

  window.FEM.enemies = [
    {
      id: "maldicao-baixa", name: "Maldição de Carga Baixa", jp: "呪霊", grade: "4º Grau",
      element: "shadow", color: "#52525b", hp: 22, def: 13, speed: 9, init: 1, atk: 4, cd: 12,
      saves: { fortitude: 2, reflexos: 1, vontade: 0, astucia: -1 },
      abilities: [
        { name: "Garras Amaldiçoadas", mode: "attack", range: 1.5, dice: "2d6", bonus: 2, dmgType: "Cortante" }
      ]
    },
    {
      id: "maldicao-media", name: "Maldição de 2º Grau", jp: "二級呪霊", grade: "2º Grau",
      element: "blood", color: "#7f1d1d", hp: 55, def: 15, speed: 9, init: 2, atk: 6, cd: 14,
      saves: { fortitude: 4, reflexos: 3, vontade: 2, astucia: 1 },
      abilities: [
        { name: "Investida Brutal", mode: "attack", range: 1.5, dice: "3d8", bonus: 4, dmgType: "Impacto" },
        { name: "Rajada Amaldiçoada", mode: "save", range: 9, dice: "4d8", save: "reflexos", half: true, dmgType: "Força", cost: 2 }
      ]
    },
    {
      id: "utero-amaldicoado", name: "Útero Amaldiçoado", jp: "呪胎", grade: "Grau Especial (jovem)",
      element: "soul", color: "#65a30d", hp: 95, def: 16, speed: 7.5, init: 1, atk: 8, cd: 15,
      saves: { fortitude: 7, reflexos: 2, vontade: 4, astucia: 3 },
      traits: ["Robusto: PV elevado"],
      abilities: [
        { name: "Mordida Disforme", mode: "attack", range: 1.5, dice: "4d10", bonus: 6, dmgType: "Perfurante" },
        { name: "Onda de Membros", mode: "save", range: 6, area: 4.5, dice: "5d8", save: "reflexos", half: true, dmgType: "Impacto", cost: 3 }
      ]
    },
    {
      id: "portador-dedo", name: "Portador de Dedo", jp: "指の呪霊", grade: "Grau Especial",
      element: "slash", color: "#b91c1c", hp: 130, def: 18, speed: 9, init: 3, atk: 10, cd: 16,
      saves: { fortitude: 8, reflexos: 5, vontade: 4, astucia: 3 },
      abilities: [
        { name: "Garra Colossal", mode: "attack", range: 3, dice: "6d8", bonus: 8, dmgType: "Cortante" },
        { name: "Pisão Devastador", mode: "save", range: 4.5, area: 3, dice: "6d10", save: "reflexos", half: true, dmgType: "Impacto", cost: 4 }
      ]
    },
    // ---- CHEFES ----
    {
      id: "boss-jogo", name: "Jogo", jp: "漏瑚", grade: "Grau Especial", boss: true,
      element: "fire", color: "#ef4444", hp: 200, def: 18, speed: 9, init: 3, atk: 11, cd: 18,
      saves: { fortitude: 10, reflexos: 6, vontade: 8, astucia: 5 },
      traits: ["Resistente a dano queimante", "Revestimento Abrasador: atacantes corpo-a-corpo recebem 1d6 queimante"],
      abilities: [
        { name: "Disparo Ardente", mode: "attack", range: 9, dice: "4d10", bonus: 8, dmgType: "Queimante" },
        { name: "Orbe de Fogo", mode: "save", range: 12, dice: "6d8", save: "reflexos", half: true, dmgType: "Queimante", cost: 3 },
        { name: "Explosão Flamejante", mode: "save", range: 0, area: 3, dice: "8d6", save: "fortitude", half: true, dmgType: "Queimante", cost: 5 },
        { name: "Erupção Vulcânica", mode: "save", range: 9, area: 3, dice: "10d8", save: "reflexos", half: true, dmgType: "Queimante", cost: 8 }
      ]
    },
    {
      id: "boss-hanami", name: "Hanami", jp: "花御", grade: "Grau Especial", boss: true,
      element: "plant", color: "#65a30d", hp: 190, def: 19, speed: 9, init: 2, atk: 10, cd: 18,
      saves: { fortitude: 11, reflexos: 5, vontade: 7, astucia: 5 },
      traits: ["Absorção Vital: recupera 10 PV ao iniciar o turno se houver vegetação"],
      abilities: [
        { name: "Disparo de Ramo", mode: "attack", range: 12, dice: "5d8", bonus: 8, dmgType: "Perfurante" },
        { name: "Prisão de Raízes", mode: "save", range: 12, dice: "6d12", save: "fortitude", half: true, dmgType: "Perfurante", cost: 4, applies: "agarrado" },
        { name: "Semente Maligna", mode: "save", range: 9, dice: "8d8", save: "reflexos", half: true, dmgType: "Força", cost: 6 }
      ]
    },
    {
      id: "boss-mahito", name: "Mahito", jp: "真人", grade: "Grau Especial", boss: true,
      element: "soul", color: "#a3e635", hp: 180, def: 19, speed: 9, init: 4, atk: 10, cd: 19,
      saves: { fortitude: 9, reflexos: 8, vontade: 6, astucia: 6 },
      traits: ["Restaurar Corpo: cura 6d6 (1×/cena)", "Transfiguração: toques afetam a alma"],
      abilities: [
        { name: "Toque Transfigurador", mode: "save", range: 1.5, dice: "3d10", save: "vontade", half: false, dmgType: "Na Alma", cost: 2, effect: "Distorce a alma do alvo" },
        { name: "Devastar", mode: "save", range: 0, area: 3, dice: "8d6", save: "reflexos", half: true, dmgType: "Impacto", cost: 4 },
        { name: "Lâminas Corporais", mode: "attack", range: 3, dice: "6d8", bonus: 8, dmgType: "Cortante" }
      ]
    },
    {
      id: "boss-choso", name: "Choso", jp: "脹相", grade: "Grau Especial", boss: true,
      element: "blood", color: "#7f1d1d", hp: 160, def: 18, speed: 9, init: 3, atk: 9, cd: 17,
      saves: { fortitude: 9, reflexos: 6, vontade: 6, astucia: 4 },
      traits: ["Sangue Venenoso: atacantes corpo-a-corpo recebem 1d6 venenoso"],
      abilities: [
        { name: "Disparar Sangue", mode: "attack", range: 9, dice: "4d8", bonus: 7, dmgType: "Perfurante" },
        { name: "Convergência", mode: "save", range: 18, dice: "10d8", save: "reflexos", half: true, dmgType: "Perfurante", cost: 5 },
        { name: "Supernova", mode: "save", range: 9, area: 3, dice: "12d6", save: "reflexos", half: true, dmgType: "Perfurante", cost: 8 }
      ]
    },
    {
      id: "boss-sukuna", name: "Ryomen Sukuna", jp: "両面宿儺", grade: "Rei das Maldições", boss: true,
      element: "slash", color: "#dc2626", hp: 360, def: 23, speed: 9, init: 6, atk: 16, cd: 21,
      saves: { fortitude: 14, reflexos: 12, vontade: 12, astucia: 10 },
      traits: ["Cortes Verdadeiros: ignora redução de dano", "Regeneração: cura 8d8 (1×/cena)"],
      abilities: [
        { name: "Clivar", mode: "save", range: 1.5, dice: "15d8", save: "fortitude", half: true, dmgType: "Cortante", cost: 5 },
        { name: "Desmantelar", mode: "attack", range: 24, dice: "20d8", bonus: 14, dmgType: "Cortante", cost: 5 },
        { name: "Flecha (Fūga)", mode: "save", range: 18, area: 4.5, dice: "16d10", save: "reflexos", half: true, dmgType: "Cortante", cost: 12 }
      ]
    },
    {
      id: "boss-special", name: "Espírito Decorado", jp: "特級呪霊", grade: "Grau Especial", boss: true,
      element: "shadow", color: "#6366f1", hp: 150, def: 17, speed: 9, init: 2, atk: 9, cd: 16,
      saves: { fortitude: 7, reflexos: 6, vontade: 5, astucia: 5 },
      abilities: [
        { name: "Golpe Sombrio", mode: "attack", range: 1.5, dice: "5d8", bonus: 7, dmgType: "Impacto" },
        { name: "Maldição Concentrada", mode: "save", range: 12, dice: "8d8", save: "vontade", half: true, dmgType: "Psíquico", cost: 4 }
      ]
    }
  ];

  window.FEM.enemyById = (id) => window.FEM.enemies.find(e => e.id === id) || null;
})();
