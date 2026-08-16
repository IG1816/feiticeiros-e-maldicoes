/* ============================================================
   data/story.js — Campanha do Modo História (arcos de JJK)
   Mapas temáticos estilizados (inspirados em battle maps / Pinterest JJK)
   Sem reproduzir arte protegida — padrões CSS e props decorativos.
   ============================================================ */
(function () {
  window.FEM = window.FEM || {};

  const maps = {
    colegio: {
      name: "Pátio do Colégio de Jujutsu",
      theme: "colegio",
      cols: 12, rows: 9,
      bg: "linear-gradient(165deg,#12182a 0%,#0a0e18 45%,#070a12 100%)",
      a: "#1a2238", b: "#141a2b",
      accent: "#6366f1",
      hazards: [],
      decor: { "5,0": "torii", "2,7": "lantern", "9,7": "lantern", "6,4": "dojo" }
    },
    detencao: {
      name: "Centro de Detenção Eishu",
      theme: "detencao",
      cols: 13, rows: 9,
      bg: "linear-gradient(180deg,#12101a,#060508)",
      a: "#1c1a24", b: "#141218",
      accent: "#a3e635",
      hazards: [{ x: 6, y: 4, type: "dark" }, { x: 7, y: 4, type: "dark" }],
      decor: { "0,4": "cell", "12,4": "cell", "6,0": "bars", "6,8": "bars" }
    },
    floresta: {
      name: "Floresta do Intercâmbio",
      theme: "floresta",
      cols: 13, rows: 10,
      bg: "linear-gradient(165deg,#0d1a12,#050a08)",
      a: "#122018", b: "#0e1a14",
      accent: "#65a30d",
      hazards: [
        { x: 3, y: 2, type: "plant" }, { x: 9, y: 7, type: "plant" },
        { x: 1, y: 5, type: "plant" }, { x: 11, y: 3, type: "plant" }
      ],
      decor: { "6,0": "shrine", "2,2": "tree", "10,7": "tree", "6,9": "camp" }
    },
    cratera: {
      name: "Cratera de Batalha",
      theme: "cratera",
      cols: 14, rows: 10,
      bg: "radial-gradient(ellipse at 50% 60%,#3a1810,#120806 70%)",
      a: "#2a1814", b: "#1e100c",
      accent: "#ef4444",
      hazards: [
        { x: 6, y: 5, type: "fire" }, { x: 7, y: 5, type: "fire" },
        { x: 6, y: 6, type: "fire" }, { x: 7, y: 4, type: "fire" }
      ],
      decor: { "6,5": "magma", "3,3": "rock", "10,6": "rock" }
    },
    trem: {
      name: "Linha Férrea Amaldiçoada",
      theme: "trem",
      cols: 15, rows: 8,
      bg: "linear-gradient(90deg,#0e0c14,#18141f 50%,#0e0c14)",
      a: "#1a1624", b: "#14101c",
      accent: "#7f1d1d",
      hazards: [],
      decor: { "0,3": "rail", "14,3": "rail", "7,3": "car", "7,4": "car" }
    },
    shibuya: {
      name: "Estação de Shibuya",
      theme: "shibuya",
      cols: 14, rows: 10,
      bg: "linear-gradient(180deg,#140a1e,#080612)",
      a: "#1c1428", b: "#151020",
      accent: "#a3e635",
      hazards: [{ x: 5, y: 5, type: "dark" }, { x: 8, y: 4, type: "dark" }, { x: 6, y: 7, type: "dark" }],
      decor: { "6,0": "sign", "3,5": "crosswalk", "10,5": "crosswalk", "6,9": "platform" }
    },
    ruinas: {
      name: "Ruínas do Rei",
      theme: "ruinas",
      cols: 15, rows: 11,
      bg: "radial-gradient(ellipse at 50% 40%,#2a1010,#0a0303 75%)",
      a: "#2a1212", b: "#1a0a0a",
      accent: "#dc2626",
      hazards: [{ x: 7, y: 5, type: "fire" }, { x: 8, y: 6, type: "fire" }],
      decor: { "7,5": "throne", "3,3": "rubble", "11,7": "rubble", "7,0": "pillar", "7,10": "pillar" }
    }
  };

  window.FEM.maps = maps;

  window.FEM.story = [
    {
      id: "c1", title: "O Despertar", arc: "Prólogo", jp: "覚醒",
      intro: "Sua energia amaldiçoada finalmente desperta. No pátio do colégio, uma maldição de baixa carga surge das sombras — hora de provar do que você é capaz. Aprenda a se mover, atacar e gastar energia.",
      map: "colegio",
      encounters: [{ enemies: ["maldicao-baixa"], intro: "Uma maldição fraca se aproxima rosnando." }],
      reward: "Confiança recém-adquirida.", next: "c2"
    },
    {
      id: "c2", title: "O Útero Amaldiçoado", arc: "Centro de Detenção", jp: "呪胎",
      intro: "Relatos de desaparecimentos levam você a um centro de detenção abandonado. No subsolo, a energia é densa e podre: um Útero Amaldiçoado de grau especial tomou forma entre as celas.",
      map: "detencao",
      encounters: [
        { enemies: ["maldicao-baixa", "maldicao-baixa"], intro: "Maldições menores guardam o corredor." },
        { enemies: ["utero-amaldicoado"], intro: "O Útero Amaldiçoado se descola da parede." }
      ],
      reward: "Reconhecimento dos superiores.", next: "c3"
    },
    {
      id: "c3", title: "Evento de Intercâmbio", arc: "Intercâmbio Tóquio × Kyoto", jp: "交流会",
      intro: "Durante o evento entre os colégios, maldições invadem a floresta. Em meio à competição, é preciso proteger os colegas e exorcizar as ameaças.",
      map: "floresta",
      encounters: [{ enemies: ["maldicao-media", "maldicao-media"], intro: "Duas maldições de 2º grau emboscam você." }],
      reward: "Experiência de equipe.", next: "c4"
    },
    {
      id: "c4", title: "Calamidade Flamejante", arc: "Espíritos do Desastre", jp: "災火",
      intro: "Os espíritos do desastre fazem sua jogada. O calor é insuportável: Jogo, a maldição das chamas, considera você um inseto a ser incinerado. Prove que humanos não são tão frágeis assim.",
      map: "cratera",
      encounters: [{ enemies: ["boss-jogo"], intro: "Jogo ergue o solo vulcânico. As chamas dançam." }],
      reward: "Vitória contra um grau especial.", next: "c5"
    },
    {
      id: "c5", title: "Pintura da Morte", arc: "Irmãos de Sangue", jp: "血",
      intro: "Nos trilhos de uma linha férrea esquecida, Choso busca vingança. Seu sangue é arma e veneno — cada gota condensada pode te perfurar à distância.",
      map: "trem",
      encounters: [{ enemies: ["boss-choso"], intro: "Choso comprime o próprio sangue numa lança carmesim." }],
      reward: "Compreensão do inimigo.", next: "c6"
    },
    {
      id: "c6", title: "Incidente de Shibuya", arc: "Shibuya", jp: "渋谷事変",
      intro: "Na noite do Halloween, Shibuya vira um campo de batalha. A multidão some no breu e Mahito espreita — ele quer brincar com a sua alma. Não deixe que ele toque você.",
      map: "shibuya",
      encounters: [
        { enemies: ["boss-special"], intro: "Um espírito decorado bloqueia a passagem da estação." },
        { enemies: ["boss-mahito"], intro: "Mahito sorri. 'Vamos nos conhecer de verdade.'" }
      ],
      reward: "Sobrevivência ao caos de Shibuya.", next: "c7"
    },
    {
      id: "c7", title: "O Rei das Maldições", arc: "Sukuna", jp: "宿儺",
      intro: "Entre ruínas fumegantes, Ryomen Sukuna encara você com tédio absoluto. Seus cortes invisíveis dividem o mundo entre Clivar e Desmantelar. Este é o confronto definitivo.",
      map: "ruinas",
      encounters: [{ enemies: ["boss-sukuna"], intro: "Sukuna ergue a mão. 'Entretenha-me.'" }],
      reward: "O título de quem encarou o Rei.", next: null
    }
  ];

  window.FEM.chapterById = (id) => window.FEM.story.find(c => c.id === id) || null;

  const PKEY = "fem.story.progress.v1";
  window.FEM.StoryProgress = {
    load() { try { return JSON.parse(localStorage.getItem(PKEY)) || { cleared: [] }; } catch (e) { return { cleared: [] }; } },
    clear(id) { const p = this.load(); if (p.cleared.indexOf(id) < 0) p.cleared.push(id); localStorage.setItem(PKEY, JSON.stringify(p)); },
    isCleared(id) { return this.load().cleared.indexOf(id) >= 0; },
    isUnlocked(id) {
      const story = window.FEM.story;
      const idx = story.findIndex(c => c.id === id);
      if (idx <= 0) return true;
      return this.isCleared(story[idx - 1].id);
    }
  };
})();
