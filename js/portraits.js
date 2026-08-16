/* ============================================================
   portraits.js — Retratos 2D (CDN MAL) + fallback SVG
   ============================================================ */
(function () {
  window.FEM = window.FEM || {};

  const byTechnique = {
    "ilimitado": "https://cdn.myanimelist.net/images/characters/7/476397.jpg",
    "dez-sombras": "https://cdn.myanimelist.net/images/characters/10/462627.jpg",
    "boneco-de-palha": "https://cdn.myanimelist.net/images/characters/16/462633.jpg",
    "chamas-do-desastre": "https://cdn.myanimelist.net/images/characters/10/403751.jpg",
    "transfiguracao-inerte": "https://cdn.myanimelist.net/images/characters/16/463663.jpg",
    "manipulacao-sanguinea-choso": "https://cdn.myanimelist.net/images/characters/16/475933.jpg",
    "santuario": "https://cdn.myanimelist.net/images/characters/16/486179.jpg",
    "copia": "https://cdn.myanimelist.net/images/characters/16/462635.jpg",
    "proporcoes": "https://cdn.myanimelist.net/images/characters/16/462631.jpg",
    "boogie-woogie": "https://cdn.myanimelist.net/images/characters/16/462629.jpg",
    "trem-do-puro-amor": "https://cdn.myanimelist.net/images/characters/16/475935.jpg",
    "plantas-do-desastre": "https://cdn.myanimelist.net/images/characters/16/463665.jpg"
  };

  const byEnemy = {
    "boss-jogo": "https://cdn.myanimelist.net/images/characters/10/403751.jpg",
    "boss-hanami": "https://cdn.myanimelist.net/images/characters/16/463665.jpg",
    "boss-mahito": "https://cdn.myanimelist.net/images/characters/16/463663.jpg",
    "boss-choso": "https://cdn.myanimelist.net/images/characters/16/475933.jpg",
    "boss-sukuna": "https://cdn.myanimelist.net/images/characters/16/486179.jpg",
    "boss-special": "https://cdn.myanimelist.net/images/characters/16/486179.jpg",
    "utero-amaldicoado": "https://cdn.myanimelist.net/images/characters/16/463667.jpg",
    "portador-dedo": "https://cdn.myanimelist.net/images/characters/16/486179.jpg",
    "maldicao-baixa": "https://cdn.myanimelist.net/images/characters/16/463667.jpg",
    "maldicao-media": "https://cdn.myanimelist.net/images/characters/16/463667.jpg"
  };

  const byInvocation = {
    "cao-divino": "https://cdn.myanimelist.net/images/characters/10/462627.jpg",
    "nue": "https://cdn.myanimelist.net/images/characters/16/463665.jpg",
    "garuda": "https://cdn.myanimelist.net/images/characters/16/462635.jpg",
    "rika": "https://cdn.myanimelist.net/images/characters/16/462635.jpg"
  };

  function svgFallback(name, color) {
    const n = (name || "?").charAt(0).toUpperCase();
    const c = color || "#8b5cf6";
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="160"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="' + c + '"/><stop offset="100%" stop-color="#0a0812"/></linearGradient></defs><rect width="120" height="160" fill="url(#g)"/><text x="60" y="92" text-anchor="middle" font-size="48" fill="#fff" font-family="serif">' + n + '</text></svg>';
    return "data:image/svg+xml," + encodeURIComponent(svg);
  }

  const byPregen = {
    "pre-yuji": "https://cdn.myanimelist.net/images/characters/10/492377.jpg",
    "pre-maki": "https://cdn.myanimelist.net/images/characters/16/462639.jpg"
  };

  window.FEM.Portraits = {
    forPc(pc) {
      if (pc.portraitUrl) return pc.portraitUrl;
      if (pc.id && byPregen[pc.id]) return byPregen[pc.id];
      if (pc.techniqueId && byTechnique[pc.techniqueId]) return byTechnique[pc.techniqueId];
      const ch = window.FEM.charByTechnique && window.FEM.charByTechnique(pc.techniqueId);
      if (ch && byTechnique[ch.techniqueId]) return byTechnique[ch.techniqueId];
      return svgFallback(pc.name, "#8b5cf6");
    },
    forEnemy(def) {
      if (def.portraitUrl) return def.portraitUrl;
      return byEnemy[def.id] || svgFallback(def.name, def.color);
    },
    forSummon(template) {
      return byInvocation[template.id] || svgFallback(template.name, template.color);
    },
    svgFallback
  };
})();
