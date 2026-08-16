/* ============================================================
   rules.js — Regras nucleares de Feiticeiros & Maldições
   Fonte: Livro de Regras v2.5.2 (Cap. 2, 3, 4, 11, 12)
   Exposto como window.FEM.rules
   ============================================================ */
(function () {
  window.FEM = window.FEM || {};

  // ---- Atributos (6) ----
  const attributes = [
    { id: "for", name: "Força", abbr: "FOR", desc: "Potência física: golpes, atletismo, carga." },
    { id: "des", name: "Destreza", abbr: "DES", desc: "Agilidade, reflexos, mira, defesa e iniciativa." },
    { id: "con", name: "Constituição", abbr: "CON", desc: "Vigor e resistência; soma aos PV." },
    { id: "int", name: "Inteligência", abbr: "INT", desc: "Raciocínio, conhecimento, feitiçaria." },
    { id: "sab", name: "Sabedoria", abbr: "SAB", desc: "Percepção, intuição e força de vontade." },
    { id: "pre", name: "Presença", abbr: "PRE", desc: "Carisma, influência e impacto social." }
  ];

  // ---- Tabela de modificador (valor -> mod) ----
  function modifier(v) { return Math.floor((v - 10) / 2); }

  // ---- Compra por pontos (17 pts, base 10, 8..15) ----
  const pointBuy = {
    total: 17,
    min: 8,
    max: 15,
    // custo acumulado por valor
    cost: { 8: -2, 9: -1, 10: 0, 11: 2, 12: 3, 13: 4, 14: 5, 15: 7 }
  };
  const fixedArray = [15, 14, 13, 12, 10, 8];

  // ---- Perícias (20) ----
  const skills = [
    { id: "atletismo", name: "Atletismo", attr: "for" },
    { id: "acrobacia", name: "Acrobacia", attr: "des" },
    { id: "furtividade", name: "Furtividade", attr: "des" },
    { id: "prestidigitacao", name: "Prestidigitação", attr: "des", trainedOnly: true },
    { id: "direcao", name: "Direção", attr: "sab" },
    { id: "intuicao", name: "Intuição", attr: "sab" },
    { id: "medicina", name: "Medicina", attr: "sab", trainedOnly: true },
    { id: "percepcao", name: "Percepção", attr: "sab" },
    { id: "ocultismo", name: "Ocultismo", attr: "sab" },
    { id: "sobrevivencia", name: "Sobrevivência", attr: "sab" },
    { id: "feiticaria", name: "Feitiçaria", attr: "int", trainedOnly: true },
    { id: "investigacao", name: "Investigação", attr: "int" },
    { id: "historia", name: "História", attr: "int" },
    { id: "oficio", name: "Ofício", attr: "int", trainedOnly: true },
    { id: "tecnologia", name: "Tecnologia", attr: "int" },
    { id: "teologia", name: "Teologia", attr: "int" },
    { id: "persuasao", name: "Persuasão", attr: "pre" },
    { id: "enganacao", name: "Enganação", attr: "pre" },
    { id: "intimidacao", name: "Intimidação", attr: "pre" },
    { id: "performance", name: "Performance", attr: "pre" }
  ];

  // ---- Testes de Resistência ----
  const saves = [
    { id: "fortitude", name: "Fortitude", attr: "con" },
    { id: "reflexos", name: "Reflexos", attr: "des" },
    { id: "vontade", name: "Vontade", attr: "sab" },
    { id: "astucia", name: "Astúcia", attr: "int" }
  ];

  // ---- Bônus de Treinamento por nível (padrão d20) ----
  function trainingBonus(level) {
    if (level >= 17) return 6;
    if (level >= 13) return 5;
    if (level >= 9) return 4;
    if (level >= 5) return 3;
    return 2;
  }

  // ---- Especializações ----
  const specializations = [
    {
      id: "lutador", name: "Lutador", icon: "👊",
      blurb: "Mestre do combate desarmado e marcial, transformando o próprio corpo em arma.",
      pvBase: 12, pvDie: 10, peBase: 4, peAddMod: false,
      cdAttrs: ["for", "des", "sab"],
      features: ["Estilos de luta", "Golpes especiais", "Resiliência corporal"]
    },
    {
      id: "combate", name: "Especialista em Combate", icon: "⚔️",
      blurb: "Domínio de armas, versatilidade e controle do campo de batalha.",
      pvBase: 12, pvDie: 10, peBase: 4, peAddMod: false,
      cdAttrs: ["for", "des", "sab"],
      features: ["Repertório do Especialista", "Arte do Combate", "Pontos de Preparo"]
    },
    {
      id: "tecnica", name: "Especialista em Técnica", icon: "🌀",
      blurb: "Extrai o máximo potencial da técnica amaldiçoada e dos feitiços.",
      pvBase: 10, pvDie: 8, peBase: 6, peAddMod: true,
      cdAttrs: ["int", "sab", "pre"],
      features: ["Feitiços extras", "Manipulação de energia", "Versatilidade de técnica"]
    },
    {
      id: "controlador", name: "Controlador", icon: "🐍",
      blurb: "Comanda shikigamis e corpos amaldiçoados — invocações como fonte de poder.",
      pvBase: 10, pvDie: 8, peBase: 5, peAddMod: true,
      cdAttrs: ["int", "sab", "pre"],
      features: ["Invocações", "Comando de campo", "Evolução de invocações"]
    },
    {
      id: "suporte", name: "Suporte", icon: "✨",
      blurb: "Apoia e protege aliados, administrando a batalha à distância.",
      pvBase: 10, pvDie: 8, peBase: 5, peAddMod: true,
      cdAttrs: ["int", "sab", "pre"],
      features: ["Cura e proteção", "Buffs de aliados", "Controle de campo"]
    },
    {
      id: "restringido", name: "Restringido", icon: "🗡️",
      blurb: "Sem energia amaldiçoada, mas com físico sobre-humano e técnicas marciais. Exige a origem Restringido.",
      pvBase: 16, pvDie: 12, peBase: 0, peAddMod: false, usesStamina: true,
      cdAttrs: ["for", "des", "con"], requiresOrigin: "restringido",
      features: ["Técnicas marciais", "Ápice corporal humano", "Maestria em ferramentas amaldiçoadas"]
    }
  ];

  // ---- Origens ----
  const origins = [
    {
      id: "inato", name: "Inato", icon: "🔥",
      blurb: "Nasceu com energia amaldiçoada e técnica própria. Versátil.",
      attrBonus: "Aumenta um atributo em +2 e outro em +1.",
      features: ["Talento Natural (1 talento no nível 1)", "Marca Registrada (+1 feitiço com custo -1 PE)"],
      hasTechnique: true
    },
    {
      id: "herdado", name: "Herdado", icon: "🏯",
      blurb: "Técnica vinda da linhagem de um clã. Escolha um clã.",
      attrBonus: "Definido pelo clã escolhido.",
      features: ["Treinamentos de Clã", "Herança de Clã"],
      hasTechnique: true,
      clans: [
        { id: "gojo", name: "Clã Gojo", attrs: ["int", "sab"], techniques: ["ilimitado"], note: "Seis Olhos + Ilimitado. +1 PE em todo nível par; feitiços extras." },
        { id: "inumaki", name: "Clã Inumaki", attrs: ["int", "pre"], techniques: ["fala-amaldicoada"], note: "Fala Amaldiçoada. Olhos de Cobra e Presas." },
        { id: "kamo", name: "Clã Kamo", attrs: ["con", "sab"], techniques: ["manipulacao-sanguinea"], note: "Manipulação Sanguínea. Valor do Sangue (+vida)." },
        { id: "zenin", name: "Clã Zenin", attrs: ["any", "any"], techniques: ["dez-sombras", "projecao"], note: "Dez Sombras / Projeção. Foco no Poder (Feitiço Focado)." }
      ]
    },
    {
      id: "derivado", name: "Derivado", icon: "🩸",
      blurb: "Energia despertada por fonte externa (objeto amaldiçoado, alteração de alma).",
      attrBonus: "Aumenta um atributo em +2 e outro em +1.",
      features: ["Energia Antinatural (Aptidão de Aura + reserva oculta)", "Desenvolvimento Inesperado (atributo extra a cada 4 níveis)"],
      hasTechnique: true
    },
    {
      id: "restringido", name: "Restringido", icon: "💪",
      blurb: "Energia quase nula, físico sobre-humano. Trava a especialização Restringido.",
      attrBonus: "FOR, DES e CON +1 cada, e +2 pontos para atributos físicos.",
      features: ["Físico Abençoado", "Ápice Corporal Humano (limite 30)", "Resiliência Imediata"],
      hasTechnique: false, forcesSpec: "restringido"
    },
    {
      id: "feto", name: "Feto Amaldiçoado Híbrido", icon: "👁️",
      blurb: "Híbrido de humano e maldição: anatomia única e regeneração.",
      attrBonus: "Aumenta um atributo em +2 e outro em +1.",
      features: ["Herança Maldita", "Físico Amaldiçoado (Característica de Anatomia)", "Vigor Maldito"],
      hasTechnique: true
    },
    {
      id: "sem-tecnica", name: "Sem Técnica", icon: "🥋",
      blurb: "Sem técnica amaldiçoada; compensa com dedicação extrema. Não pode ser Especialista em Técnica.",
      attrBonus: "+4 pontos para distribuir (máx +3 no mesmo atributo).",
      features: ["Estudos Dedicados", "Empenho Implacável", "Novo Estilo da Sombra (nível 4)"],
      hasTechnique: false, banSpec: "tecnica"
    }
  ];

  // ---- Tipos de dano ----
  const damageTypes = [
    "Cortante", "Perfurante", "Impacto", "Queimante", "Congelante", "Chocante",
    "Ácido", "Venenoso", "Psíquico", "Radiante", "Força", "Energia Reversa", "Na Alma"
  ];

  // ---- Condições (com nível de severidade para trackers) ----
  const conditions = [
    { id: "agarrado", name: "Agarrado", sev: "media" },
    { id: "caido", name: "Caído", sev: "fraca" },
    { id: "imovel", name: "Imóvel", sev: "media" },
    { id: "incapacitado", name: "Incapacitado", sev: "forte" },
    { id: "paralisado", name: "Paralisado", sev: "forte" },
    { id: "atordoado", name: "Atordoado", sev: "forte" },
    { id: "desprevenido", name: "Desprevenido", sev: "fraca" },
    { id: "lento", name: "Lento", sev: "fraca" },
    { id: "exposto", name: "Exposto", sev: "fraca" },
    { id: "fragilizado", name: "Fragilizado", sev: "media" },
    { id: "amedrontado", name: "Amedrontado", sev: "media" },
    { id: "abalado", name: "Abalado", sev: "fraca" },
    { id: "desorientado", name: "Desorientado", sev: "fraca" },
    { id: "enjoado", name: "Enjoado", sev: "media" },
    { id: "sangramento", name: "Sangramento", sev: "media" },
    { id: "envenenado", name: "Envenenado", sev: "media" },
    { id: "cego", name: "Cego", sev: "media" },
    { id: "inconsciente", name: "Inconsciente", sev: "forte" },
    { id: "amedrontado", name: "Amedrontado", sev: "media" },
    { id: "congelamento", name: "Congelamento", sev: "media", stages: ["Leve", "Médio", "Total"] },
    { id: "exaustao", name: "Exaustão", sev: "media", stages: ["1", "2", "3", "4", "5", "6"] }
  ];

  // ---- Cálculos derivados ----
  const derived = {
    defense: (level, modDes, bonus = 0) => 10 + modDes + Math.floor(level / 2) + bonus,
    attention: (percepBonus, bonus = 0) => 10 + percepBonus + bonus,
    initiative: (modDes, bonus = 0) => modDes + bonus,
    deslocamento: 9
  };

  // ---- PV inicial e por nível ----
  function startingPV(spec, modCon) { return spec.pvBase + modCon; }
  // média do dado de vida (arredondada pra cima) usada em level-up automático
  function pvPerLevel(spec, modCon) { return Math.ceil((spec.pvDie + 1) / 2) + modCon; }

  function startingPE(spec, modAttr) {
    return spec.peBase + (spec.peAddMod ? Math.max(0, modAttr) : 0);
  }

  window.FEM.rules = {
    attributes, modifier, pointBuy, fixedArray, skills, saves, trainingBonus,
    specializations, origins, damageTypes, conditions, derived,
    startingPV, pvPerLevel, startingPE,
    attrName: (id) => (attributes.find(a => a.id === id) || {}).name || id,
    attrAbbr: (id) => (attributes.find(a => a.id === id) || {}).abbr || id.toUpperCase()
  };
})();
