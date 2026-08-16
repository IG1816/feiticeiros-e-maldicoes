/* ============================================================
   models3d.js — Catálogo de modelos 3D (Sketchfab CC / fan-art)
   Cada personagem tem modelo próprio ou null (modo aura na galeria).
   ============================================================ */
(function () {
  window.FEM = window.FEM || {};

  const EMBED_Q = "autostart=1&autospin=0.12&ui_theme=dark&transparent=1&ui_controls=1&ui_hint=2&ui_infos=0";

  function m(uid, author, title) {
    return {
      uid, author, title: title || "",
      license: "CC Attribution (Sketchfab)",
      embed: "https://sketchfab.com/models/" + uid + "/embed?" + EMBED_Q,
      page: "https://sketchfab.com/models/" + uid
    };
  }

  /** Modelos verificados — não reutilizar personagem errado */
  const SK = {
    gojo: m("afb43273284848f79637f1bf71b9b361", "shamus", "Satoru Gojo"),
    megumi: m("1586ec566d0240a68ed567a0d1ac076a", "Kevin", "Megumi Fushiguro"),
    nobara: m("ec9fb73817d74a359372984634381ea3", "Gnaig", "Nobara Kugisaki"),
    yuta: m("9110ef0f4e114ca08040d09691be594e", "Rexy", "Yuta Okkotsu"),
    sukuna: m("f03fd77ca11c4a0ea252ef9028409d21", "takeoverteam", "Ryomen Sukuna"),
    jogo: m("6125dbabe97144908e3d34321eeed14d", "Fovys3D", "Jogo"),
    mahito: m("590f1d30a6a24f718a9c5a93bcced5cf", "hipoojan", "Mahito"),
    choso: m("06f2da4db2e841c496dcdfa62e7d10f4", "popugai1229", "Choso"),
    hanami: m("a511dfd190d84893b06b0090bbfa3c86", "lidas", "Hanami"),
    nanami: m("da1c5b019e9c420b880de1cfd26b757f", "Sculptrun", "Kento Nanami"),
    todo: m("9b64e4e9d14f44be955a6a6d561b68c1", "OzymandiasAnimates", "Aoi Todo"),
    inumaki: m("c5e7a5d1955447edb6c159798d7558b6", "Godfrey", "Toge Inumaki"),
    yuki: m("3e93892746534d08925c55483594b5af", "Chechorams16", "Yuki Tsukumo"),
    geto: m("2e5fa28671d3474390ac1cae257f2f30", "ridho.mnf", "Suguru Geto"),
    meiMei: m("d025627d05b64ec196827ba7951fac4b", "Comunidade", "Mei Mei"),
    hakari: m("c9bd988efc2746f1baabe972388025fb", "UndeadSanada", "Kinji Hakari"),
    toji: m("de34de3616854313bdd0e904dbf2669d", "Kevin", "Toji Fushiguro"),
    hana: m("de618530c5104af5ab6c9425e785c7bc", "Chechorams16", "Hana Kurusu"),
    maki: m("c5c50ae5befa444fae2bb7a1fe83d6d2", "Scorpion4241", "Maki Zenin"),
    curse: m("590f1d30a6a24f718a9c5a93bcced5cf", "hipoojan", "Maldição (fan)")
  };

  const byCharacter = {
    "satoru-gojo": SK.gojo,
    "megumi-fushiguro": SK.megumi,
    "nobara-kugisaki": SK.nobara,
    "yuta-okkotsu": SK.yuta,
    "ryomen-sukuna": SK.sukuna,
    "jogo": SK.jogo,
    "mahito": SK.mahito,
    "choso": SK.choso,
    "hanami": SK.hanami,
    "kento-nanami": SK.nanami,
    "aoi-todo": SK.todo,
    "toge-inumaki": SK.inumaki,
    "yuki-tsukumo": SK.yuki,
    "suguru-geto": SK.geto,
    "mei-mei": SK.meiMei,
    "kinji-hakari": SK.hakari,
    "naobito-zenin": SK.toji,
    "anjo": SK.hana
  };

  /** Técnicas do compêndio — só entradas com modelo dedicado */
  const byTechnique = {
    "ilimitado": SK.gojo,
    "dez-sombras": SK.megumi,
    "boneco-de-palha": SK.nobara,
    "copia": SK.yuta,
    "santuario": SK.sukuna,
    "chamas-do-desastre": SK.jogo,
    "transfiguracao-inerte": SK.mahito,
    "manipulacao-sanguinea-choso": SK.choso,
    "manipulacao-sanguinea": SK.choso,
    "plantas-do-desastre": SK.hanami,
    "proporcoes": SK.nanami,
    "boogie-woogie": SK.todo,
    "fala-amaldicoada": SK.inumaki,
    "colera-das-estrelas": SK.yuki,
    "manipulacao-de-maldicoes": SK.geto,
    "passaros-negros": SK.meiMei,
    "trem-do-puro-amor": SK.hakari,
    "projecao": SK.toji,
    "nulificacao": SK.hana
  };

  const byEnemy = {
    "boss-jogo": SK.jogo,
    "boss-mahito": SK.mahito,
    "boss-hanami": SK.hanami,
    "boss-choso": SK.choso,
    "boss-sukuna": SK.sukuna,
    "boss-special": SK.curse,
    "utero-amaldicoado": SK.curse,
    "portador-dedo": SK.sukuna,
    "maldicao-baixa": SK.curse,
    "maldicao-media": SK.jogo
  };

  const MODE_KEY = "fem.viewer3d.mode";

  window.FEM.Models3D = {
    byCharacter,
    byTechnique,
    byEnemy,

    getMode() {
      try { return localStorage.getItem(MODE_KEY) || "sketchfab"; }
      catch (e) { return "sketchfab"; }
    },
    setMode(mode) {
      try { localStorage.setItem(MODE_KEY, mode); } catch (e) {}
    },

    resolve(opts) {
      opts = opts || {};
      if (opts.characterId && byCharacter[opts.characterId]) return byCharacter[opts.characterId];
      if (opts.techniqueId && byTechnique[opts.techniqueId]) return byTechnique[opts.techniqueId];
      if (opts.enemyId && byEnemy[opts.enemyId]) return byEnemy[opts.enemyId];
      return null;
    },

    hasModel(opts) {
      return !!this.resolve(opts);
    }
  };
})();
