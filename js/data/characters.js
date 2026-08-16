/* ============================================================
   characters.js — Personagens canônicos da Enciclopédia
   Cada um liga-se a uma técnica (techniqueId) e define o tema
   visual usado na Galeria 3D.
   Exposto como window.FEM.characters
   ============================================================ */
(function () {
  window.FEM = window.FEM || {};

  window.FEM.characters = [
    { id: "satoru-gojo", name: "Satoru Gojo", jp: "五条 悟", grade: "Grau Especial", aff: "Colégio de Jujutsu de Tóquio", role: "O feiticeiro mais forte", techniqueId: "ilimitado", element: "limitless", color: "#7c3aed" },
    { id: "ryomen-sukuna", name: "Ryomen Sukuna", jp: "両面宿儺", grade: "Grau Especial", aff: "Rei das Maldições", role: "A maldição mais poderosa", techniqueId: "santuario", element: "slash", color: "#dc2626" },
    { id: "yuta-okkotsu", name: "Yuta Okkotsu", jp: "乙骨 憂太", grade: "Grau Especial", aff: "Colégio de Jujutsu de Tóquio", role: "Portador de Rika", techniqueId: "copia", element: "soul", color: "#22d3ee" },
    { id: "megumi-fushiguro", name: "Megumi Fushiguro", jp: "伏黒 恵", grade: "1º Grau (potencial)", aff: "Colégio de Jujutsu de Tóquio", role: "Herdeiro da Dez Sombras", techniqueId: "dez-sombras", element: "shadow", color: "#6366f1" },
    { id: "nobara-kugisaki", name: "Nobara Kugisaki", jp: "釘崎 野薔薇", grade: "3º Grau", aff: "Colégio de Jujutsu de Tóquio", role: "Feiticeira de Tóquio", techniqueId: "boneco-de-palha", element: "nails", color: "#c2410c" },
    { id: "aoi-todo", name: "Aoi Todo", jp: "東堂 葵", grade: "1º Grau", aff: "Colégio de Jujutsu de Kyoto", role: "Amigo do Itadori", techniqueId: "boogie-woogie", element: "clap", color: "#0ea5e9" },
    { id: "kento-nanami", name: "Kento Nanami", jp: "七海 建人", grade: "1º Grau", aff: "Colégio de Jujutsu de Tóquio", role: "Ex-assalariado", techniqueId: "proporcoes", element: "ratio", color: "#eab308" },
    { id: "toge-inumaki", name: "Toge Inumaki", jp: "狗巻 棘", grade: "Semi-1º Grau", aff: "Colégio de Jujutsu de Tóquio", role: "Herdeiro do clã Inumaki", techniqueId: "fala-amaldicoada", element: "command", color: "#e879f9" },
    { id: "yuki-tsukumo", name: "Yuki Tsukumo", jp: "九十九 由基", grade: "Grau Especial", aff: "Feiticeira especial", role: "Uma das mais fortes", techniqueId: "colera-das-estrelas", element: "mass", color: "#a855f7" },
    { id: "suguru-geto", name: "Suguru Geto", jp: "夏油 傑", grade: "Grau Especial", aff: "Feiticeiro renegado", role: "Antagonista", techniqueId: "manipulacao-de-maldicoes", element: "summon", color: "#10b981" },
    { id: "mahito", name: "Mahito", jp: "真人", grade: "Grau Especial", aff: "Espírito amaldiçoado", role: "Maldição do ódio humano", techniqueId: "transfiguracao-inerte", element: "soul", color: "#a3e635" },
    { id: "jogo", name: "Jogo", jp: "漏瑚", grade: "Grau Especial", aff: "Espírito amaldiçoado", role: "Maldição do desastre", techniqueId: "chamas-do-desastre", element: "fire", color: "#ef4444" },
    { id: "hanami", name: "Hanami", jp: "花御", grade: "Grau Especial", aff: "Espírito amaldiçoado", role: "Maldição da natureza", techniqueId: "plantas-do-desastre", element: "plant", color: "#65a30d" },
    { id: "choso", name: "Choso", jp: "脹相", grade: "Grau Especial", aff: "Feto Amaldiçoado (Morte Pintada)", role: "Irmão mais velho", techniqueId: "manipulacao-sanguinea-choso", element: "blood", color: "#7f1d1d" },
    { id: "noritoshi-kamo", name: "Noritoshi Kamo", jp: "加茂 憲紀", grade: "2º Grau", aff: "Colégio de Kyoto / Clã Kamo", role: "Herdeiro do clã Kamo", techniqueId: "manipulacao-sanguinea", element: "blood", color: "#b91c1c" },
    { id: "naobito-zenin", name: "Naobito Zenin", jp: "禪院 直毘人", grade: "Grau Especial", aff: "Clã Zenin", role: "Chefe do clã Zenin", techniqueId: "projecao", element: "speed", color: "#fb923c" },
    { id: "uraume", name: "Uraume", jp: "裏梅", grade: "Grau Especial", aff: "Servo de Sukuna", role: "Feiticeiro antigo", techniqueId: "formacao-de-gelo", element: "ice", color: "#38bdf8" },
    { id: "hajime-kashimo", name: "Hajime Kashimo", jp: "鹿紫雲 一", grade: "Grau Especial", aff: "Feiticeiro do passado", role: "O Deus do Raio", techniqueId: "criatura-mistica-ambar", element: "lightning", color: "#facc15" },
    { id: "kinji-hakari", name: "Kinji Hakari", jp: "秤 金次", grade: "Grau Especial (potencial)", aff: "Colégio de Jujutsu de Tóquio", role: "Feiticeiro suspenso", techniqueId: "trem-do-puro-amor", element: "gamble", color: "#22c55e" },
    { id: "kirara-hoshi", name: "Kirara Hoshi", jp: "星 綺羅々", grade: "2º Grau", aff: "Colégio de Jujutsu de Tóquio", role: "Aliado de Hakari", techniqueId: "love-rendezvous", element: "star", color: "#f472b6" },
    { id: "kokichi-muta", name: "Kokichi Muta (Mechamaru)", jp: "与幸 吉", grade: "Semi-1º Grau", aff: "Colégio de Jujutsu de Kyoto", role: "Marionetista (restrição congênita)", techniqueId: "manipulacao-de-fantoches", element: "puppet", color: "#94a3b8" },
    { id: "anjo", name: "Anjo / Hana Kurusu", jp: "来栖 華", grade: "Grau Especial", aff: "Feiticeira do passado", role: "Nulificadora de jujutsu", techniqueId: "nulificacao", element: "light", color: "#fde68a" },
    { id: "haruta-shigemo", name: "Haruta Shigemo", jp: "重面 春太", grade: "Indefinido", aff: "Feiticeiro a serviço", role: "Usuário de Milagres", techniqueId: "milagres", element: "luck", color: "#fbbf24" },
    { id: "mei-mei", name: "Mei Mei", jp: "冥冥", grade: "1º Grau", aff: "Feiticeira mercenária", role: "Estrategista", techniqueId: "passaros-negros", element: "bird", color: "#64748b" }
  ];

  window.FEM.charById = (id) => window.FEM.characters.find(c => c.id === id) || null;
  window.FEM.charByTechnique = (tid) => window.FEM.characters.find(c => c.techniqueId === tid) || null;
})();
