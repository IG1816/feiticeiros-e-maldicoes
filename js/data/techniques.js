/* ============================================================
   techniques.js — Compêndio completo de Técnicas Amaldiçoadas
   Fonte: Enciclopédia Amaldiçoada v0.6 (Setsugiri)
   Exposto como window.FEM.techniques

   Schema de habilidade:
   { name, level (0..5 | 'max' | 'dominio'), kind, cast, range, target, area, duration, text }
   level 'max' = Técnica Máxima | 'dominio' = Expansão de Domínio
   kind: 'tecnica' | 'passiva' | 'maxima' | 'dominio' | 'fenomeno' | 'invocacao'
   ============================================================ */
(function () {
  window.FEM = window.FEM || {};
  const A = (name, level, kind, meta, text) => Object.assign({ name, level, kind, text }, meta || {});

  window.FEM.techniques = [

  {
    id: "boneco-de-palha", name: "Boneco de Palha", character: "Nobara Kugisaki",
    origin: "obra", element: "nails", color: "#c2410c", kanji: "芻霊",
    summary: "Técnica inata de Nobara, usada com martelo, pregos e um boneco de palha imbuídos de energia, permitindo compartilhar dano e atacar à distância.",
    basic: "Você recebe três equipamentos: um martelo (maestria automática, melhorável como ferramenta amaldiçoada), um boneco de palha (meio para causar dano via conexão) e pregos imbuídos (projéteis). No começo de uma missão você tem pregos iguais ao bônus de maestria × 5, repostos na próxima.",
    abilities: [
      A("Disparo de Pregos", 0, "tecnica", { cast: "Ação Comum", range: "12 Metros", target: "Uma Criatura", duration: "Imediata" }, "Levita e dispara pregos. Escolha quantos disparar (custo +1 por prego além do primeiro). Role Luta ou Pontaria; ao acertar, 1d8 perfurante por prego, somando mod. de Força ou Destreza. A criatura faz TR de Fortitude; falhando, metade dos pregos fica presa nela."),
      A("Redirecionamento Constante", 0, "passiva", {}, "Após usar Disparo de Pregos, redirecione uma quantidade de pregos que erraram (igual ao bônus de maestria), fixando-os em local ou objeto inanimado a até 3m do alvo."),
      A("Grampo de Cabelo", 1, "tecnica", { cast: "Ação Comum", range: "12 Metros", target: "Pregos", duration: "Imediata" }, "Explode pregos com energia. Toda criatura a 1,5m faz TR de Reflexos, recebendo 2d8 de força por prego explodido (metade no sucesso). Não pode usar os mesmos pregos duas vezes. Se forem pregos presos a uma criatura, ela pode fazer Fortitude em vez de Reflexos."),
      A("Ressonância", 1, "tecnica", { cast: "Ação Comum", range: "Infinito", target: "Boneca de Palha", duration: "Imediata" }, "Cria ligação com uma criatura/objeto a partir de um vestígio (sangue, pedaço de corpo, fragmento). Ataca a boneca e o dano é refletido no alvo + 4d8 de força adicional. O alvo é tratado como desprevenido se não puder ver; se puder, faz Reflexos e fica desprevenido na falha."),
      A("Explosão Repentina", 2, "tecnica", { cast: "Reação", range: "Infinito", target: "Boneca de Palha", duration: "Imediata" }, "Quando um aliado visível for atacar um inimigo do qual você tenha vestígios, golpeie-o com a ressonância. O inimigo faz TR de Astúcia; na falha fica Desprevenido contra o ataque do aliado e recebe o dano do ataque feito contra a boneca."),
      A("Decepar", 3, "tecnica", { cast: "Ação Comum", range: "9 Metros", target: "Uma Criatura", duration: "Imediata" }, "Concentra energia num único prego. TR de Fortitude: 15d8 de força (metade no sucesso). Na falha, um pedaço do corpo é decepado, utilizável para ressonância (você pode agarrá-lo como ação livre se estiver a até 3m).")
    ]
  },

  {
    id: "boogie-woogie", name: "Boogie Woogie", character: "Aoi Todo",
    origin: "obra", element: "clap", color: "#0ea5e9", kanji: "不義遊戯",
    summary: "Técnica de Aoi Todo: ao bater palmas, troca a posição de objetos ou pessoas com energia amaldiçoada suficiente. Simples e altamente versátil.",
    basic: "Ao bater palmas, você troca de posição com algo/alguém, ou troca a posição de dois alvos. Um alvo só é válido se tiver um nível mínimo de energia.",
    abilities: [
      A("Troca de Posição", 0, "tecnica", { cast: "Ação Bônus", range: "9 Metros", target: "Uma Criatura ou Objeto", duration: "Imediata" }, "Bate palmas e troca a posição de dois alvos no alcance, incluindo você. O movimento não causa ataques de oportunidade; ao atacar uma criatura movida (ou após ser movido), o alvo faz TR de Reflexos, ficando desprevenido na falha."),
      A("Troca Emergencial", 0, "tecnica", { cast: "Reação", range: "6 Metros", target: "Uma Criatura", duration: "Imediata" }, "Quando um aliado próximo for receber dano, bata palmas e troque-o com outro alvo válido. Se for uma criatura, ela vira o novo alvo do ataque evitado."),
      A("Ajuste de Alvo", 1, "tecnica", { cast: "Reação", range: "12 Metros", target: "Uma Criatura", duration: "Imediata" }, "Se for alvo de ataque/habilidade de um aliado, troque-se com um alvo válido a até 12m, que se torna o novo alvo: o atacante tem vantagem (ou o resistente tem desvantagem no TR)."),
      A("Golpe Surpresa", 1, "tecnica", { cast: "Ação Comum", range: "Variável", target: "Uma Criatura", duration: "Imediata" }, "Ataque de arremesso contra criatura no alcance da arma; quando a arma acerta/aproxima, troque de lugar com ela, ficando adjacente. Pode pagar 1 PE para usar a reação e fazer um ataque corpo-a-corpo; a criatura fica desprevenida se falhar em Reflexos."),
      A("Troca com Objeto Imbuído", 1, "tecnica", { cast: "Ação Comum", range: "12 Metros", target: "Um Objeto", duration: "Imediata" }, "Imbui e arremessa um objeto pequeno perto de uma criatura, trocando de lugar com ele. Faz uma ação de ataque com vantagem; o alvo fica desprevenido e tem o valor de crítico reduzido em 1. Funciona com Ataque Extra."),
      A("Sequência Imprevisível", 2, "tecnica", { cast: "Ação Completa", range: "12 Metros", target: "Duas Criaturas", duration: "Imediata" }, "Escolha um aliado (gasta a reação dele) e um alvo. Você e o aliado avançam trocando de lugar e desferem dois ataques corpo-a-corpo cada, com vantagem e contra alvo desprevenido; cada ataque dá +2 no próximo teste de ataque da sequência.")
    ]
  },

  {
    id: "chamas-do-desastre", name: "Chamas do Desastre", character: "Jogo",
    origin: "obra", element: "fire", color: "#ef4444", kanji: "災火",
    summary: "Técnica da maldição Jogo: forma e controla fogo e lava, física ou telepaticamente, com poder destrutivo massivo.",
    basic: "Você forma e controla fogo e lava, física ou telepaticamente, criando chamas devastadoras.",
    abilities: [
      A("Criar Chama", 0, "tecnica", { cast: "Ação Comum", range: "9 Metros", duration: "Imediata" }, "Cria um foco de chamas reais (ilumina, incendeia objetos, queima pessoas). Pessoa incendiada faz TR de Fortitude, 1d8 queimante na falha; repete todo turno até apagar."),
      A("Disparo Ardente", 0, "tecnica", { cast: "Ação Comum", range: "9 Metros", target: "Uma Criatura", duration: "Imediata" }, "Dispara um cisco flamejante; teste de ataque, 1d10 queimante no acerto."),
      A("Revestimento Abrasador", 0, "passiva", {}, "Corpo revestido por chamas: resistência a dano congelante; ao receber ataque corpo-a-corpo, o atacante recebe dano queimante igual ao seu mod. de técnica."),
      A("Aura de Calor", 1, "passiva", {}, "Aura ardente: criatura que iniciar o turno a 1,5m faz TR de Fortitude, 1d10 queimante na falha (+1d10 nos níveis 5/10/15/20). Energia máxima −2."),
      A("Orbe de Fogo", 1, "tecnica", { cast: "Ação Comum", range: "12 Metros", target: "Uma Criatura", duration: "Imediata" }, "Orbe explosiva; TR de Reflexos, 4d8 + mod. queimante (metade no sucesso)."),
      A("Toque Queimante", 1, "tecnica", { cast: "Ação Bônus", range: "Próprio", target: "Próprio", duration: "Sustentada" }, "Cobre mão/arma com chamas: +1d10 queimante em todo ataque corpo-a-corpo. 1 PE por rodada após a primeira."),
      A("Combustão Imediata", 2, "tecnica", { cast: "Ação Comum", range: "12 Metros", target: "Uma Criatura", duration: "Imediata" }, "Combustão telepática; TR de Fortitude, 6d12 + mod. queimante (metade no sucesso). Incendeia: 2d12 por turno (−5 ao resistir se falhou o 1º teste) até apagar."),
      A("Explosão Flamejante", 2, "tecnica", { cast: "Ação Comum", area: "3 Metros (esfera, origem em você)", duration: "Imediata" }, "TR de Fortitude para todos na área: 8d6 + mod. queimante (metade no sucesso)."),
      A("Fogo Verdadeiro", 2, "passiva", {}, "Ao causar dano queimante com a técnica, ignora redução de dano igual ao dobro do mod. de técnica. Energia máxima −4."),
      A("Insetos de Brasa", 2, "tecnica", { cast: "Variável", range: "9 Metros", duration: "Imediata" }, "Cria insetos explosivos (6 em ação completa, 4 comum, 2 bônus). Cada um: ataque com Pontaria, 1d8 perfurante; ao explodir, TR de Reflexos, 2d6 queimante por inseto + mod."),
      A("Raio de Chamas", 2, "tecnica", { cast: "Ação Comum", area: "Cone de 3 Metros", duration: "Imediata" }, "TR de Fortitude: 6d6 + mod. queimante (metade no sucesso). Falha incendeia: 2d6 por turno até apagar."),
      A("Bola de Fogo", 3, "tecnica", { cast: "Ação Comum", range: "18 Metros", area: "6 Metros (esfera)", duration: "Imediata" }, "TR de Fortitude: 12d6 + bônus de perícia queimante (metade no sucesso). Incendeia área e criaturas que falham (2d6 por turno)."),
      A("Erupção Vulcânica", 3, "tecnica", { cast: "Ação Comum", range: "9 Metros", duration: "Imediata" }, "Vulcão dispara raio de lava em linha de 6m × 1,5m. TR de Reflexos: 10d8 + bônus de perícia queimante (metade no sucesso)."),
      A("Parede Incandescente", 3, "tecnica", { cast: "Ação Comum", range: "12 Metros", duration: "5 Turnos, Concentração" }, "Parede de fogo (linha de 9m, 3m altura). TR de Reflexos: 10d6 + perícia (metade). Atravessar = terreno difícil + 8d6. Um lado pode ficar em explosão constante (2d10 por turno, Reflexos)."),
      A("Explosão Atrasada", 4, "tecnica", { cast: "Ação Comum", range: "18 Metros", duration: "Concentração, 1 Minuto" }, "Esfera de chamas mantida; ao acabar, explode em esfera de 12m. TR de Fortitude (metade). 16d8 + dobro do bônus de perícia queimante, +1d8 por turno mantido."),
      A("Rio de Lava", 4, "tecnica", { cast: "Ação Comum", duration: "Imediata" }, "Área retangular de 6m à frente coberta por lava (terreno difícil). TR de Fortitude: 12d8 + dobro do bônus de perícia (metade). Quem iniciar o turno na área repete (8d8 + dobro)."),
      A("Devastação Escaldante", 5, "tecnica", { cast: "Ação Comum", range: "27 Metros", duration: "Imediata" }, "Três vulcões disparam cones de 6m: 12d10 + dobro do nível e bônus de perícia queimante (metade no sucesso)."),
      A("Incinerar", 5, "tecnica", { cast: "Ação Comum", range: "9 Metros", target: "Uma Criatura", duration: "Imediata" }, "TR de Fortitude: 30d12 + dobro do nível e bônus de perícia queimante (metade). Chamas duradouras inextinguíveis (4 turnos na falha / 2 no sucesso): 10d12 + dobro do nível e perícia ao iniciar o turno."),
      A("Meteoro", "max", "maxima", { cast: "Ação Completa", area: "50 Metros (esfera)", duration: "Imediata" }, "Técnica Máxima. Forma um meteoro no céu (até 48m) que cai após 1 rodada. TR de Fortitude com desvantagem: 70d8 + triplo do nível e bônus de perícia queimante (metade). Área vira terreno difícil; formação rochosa de 12m permanece. (Técnica Cuidadosa não se aplica.)"),
      A("Caixão da Montanha de Ferro", "dominio", "dominio", { area: "9 Metros (esfera)", duration: "Rodadas = bônus de maestria" }, "Expansão de Domínio. Interior como um vulcão: criatura (exceto você) que iniciar o turno faz TR de Fortitude, 5d10+50 queimante (metade). Suas habilidades têm acerto garantido, CD +5, dados de dano adicionais = bônus de maestria, e chamas não podem ser apagadas. Dano queimante transforma imunidade em resistência.")
    ]
  },

  {
    id: "colera-das-estrelas", name: "Cólera das Estrelas", character: "Yuki Tsukumo",
    origin: "obra", element: "mass", color: "#a855f7", kanji: "星撃",
    summary: "Técnica de Yuki Tsukumo: infunde massa imaginária em si mesma, amplificando golpes, acompanhada do shikigami Garuda.",
    basic: "Você concede massa imaginária a si mesmo, amplificando capacidades físicas conforme a massa cresce. Troca uma habilidade inicial pela invocação Garuda (shikigami ligado à técnica, 4° grau, custo 1 PE), que pode ser melhorada de grau ao subir o bônus de maestria.",
    abilities: [
      A("Invocação: Garuda", 0, "invocacao", { cast: "1 PE", duration: "—" }, "Shikigami 4° grau. PV 30, CA 15, Mov 6m. FOR 14 / DES 8 / CON 12 / INT 8 / SAB 8 / CAR 8. Ação Golpear [Simples]: 1,5m, Luta, 1d6 + mod. Força de impacto. Perícias: Fortitude +3, Luta +4."),
      A("Punho Pesado", 0, "tecnica", { cast: "Ação Bônus", range: "Próprio", target: "Próprio", duration: "Sustentada" }, "+1 dado de dano em ataques corpo-a-corpo. 1 PE por turno após o primeiro."),
      A("Transformar Garuda", 0, "tecnica", { cast: "Ação Bônus", range: "Toque", target: "Garuda", duration: "Ilimitada" }, "Transforma Garuda em ferramenta amaldiçoada (chicote, maestria automática): 1d8, propriedades Estendida e Pesada. Reversível como ação livre."),
      A("Amplificação Dupla", 1, "tecnica", { cast: "Reação", range: "Próprio", target: "Próprio", duration: "Variável" }, "Reação a usar Punho Pesado: +2 dados em vez de +1. Sustento de Punho Pesado sobe para 2 PE/turno."),
      A("Laço Pesado", 1, "tecnica", { cast: "Ação Comum", range: "7,5 Metros", target: "Uma Criatura", duration: "Imediata" }, "Garuda laça o alvo (teste de Atletismo dele contra Garuda). Falha: Agarrado e Caído; sucesso: apenas Caído."),
      A("Amplificação Tripla", 2, "tecnica", { cast: "Reação", range: "Próprio", target: "Próprio", duration: "Variável" }, "Reação a Punho Pesado: +3 dados e ignora redução de dano igual ao mod. de Força. Sustento sobe para 2 PE/turno."),
      A("Esmagamento", 2, "tecnica", { cast: "Ação Comum", range: "6 Metros", target: "Uma Criatura", duration: "Imediata" }, "Garuda como chicote reforçado. Ataque com Luta; 8d12 + mod. de impacto. Fortitude ou é derrubado."),
      A("Amplificação Quádrupla", 3, "tecnica", { cast: "Reação", range: "Próprio", target: "Próprio", duration: "Variável" }, "Reação a Punho Pesado: +4 dados e ignora redução igual a mod. de Força + bônus de maestria. Sustento sobe para 3 PE/turno."),
      A("Chute Devastador", 3, "tecnica", { cast: "Ação Comum", range: "12 Metros", target: "Uma Criatura", duration: "Imediata" }, "Chuta Garuda como projétil. TR de Reflexos: 20d8 + bônus de Luta/Pontaria de impacto (metade no sucesso)."),
      A("Amplificação Quíntupla", 4, "tecnica", { cast: "Reação", range: "Próprio", target: "Próprio", duration: "Variável" }, "Reação a Punho Pesado: +6 dados e ignora resistência ou redução de dano. Sustento sobe para 4 PE/turno."),
      A("Destruição Absoluta", 4, "tecnica", { cast: "Ação Comum", area: "Linha de 9 Metros à frente", duration: "Imediata" }, "Onda com Garuda. TR de Reflexos: 20d8 + dobro do bônus de Luta/Pontaria de impacto (metade). Pode transformar a área em terreno difícil."),
      A("Buraco Negro", 5, "tecnica", { cast: "Ação Completa", range: "Variável", area: "18 Metros (círculo)", duration: "3 Rodadas" }, "Cria um buraco negro (área +12m por rodada). TR de Fortitude ou é puxado 9m. Quem começa o turno na área: 40d10 + dobro do nível + bônus de Luta/Pontaria de força. Você é o centro e recebe metade do dano por rodada.")
    ]
  },

  {
    id: "copia", name: "Cópia", character: "Yuta Okkotsu",
    origin: "obra", element: "soul", color: "#22d3ee", kanji: "模倣",
    summary: "Técnica inata de Yuta, dependente do espírito amaldiçoado Rika. Compõe-se do shikigami Rika e da capacidade de copiar habilidades de técnica.",
    basic: "Troca uma habilidade inicial pela invocação Rika (shikigami que armazena técnicas/ferramentas e evolui com o bônus de maestria). Você não recebe mais habilidades de técnica — apenas copia e aprende a partir da cópia. Para copiar: Rika deve ter acertado uma Mordida no portador da técnica; copiar é ação bônus/reação, usar a habilidade copiada custa como a original. Mantém só uma cópia por vez (pode memorizar respeitando o limite). Não copia o funcionamento básico.",
    abilities: [
      A("Invocação: Rika (base)", 0, "invocacao", { cast: "2 PE", duration: "—" }, "PV 30, CA 16, Mov 9m. FOR 16 / DES 12 / CON 12 / INT 8 / SAB 8 / CAR 14. Mordida [Complexa]: 1,5m, +5, 2d6+3 perfurante. Armazém Amaldiçoado (itens = mod. Força). Perícias: Atletismo +5, Fortitude +3, Luta +5."),
      A("Rika — Maestria +3", 0, "invocacao", { cast: "5 PE" }, "PV 60, CA 18, Mov 12m. FOR 18 / DES 12 / CON 16. Mordida +9 (4d8+4); Disparo de Energia [Complexa] 9m +9 (4d6+4 força). Perícias +9."),
      A("Rika — Maestria +4", 0, "invocacao", { cast: "8 PE" }, "PV 85, CA 22, Mov 15m. FOR 22 / DES 14 / CON 18. Mordida +14 (6d8+10, 3m); Disparo 15m +14 (6d6+6). Paixão Raivosa: +5 quando o portador está com <½ vida."),
      A("Rika — Maestria +5", 0, "invocacao", { cast: "10 PE" }, "PV 130, CA 26, Mov 15m. FOR 26 / DES 16 / CON 22. Mordida +20 (8d8+20); Disparo 18m +19 (8d6+12); Repor Energia (½ nível do portador, 1×/descanso longo). Paixão Raivosa (vantagem); Proteção Apaixonada."),
      A("Rika — Maestria +6", 0, "invocacao", { cast: "12 PE" }, "PV 200, CA 32, Mov 18m. FOR 30 / DES 20 / CON 30. Mordida +28 (10d10+30); Disparo 36m +25 (10d8+20); Repor Energia (nível do portador). Proteção Apaixonada (nega o dano por completo).")
    ]
  },

  {
    id: "criatura-mistica-ambar", name: "Criatura Mística Âmbar", character: "Hajime Kashimo",
    origin: "obra", element: "lightning", color: "#facc15", kanji: "幻獣琥珀",
    summary: "Técnica de Kashimo: converte energia para manifestar fenômenos, com aura permanentemente elétrica. Acumula cargas para liberar raios.",
    basic: "Sua aura tem propriedades elétricas: recebe a Aptidão 'Aura Elemental' (Chocante), aprimorada no nível 5 (Aura Elemental Aprimorada, +2d4), 10 (imune a Chocante, +2d8) e 15 (+3d10).",
    abilities: [
      A("Acúmulo de Carga", 0, "passiva", {}, "Ao acertar um ataque, a criatura recebe 1 carga positiva (dura até o fim da cena). Você inicia o combate com 2 cargas negativas e ganha +2 por rodada, necessárias para suas habilidades elétricas."),
      A("Liberação de Raio", 1, "tecnica", { cast: "Ação Comum", range: "12 Metros", target: "Uma Criatura", duration: "Imediata" }, "Gasta 2 cargas negativas; alvo com ≥1 carga positiva faz TR de Fortitude (metade no sucesso). 2d8 chocante, +1d8 por carga positiva além da 1ª (máx +3 dados)."),
      A("Aprimoramento de Cargas", 1, "passiva", {}, "1×/rodada, ao receber carga negativa ou aplicar positiva, gere uma carga adicional. Dobra o limite de dados extras de Liberação de Raio. Energia máxima −2."),
      A("Destruição Inevitável", 2, "passiva", {}, "Golpes corpo-a-corpo ignoram redução de dano igual ao dobro do mod. de técnica. Energia máxima −4."),
      A("Condenação Voltaica", 4, "tecnica", { cast: "Ação Comum", range: "18 Metros", target: "Uma Criatura", duration: "Imediata" }, "Gasta 4 cargas negativas; alvo com ≥4 positivas faz TR de Fortitude: 16d10 + dobro do bônus de perícia chocante (metade). Falha = Paralisado por 2 rodadas."),
      A("Presa do Deus do Raio", 4, "tecnica", { cast: "Ação Comum", range: "12 Metros", target: "Uma Criatura", duration: "Imediata" }, "Gasta 4 cargas negativas; alvo com ≥4 positivas faz TR de Fortitude: 24d6 + dobro do bônus de perícia chocante (metade). Sucesso = perde membro aleatório; falha = você escolhe a consequência extrema."),
      A("Garras Âmbar", 2, "fenomeno", { cast: "Ativação (4 PE)" }, "Fenômeno de Nível 2. Garras nos braços: punhos viram armas marciais (Leve, Fineza), Xd6 força ou chocante (X = bônus de maestria)."),
      A("Canhão Vocal", 2, "fenomeno", { cast: "Ativação (4 PE)" }, "Fenômeno de Nível 2. Onda sonora (ação comum): criaturas a 4,5m fazem TR de Fortitude, 8d6 + mod. de força (metade)."),
      A("Visão Raio-X", 3, "fenomeno", { cast: "Ativação (6 PE)" }, "Fenômeno de Nível 3. +10 Percepção, +5 Reflexos, +4 em ataques e visão em raio-x enquanto manifestado."),
      A("Palmas Místicas", 3, "fenomeno", { cast: "Ativação (6 PE)" }, "Fenômeno de Nível 3. Rajada em linha de 7,5m: TR de Reflexos, 14d6 + perícia de força (metade na falha)."),
      A("Ativação Intracerebral", 5, "fenomeno", { cast: "Ativação (10 PE)" }, "Fenômeno de Nível 5. Movimento dobrado, +6 Destreza, vantagem em Reflexos e Acrobacia enquanto manifestado.")
    ]
  },

  {
    id: "dez-sombras", name: "Dez Sombras", character: "Megumi Fushiguro",
    origin: "obra", element: "shadow", color: "#6366f1", kanji: "十種影法術",
    summary: "Técnica herdada do clã Zenin: dez shikigamis poderosos obtidos por ritual, além de poderes ligados às sombras.",
    basic: "Máximo de invocações aumenta para 10. Pode realizar Ritual de Exorcismo (Ação Comum) para dominar shikigamis. Começa com dois Cães Divinos (branco e negro). Os shikigamis têm grau próprio, podendo ser reduzido/aumentado após domados. Único requisito para invocar: ter energia suficiente.",
    abilities: [
      A("Invocação: Cão Divino", 0, "invocacao", { cast: "2 PE (4° Grau)" }, "PV 25, CA 19, Mov 10,5m. FOR 12 / DES 16 / CON 10. Mordida [Complexa] 1,5m +5 (2d8+3 perfurante). Alcateia: +4 no acerto se outro shikigami estiver a 1,5m do mesmo alvo. Reflexos +5, Luta +5."),
      A("Invocação: Nue", 0, "invocacao", { cast: "3 PE (4° Grau)" }, "PV 25, CA 19, Mov 10,5m Voo. Rasante Elétrica [Complexa] 3m +5 (2d8+3 chocante). Alado; Montaria. Reflexos +5, Luta +5."),
      A("Invocação: Sapo", 0, "invocacao", { cast: "3 PE (4° Grau)" }, "PV 25, CA 18, Mov 9m. Segurar [Simples] 9m (Luta vs Atletismo → Agarrado). Arremessar [Complexa] (2d8+3 impacto, Reflexos/Caído). Fora de Risco [Reação] protege aliado a 4,5m."),
      A("Invocação: Grande Serpente", 0, "invocacao", { cast: "4 PE (4° Grau)" }, "PV 25, CA 19, Mov 10,5m. Entrelaçar [Simples] (Agarrado). Mordida [Complexa] 3m +5 (2d8+3 perfurante). Flexível (+4 acrobacia), Grande."),
      A("Invocação: Elefante Máximo", 0, "invocacao", { cast: "7 PE (3° Grau)" }, "PV 95, CA 22, Mov 6m. Golpe com Tromba [Simples] 3m +6 (2d8+4). Torrente de Água [Complexa] 9m (4d10, Fortitude, empurra 4,5m). Defesa por CON, Grande, Robustez."),
      A("Invocação: Cervo Circular", 0, "invocacao", { cast: "7 PE (2° Grau)" }, "PV 70, CA 17, Mov 6m. Cura Concentrada [Complexa] (4d8+5). Liberar Energia Reversa [Complexa] (3d6+5 em 3m). Fluxo Reverso (energia não afeta a 3m; +3 p/ resistir). Grande."),
      A("Invocação: Touro Perfurante", 0, "invocacao", { cast: "6 PE (2° Grau)" }, "PV 85, CA 17, Mov 16,5m. Investida Perfurante [Complexa] 1,5m +9 (3d8+7, +1d8 por 3m em linha reta). Movimento por Força, Grande."),
      A("Invocação: General Divino Mahoraga", 0, "invocacao", { cast: "18 PE (Grau Especial)" }, "PV 190, CA 26, Mov 9m. Golpe com Punho [Simples] 3m +9 (5d8+7). Espada da Exterminação [Complexa] 3m +9 (10d8+7 energia reversa/força). Regeneração [Complexa] (6d8+6). Adaptação Defensiva (resistência→imunidade ao tipo de dano, não ignorável). Adaptação Ofensiva (+5 acerto acumulativo). Burlar Defesas. Grande, Robustez."),
      A("Invocação: Cão Divino — Totalidade", 0, "invocacao", { cast: "3 PE (4° Grau)" }, "Obtido quando um Cão Divino morre. PV 35, CA 22, Mov 12m. Mordida [Complexa] +8 (3d8+6). Alcateia, Grande. Soma metade da vida, mod. Destreza na CA, +1,5m mov, +1 dado, dobro do mod. em ataque/dano/perícias."),
      A("Estoque das Sombras", 0, "passiva", {}, "Guarde até 5 espaços de item na sua sombra. Retirar é ação livre (1ª vez), depois ação bônus."),
      A("Ocultação Sombria", 1, "tecnica", { cast: "Ação Bônus", range: "4,5 Metros", target: "Uma Sombra", duration: "Variável" }, "Oculta-se numa sombra: indetectável e invisível, mas imóvel. Ao sair e atacar a criatura cuja sombra ocupava, ela fica desprevenida."),
      A("Passo Sombrio", 1, "tecnica", { cast: "Ação Bônus", range: "9 Metros", target: "Uma Sombra", duration: "Imediata" }, "Teleporta para a sombra de uma criatura não hostil a até 9m, sem causar ataques de oportunidade."),
      A("Fuga do Coelho", 2, "tecnica", { cast: "Reação", range: "Próprio", target: "Próprio", duration: "Imediata" }, "Ao ser alvo de um ataque, invoca vários coelhos que negam o ataque. Os coelhos se espalham e somem no começo do seu próximo turno."),
      A("Jardim Sombrio Quimérico", "dominio", "dominio", { duration: "Bônus de maestria" }, "Expansão Incompleta. Inunda a área com sombras fluidas, permitindo manipular múltiplos shikigamis e as sombras disponíveis. Com barreira improvisada, prende o alvo na sombra (forçando reforço de energia para não cair no abismo).")
    ]
  },

  {
    id: "fala-amaldicoada", name: "Fala Amaldiçoada", character: "Toge Inumaki",
    origin: "obra", element: "command", color: "#e879f9", kanji: "呪言",
    summary: "Técnica do clã Inumaki: reforça palavras com energia, transformando-as em comandos que compelem quem escuta.",
    basic: "Imbui palavras com energia. Quem não usa energia falha automaticamente no teste (exceto Restringidos). Criatura 4 níveis/ND abaixo falha automaticamente; 4 acima resiste com vantagem. Ao usar habilidade nível 3+, faça TR de Fortitude (CD padrão +3 por nível acima do 3) ou perde vida igual ao custo.",
    abilities: [
      A("Comando: Correr", 1, "tecnica", { cast: "Ação Comum", range: "9 Metros", target: "Criaturas à escolha", duration: "Imediata" }, "Criaturas voluntárias movem-se o deslocamento; involuntárias fazem TR de Vontade, movendo-se à força na falha."),
      A("Comando: Desorientar", 1, "tecnica", { cast: "Ação Bônus", range: "9 Metros", target: "Uma Criatura", duration: "Imediata" }, "TR de Astúcia: 2d8 psíquico (metade no sucesso). Falha = Desorientado."),
      A("Comando: Torcer", 1, "tecnica", { cast: "Ação Comum", range: "9 Metros", target: "Uma Criatura", duration: "Imediata" }, "TR de Fortitude: 4d8 + mod. de força (metade no sucesso)."),
      A("Comando: Explodir", 2, "tecnica", { cast: "Ação Comum", range: "9 Metros", target: "Uma Criatura", duration: "Imediata" }, "TR de Fortitude: 8d12 + mod. de força (metade). Criaturas a 1,5m fazem Reflexos (metade do dano na falha)."),
      A("Comando: Focar", 2, "tecnica", { cast: "Ação Bônus", range: "9 Metros", target: "Uma Criatura", duration: "Imediata" }, "Alvo recebe +5 nas próximas duas rolagens de perícia."),
      A("Comando: Sangrar", 2, "tecnica", { cast: "Ação Comum", range: "9 Metros", target: "Uma Criatura", duration: "Imediata" }, "TR de Fortitude: 5d12 cortante (metade). Falha = Sangramento (rodadas = bônus de maestria, 4d6, CD padrão)."),
      A("Comando: Resistir", 2, "tecnica", { cast: "Ação Comum", range: "9 Metros", target: "Uma Criatura", duration: "Concentração" }, "Alvo recebe 6 de redução de dano enquanto você mantém concentração."),
      A("Comando: Temer", 2, "tecnica", { cast: "Ação Bônus", range: "9 Metros", target: "Uma Criatura", duration: "Imediata" }, "TR de Vontade: sucesso = Abalado; falha = Amedrontado."),
      A("Comando: Levantar", 3, "tecnica", { cast: "Ação Comum", range: "9 Metros", target: "Uma Criatura", duration: "Imediata" }, "Estabiliza criatura caída/inconsciente e cura 10d8 + bônus de perícia."),
      A("Comando: Parar", 3, "tecnica", { cast: "Ação Comum", range: "9 Metros", target: "Uma Criatura", duration: "Imediata" }, "TR de Vontade: sucesso = Lento; falha = Imóvel e Incapacitado até o início do seu próximo turno."),
      A("Comando: Apagar", 4, "tecnica", { cast: "Ação Comum", range: "7,5 Metros", target: "Criaturas à escolha", duration: "Imediata" }, "Cada criatura faz TR de Vontade; falha = Inconsciente."),
      A("Comando: Obedecer", 5, "tecnica", { cast: "Ação Completa", range: "12 Metros", target: "Uma Criatura", duration: "Imediata" }, "TR de Vontade; falha = você controla a criatura no próximo turno dela.")
    ]
  },

  {
    id: "formacao-de-gelo", name: "Formação de Gelo", character: "Uraume",
    origin: "obra", element: "ice", color: "#38bdf8", kanji: "氷凝呪法",
    summary: "Técnica inata de Uraume: cria e manipula gelo mentalmente, de pequenas formações a quantidades excessivas.",
    basic: "Reduz a temperatura a níveis extremos, criando e levitando gelo. Congelamento tem 3 etapas: Leve (Desprevenido, Lento), Médio (+ desvantagem em testes físicos), Total (Imóvel, Incapacitado, falha física automática; ataque vira crítico + consequência extrema). Progride de etapa em etapa até quebrar/derreter.",
    abilities: [
      A("Criação de Gelo", 0, "tecnica", { cast: "Variável", range: "9 Metros", duration: "Imediata" }, "Cria gelo: formações, objetos, estruturas, congela superfícies/líquidos. Ação e limites a critério do mestre."),
      A("Espeto de Gelo", 0, "tecnica", { cast: "Ação Comum", range: "9 Metros", target: "Uma Criatura", duration: "Imediata" }, "Ataque de técnica (Feitiçaria/Pontaria); 1d10 perfurante no acerto."),
      A("Brisa Gelada", 1, "tecnica", { cast: "Ação Comum", range: "12 Metros", target: "Uma Criatura", duration: "Imediata" }, "TR de Fortitude: 3d8 + mod. congelante (metade). Falha = desvantagem no próximo teste físico."),
      A("Revestimento de Gelo", 1, "tecnica", { cast: "Ação Comum", range: "Toque", target: "Arma ou Armadura", duration: "Sustentada" }, "Arma: +2d8 congelante. Armadura: +4 RD (exceto queimante). 1 PE/rodada."),
      A("Congelamento", 2, "tecnica", { cast: "Ação Comum", range: "3 Metros", target: "Uma Criatura", duration: "Imediata" }, "TR de Fortitude: 4d12 + mod. congelante (metade). Falha = condição Congelamento ou +1 etapa."),
      A("Estaca Explosiva", 2, "tecnica", { cast: "Ação Comum", range: "12 Metros", target: "Uma Criatura", duration: "Imediata" }, "Ataque (Feitiçaria/Pontaria): 5d12 + mod. perfurante. Explode: criaturas a 3m fazem Reflexos, 7d12 congelante (metade)."),
      A("Avalanche", 3, "tecnica", { cast: "Ação Comum", range: "18 Metros", area: "3 Metros (esfera)", duration: "Imediata" }, "TR de Fortitude (+1 etapa de congelamento na falha), depois Reflexos: 10d6 + perícia congelante (metade)."),
      A("Calmaria da Geada", 4, "tecnica", { cast: "Ação Comum", area: "Cone de 9 Metros", duration: "Imediata" }, "TR de Fortitude: 12d8 + dobro do bônus de perícia congelante (metade). +1 etapa de congelamento (2 se falhar)."),
      A("Empalamento Devastador", 4, "tecnica", { cast: "Ação Comum", range: "18 Metros", target: "Uma Criatura", duration: "Imediata" }, "Ataque (Feitiçaria/Pontaria): 20d10 + dobro do bônus de perícia perfurante. Acerto → Fortitude ou Ferida Interna."),
      A("Toque Congelante", 4, "tecnica", { cast: "Ação Comum", range: "Toque", target: "Uma Criatura", duration: "Imediata" }, "TR de Fortitude: sucesso = 2 etapas de congelamento; falha = 3 etapas + 8d10 + dobro do bônus de perícia congelante.")
    ]
  },

  {
    id: "ilimitado", name: "Ilimitado", character: "Satoru Gojo",
    origin: "obra", element: "limitless", color: "#7c3aed", kanji: "無下限呪術",
    summary: "Técnica herdada do clã Gojo que traz o conceito de Infinito à realidade, manipulando e distorcendo o espaço. Potencializada pelos Seis Olhos.",
    basic: "O Infinito é o estado neutro (parar). Evolui: níveis 1-4 +2 CA (1 PE/rodada para dobrar); 5-8 +4 CA (2 PE → 6) e 4 RD; 9-12 +8 CA (2 PE → 10) e 8 RD; 13-16 +10 CA (3 PE → 12) e 12 RD; 17+ permanente +20 CA e 20 RD. Seis Olhos (opcional): imune a Cego/Desprevenido, ignora escuridão, +nível em Feitiçaria/Percepção; reduz gasto de energia pela metade do bônus de maestria (todo o bônus a partir do nível 10); ação 'Ler Técnica'.",
    abilities: [
      A("Azul: Atração", 1, "tecnica", { cast: "Ação Comum", range: "12 Metros", target: "Uma Criatura", duration: "Imediata" }, "TR de Fortitude: 3d8 + mod. de força (metade). Falha = puxada 6m na sua direção."),
      A("Movimento Imediato", 1, "tecnica", { cast: "Ação Bônus", range: "9 Metros", target: "Espaço Desocupado", duration: "Imediata" }, "Move-se imediatamente para espaço desocupado a até 9m, sem ataques de oportunidade."),
      A("Azul: Atração Constante", 1, "tecnica", { cast: "Ação Bônus", range: "Próprio", target: "Próprio", duration: "Sustentada" }, "Golpes desarmados causam +2d6 de força. 1 PE/turno após o primeiro."),
      A("Amplificação do Infinito", 1, "tecnica", { cast: "Reação", range: "Próprio", target: "Próprio", duration: "Imediata" }, "Reação a ser atacado: dobra o bônus de CA e RD do Infinito até o fim do turno. Custo +1 PE conforme o Infinito cresce."),
      A("Voar", 1, "passiva", {}, "9m de movimento de voo, podendo parar no ar. Energia máxima −2."),
      A("Azul: Compressão", 2, "tecnica", { cast: "Ação Comum", range: "12 Metros", target: "Uma Criatura", duration: "Imediata" }, "TR de Fortitude: 10d10 + mod. de força (metade na FALHA)."),
      A("Azul: Colisão", 2, "tecnica", { cast: "Ação Comum", range: "9 Metros", target: "Duas Criaturas", duration: "Imediata" }, "Ambas fazem Fortitude: 5d12 + mod. de força e são puxadas uma à outra. Colisão: +1d10 por categoria de tamanho envolvida."),
      A("Desvio Imediato", 2, "tecnica", { cast: "Reação", range: "Próprio", target: "Próprio", duration: "Imediata" }, "Reação a ataque corpo-a-corpo: desvia para ponto a 3m e nega o ataque."),
      A("Ponto de Atração", 3, "tecnica", { cast: "Ação Comum", range: "12 Metros", target: "Um Ponto", area: "4,5 Metros (esfera)", duration: "Sustentada" }, "TR de Fortitude: 8d6 + perícia (metade). Falha = puxada ao centro, Imóvel 1 rodada. 3 PE/rodada. Área = terreno difícil e Lento."),
      A("Teleporte de Longa Distância", 3, "tecnica", { cast: "Ação Comum", duration: "Imediata" }, "Teleporta-se para local conhecido e já visitado, levando criaturas/objetos que tocar."),
      A("Vermelho: Repulsão", 3, "tecnica", { cast: "Ação Comum", range: "18 Metros", target: "Uma Criatura", duration: "Imediata" }, "TR de Fortitude: 20d8 + perícia de força (metade). Falha = empurra 12m (6m no sucesso). [Requer Energia Reversa]"),
      A("Azul: Implosão Absoluta", 4, "tecnica", { cast: "Ação Comum", range: "9 Metros", target: "Uma Criatura", duration: "Imediata" }, "TR de Fortitude: 24d10 (metade). Sucesso = enjoado e lento; falha = + perde braços ou pernas (consequências)."),
      A("Criação de Imagens", 4, "tecnica", { cast: "Ação Comum", range: "Próprio", target: "Próprio", duration: "Imediata" }, "Cria 6 imagens. Ataque contra você: TR de Astúcia ou acerta uma imagem (anulado). Ao atacar com ≥1 imagem: vantagem +4 por imagem extra."),
      A("Disparo Carmesim", 4, "tecnica", { cast: "Ação Comum", range: "30 Metros", target: "Uma Criatura", duration: "Imediata" }, "TR de Reflexos: 24d10 + dobro do bônus de perícia de força (metade). Falha = empurra 18m (9m no sucesso)."),
      A("Empurrar", 4, "tecnica", { cast: "Ação Comum", range: "12 Metros", target: "Uma Criatura", duration: "Imediata" }, "TR de Fortitude: 16d8 + dobro do bônus de perícia de força (metade). Empurra até 30m, +5d8 por obstáculo quebrado. No fim, Fortitude (Atordoado na falha / Caído+Desorientado no sucesso)."),
      A("Vermelho Controlado", 4, "tecnica", { cast: "Ação Comum", range: "18 Metros", target: "Uma Criatura", duration: "Imediata" }, "TR de Fortitude: 16d10 + dobro do bônus de perícia de força (metade). Mantém o vermelho controlado (até 9m) e pode explodi-lo (ação livre): empurra 9m; se entrar no seu alcance, reação para ataque corpo-a-corpo com vantagem e crítico garantido."),
      A("Vazio Roxo", 5, "tecnica", { cast: "Ação Comum", area: "Linha de 18 Metros à frente", duration: "Imediata" }, "Funde azul e vermelho criando massa imaginária. Esfera roxa em linha de 18m × 4,5m. Objetos apagados; criaturas fazem Fortitude: 40d12 + dobro do nível e bônus de perícia de força; PV a 0 = apagada da existência. Ignora imunidade e qualquer redução de dano."),
      A("Vazio Roxo Irrestrito", "max", "maxima", { cast: "Ação Comum", range: "9 Metros", duration: "Imediata" }, "Técnica Máxima. Cria azul e vermelho remotamente, combinando-os num ponto a 9m e explodindo em esfera de 50m. Todos (incl. você) fazem Fortitude com desvantagem: 70d8 + triplo do nível e bônus de perícia de força (metade). Ignora imunidade/redução. Você recebe 1/4 do dano. (Técnica Cuidadosa não se aplica.)"),
      A("Vazio Imensurável", "dominio", "dominio", { area: "9 Metros (esfera)", duration: "Bônus de maestria" }, "Expansão de Domínio (requer Seis Olhos). Criatura (que não seja você nem alguém te tocando) recebe Atordoado e Paralisado. Quem começa o turno faz TR de Astúcia (CD +5 a cada repetição); falha = atributos mentais a 0 e 50d10 psíquico por turno. Efeitos persistem por dias após a expansão.")
    ]
  },

  {
    id: "love-rendezvous", name: "Love Rendezvous", character: "Kirara Hoshi",
    origin: "obra", element: "star", color: "#f472b6", kanji: "恋愛禁止",
    summary: "Técnica de Kirara: marca energia amaldiçoada com estrelas do Cruzeiro do Sul, limitando o movimento dos marcados.",
    basic: "Marca energia com 5 estrelas (Imai, Acrux, Mimosa, Ginan, Gracrux) via contato físico. Quem é marcado deve seguir a ordem Imai → Acrux → Mimosa → Ginan → Gracrux ao se aproximar de outra estrela; mover-se fora de ordem causa atração inescapável entre marcas iguais (quem tem maior liberação puxa o outro). As duas habilidades iniciais são fixas.",
    abilities: [
      A("Marcar Energia", 0, "tecnica", { cast: "Variável", target: "Energia Amaldiçoada", duration: "—" }, "Em contato, marca energia com uma das 5 estrelas (2 como ação comum, 1 como ação bônus). Remover é ação livre; dura até desativar."),
      A("Imbuir Objeto", 0, "tecnica", { cast: "Variável", range: "Toque", target: "Objetos", duration: "Imediata" }, "Imbui objetos (3 em ação comum, 2 bônus, 1 livre), tornando-os alvos válidos; herdam a estrela da sua energia. Use a tabela 'Dano de Fontes Variadas' para o dano."),
      A("Marcação Rápida", 0, "passiva", {}, "Pode usar Marcar Energia como uma reação."),
      A("Agilidade com Estrelas", 1, "passiva", {}, "Marca +1 energia (3 como ação comum, 2 bônus). Energia máxima −2."),
      A("Marcas Ocultas", 1, "tecnica", {}, "A estrela marcada fica escrita no corpo do alvo; ele precisa de uma ação bônus para descobrir qual é. Energia máxima −2.")
    ]
  },

  {
    id: "manipulacao-de-fantoches", name: "Manipulação de Fantoches", character: "Kokichi Muta (Mechamaru)",
    origin: "obra", element: "puppet", color: "#94a3b8", kanji: "傀儡操術",
    summary: "Técnica de Kokichi: controla remotamente corpos amaldiçoados (fantoches). Impulsionada por sua restrição congênita.",
    basic: "Restrição Congênita: atributos físicos limitados a 6 (desvantagem nessas perícias), mentais +4 (limite 30), energia máxima × 1,5. Durante missões você controla um Fantoche Definitivo (origem própria, ligado ao mestre, imune a veneno/alma, recebe modificações de combate como habilidades de técnica).",
    abilities: [
      A("Modo de Lâmina", 0, "tecnica", { cast: "Ação Bônus", range: "Próprio", target: "Próprio", duration: "Ilimitada" }, "Braço vira forma ofensiva com lâminas: ataques desarmados causam 2d4 cortante."),
      A("Escudo Definitivo", 1, "tecnica", { cast: "Ação Bônus", range: "Próprio", target: "Próprio", duration: "Sustentada (1 PE/rodada)" }, "+3 CA; reação a ataque corpo-a-corpo coloca escudo espinhento (2d8 perfurante no atacante)."),
      A("Giro Definitivo", 1, "tecnica", { cast: "Ação Comum", range: "9 Metros", target: "Uma Criatura", duration: "Imediata" }, "Requer Modo de Lâmina. Avança como broca; TR de Reflexos: 4d8 perfurante (metade)."),
      A("Impulso", 1, "tecnica", { cast: "Ação Bônus", duration: "Imediata" }, "Move-se até 9m sem ataques de oportunidade."),
      A("Ultra Canhão: Disperso", 2, "tecnica", { cast: "Ação Comum", area: "Linha de 6 Metros", duration: "Imediata" }, "TR de Reflexos: 8d6 de força (metade)."),
      A("Ultra Canhão: Focado", 2, "tecnica", { cast: "Ação Comum", range: "12 Metros", target: "Uma Criatura", duration: "Imediata" }, "TR de Reflexos: 8d12 de força (metade)."),
      A("Modo: Albatroz", 3, "tecnica", { cast: "Ação Bônus", range: "Próprio", target: "Próprio", duration: "Sustentada (2 PE/rodada)" }, "Canhão na mandíbula: ataques como Canhão de Mão com 2 níveis de dano acima (Pontaria ou Feitiçaria)."),
      A("Canhão Definitivo", 4, "tecnica", { cast: "Ação Comum", range: "18 Metros", target: "Uma Criatura", duration: "Imediata" }, "Requer Modo: Albatroz. TR de Reflexos: 24d10 de força (metade). Desorientado por 1 rodada.")
    ]
  },

  {
    id: "manipulacao-de-maldicoes", name: "Manipulação de Maldições", character: "Suguru Geto",
    origin: "obra", element: "summon", color: "#10b981", kanji: "呪霊操術",
    summary: "Técnica de Geto: absorve e controla maldições derrotadas, manipulando-as de diversas formas. Ideal para Controladores.",
    basic: "Toda maldição derrotada (que você feriu) vira esfera negra absorvível como invocação (converta a ficha de inimigo em invocação). Se for dois graus superior, absorve livremente (em combate, TR de Vontade). Pode trocar uma habilidade por +1 de máximo de invocações. Pode usar habilidades das técnicas das maldições absorvidas pagando custo equivalente.",
    abilities: [
      A("Invocação Emergencial", 0, "tecnica", { cast: "Reação", range: "Próprio", target: "Próprio", duration: "Imediata" }, "Ao ser atacado, invoca uma maldição para proteger: paga metade do custo e reduz o dano em 5 × custo pago. Pode rearmazenar ou manter (pagando o resto)."),
      A("Invocação Explosiva", 0, "tecnica", { cast: "Ação Completa", duration: "Imediata" }, "Invoca 1 + metade do bônus de maestria maldições, cada uma com uma ação complexa imediata. Custo = soma dos custos."),
      A("Invocação Rápida", 0, "tecnica", { cast: "Ação Comum", duration: "Imediata" }, "Invoca seu máximo de invocações em espaços a até 9m. Custo = soma dos custos."),
      A("Uzumaki", "max", "maxima", { cast: "Ação Completa", range: "36 Metros", target: "Uma Criatura", duration: "Imediata" }, "Técnica Máxima. Combina/condensa maldições num espírito espiral. TR de Reflexos (metade). Base 10d10, +2d10 por maldição (+2d10 extra por grau acima do 4°). Maldição de 1° grau ou superior com técnica tem a técnica extraída (1 uso). Maldições usadas são perdidas.")
    ]
  },

  {
    id: "passaros-negros", name: "Manipulação de Pássaros Negros", character: "Mei Mei",
    origin: "obra", element: "bird", color: "#475569", kanji: "黒鳥操術",
    summary: "Técnica de Mei Mei: imbui corvos com energia, controlando-os à vontade. Complementar e versátil.",
    basic: "Imbui corvos (obedientes). Inicia a missão com Xd2 + bônus de maestria corvos (X = bônus de maestria). Corvos têm 12 CA e 5 PV cada.",
    abilities: [
      A("Conexão Telepática", 0, "tecnica", { cast: "Ação Bônus", range: "9 Metros", target: "Pássaros", duration: "Ilimitada" }, "Conecta-se a pássaros: fica Cego mas vê pelos olhos deles e os controla (até 100m). Encerra como ação livre."),
      A("Rasante Energético", 1, "tecnica", { cast: "Ação Comum", range: "12 Metros", target: "Uma Criatura", duration: "Imediata" }, "Até 4 pássaros (mín 1): 1d8 de força por pássaro + mod. TR de Reflexos (metade)."),
      A("Nuvem de Corvos", 1, "tecnica", { cast: "Ação Comum", range: "12 Metros", target: "Um Aliado", duration: "Variável" }, "Corvos circundam aliado: +1 CA por corvo. Dura até cancelar (ação livre)."),
      A("Avanço Coletivo", 2, "tecnica", { cast: "Ação Comum", range: "18 Metros", target: "Uma Criatura", duration: "Imediata" }, "Até 6 pássaros: 2d8 de força por pássaro + mod., e desprevenido. TR de Reflexos (metade + evita condição)."),
      A("Sacrifício Defensivo", 2, "tecnica", { cast: "Reação", range: "Próprio", target: "Próprio", duration: "Imediata" }, "Ao ser atacado, sacrifica pássaros próximos: −10 de dano por pássaro (mortos)."),
      A("Festim dos Corvos", 3, "tecnica", { cast: "Ação Comum", range: "18 Metros", target: "Uma Criatura", duration: "Variável" }, "Até 8 pássaros: 3d8 de força por pássaro + perícia. TR de Fortitude (metade); repete todo turno seu. Dura até pássaros morrerem ou cancelar."),
      A("Descarga Devastadora", 4, "tecnica", { cast: "Ação Comum", range: "18 Metros", target: "Uma Criatura", duration: "Imediata" }, "Até 10 pássaros: 3d10 de força por pássaro + dobro da perícia, desprevenido e desorientado. TR de Reflexos (metade). Cada pássaro tem 50% de morrer."),
      A("Ataque do Corvo Kamikaze", 5, "tecnica", { cast: "Ação Comum", range: "24 Metros", target: "Uma Criatura", duration: "Imediata" }, "Até 10 pássaros: 4d12 de força por pássaro + dobro do nível e perícia, desprevenido e desorientado. TR de Reflexos (metade). Todos os pássaros morrem. Com ≥6 pássaros: Atordoado na falha.")
    ]
  },

  {
    id: "manipulacao-sanguinea", name: "Manipulação Sanguínea", character: "Noritoshi Kamo",
    origin: "obra", element: "blood", color: "#b91c1c", kanji: "赤血操術",
    summary: "Técnica herdada do clã Kamo: manipula o próprio sangue (interno e externo), moldando-o como material para ataques.",
    basic: "Manipula o próprio sangue, dentro ou fora do corpo, usando-o como matéria para ataques e técnicas.",
    abilities: [
      A("Bolsas de Sangue", 0, "passiva", {}, "Em descanso curto cria bolsas de sangue (metade do bônus de maestria); em descanso longo, o bônus de maestria. Usadas em habilidades."),
      A("Cobrir com Sangue", 0, "tecnica", { cast: "Ação Bônus", range: "Próprio", target: "Arma ou Projétil", duration: "Imediata" }, "Com sangue (dano recebido ou bolsa): próximo ataque com a arma/projétil +1d8."),
      A("Fluxo Contido", 0, "passiva", {}, "Vantagem em testes de morte e imunidade a Sangramento."),
      A("Flecha de Sangue", 1, "tecnica", { cast: "Reação", range: "Próprio", target: "Um Projétil", duration: "Imediata" }, "Em ataque à distância, cobre o projétil: +3d6. Se errar, rola de novo e fica com o melhor."),
      A("Restrição Carmesim", 1, "tecnica", { cast: "Ação Comum", range: "12 Metros", target: "Uma Criatura", duration: "Imediata" }, "Rede de sangue; TR de Fortitude: falha = Imóvel, sucesso = Enredada. Repete no início do turno."),
      A("Fluxo das Escamas Vermelhos", 2, "tecnica", { cast: "Ação Bônus", range: "Próprio", target: "Próprio", duration: "Variável" }, "+2 FOR e DES, +3m movimento, +2 Reflexos. 1 PE/turno após o primeiro."),
      A("Sangue Perfurante", 2, "tecnica", { cast: "Ação Comum", range: "24 Metros", target: "Uma Criatura", duration: "Imediata" }, "Requer <¾ de vida ou bolsa (1 a cada 2 usos). TR de Reflexos: 10d12 + mod. perfurante (metade)."),
      A("Convergência", 3, "tecnica", { cast: "Ação Comum", range: "18 Metros", target: "Uma Criatura", duration: "Imediata" }, "Requer <½ vida ou bolsa. TR de Reflexos: 20d8 + perícia perfurante (metade)."),
      A("Exorcismo Cortante", 3, "tecnica", { cast: "Ação Comum", range: "18 Metros", target: "Uma Criatura", duration: "Imediata" }, "Requer <½ vida ou bolsa. TR de Reflexos: 10d8 + perícia cortante (metade). Fortitude ou Sangramento (4d8, CD padrão) até suceder 2×.")
    ]
  },

  {
    id: "manipulacao-sanguinea-choso", name: "Manipulação Sanguínea (Choso)", character: "Choso",
    origin: "obra", element: "blood", color: "#7f1d1d", kanji: "赤血操術",
    summary: "Versão de Choso (Feto Amaldiçoado): cria sangue a partir da energia, sem se preocupar com a falta dele. Requer origem Feto Amaldiçoado.",
    basic: "Manipula o próprio sangue e cria sangue da energia (falta de sangue não é preocupação).",
    abilities: [
      A("Convergência", 0, "tecnica", { cast: "Variável", duration: "Imediata" }, "Cria orbes de sangue a até 3m (3 em ação completa, 2 comum, 1 bônus). Move orbes até 9m como ação livre."),
      A("Conversão de Sangue", 0, "passiva", {}, "Imune a Sangramento; soma mod. de Constituição em testes de morte."),
      A("Sangue Venenoso", 0, "passiva", {}, "Ao ser atingido corpo-a-corpo, atacante recebe dano venenoso = mod. de técnica. Resistente a veneno; pode causar veneno em ataques perfurantes."),
      A("Corpo Livre", 1, "tecnica", { cast: "Ação Bônus", range: "Próprio", target: "Próprio", duration: "Sustentada" }, "+3m de alcance corpo-a-corpo. 1 PE/rodada."),
      A("Correção de Trajetória", 1, "passiva", {}, "Ao errar ataque de técnica, reação para rolar de novo (fica com o novo). Energia máxima −2."),
      A("Disparar Sangue", 1, "tecnica", { cast: "Ação Comum", range: "9 Metros", target: "Uma Criatura", duration: "Imediata" }, "Usa um orbe; ataque com Pontaria: 4d8 + mod. perfurante."),
      A("Punhos Sangrentos", 1, "tecnica", { cast: "Ação Bônus", range: "Próprio", target: "Próprio", duration: "4 Turnos" }, "Ataques desarmados causam +1 dado de dano."),
      A("Endurecer Sangue", 2, "tecnica", { cast: "Reação", range: "Próprio", target: "Próprio", duration: "Imediata" }, "Anula o dano físico de um ataque (reduz a 0) e recebe +5 RD física até o fim da rodada."),
      A("Fluxo das Escamas Vermelhas", 2, "tecnica", { cast: "Ação Bônus", range: "Próprio", target: "Próprio", duration: "Sustentada" }, "+2 FOR e DES, +3m movimento, +2 Reflexos. 1 PE/turno após o primeiro."),
      A("Gume de Sangue", 2, "tecnica", { cast: "Ação Bônus", range: "Próprio", target: "Próprio", duration: "Concentração" }, "Adaga de sangue (Fineza, Leve, Marcial, crít 18/x3, 4d6 cortante, maestria). Dura enquanto concentrar."),
      A("Sangue Perfurante", 2, "tecnica", { cast: "Ação Comum", range: "18 Metros", target: "Uma Criatura", duration: "Imediata" }, "Usa um orbe; ataque com Pontaria: 12d12 + mod. perfurante."),
      A("Exorcismo Cortante: Disco", 3, "tecnica", { cast: "Ação Comum", range: "18 Metros", target: "Uma Criatura", duration: "Imediata" }, "TR de Reflexos: 20d8 + perícia cortante (metade)."),
      A("Supernova", 3, "tecnica", { cast: "Ação Comum", area: "3 Metros", target: "Três Orbes de Sangue", duration: "Imediata" }, "Detona orbes; TR de Reflexos: 18d6 + perícia perfurante (metade)."),
      A("Exorcismo Cortante: Correnteza", 4, "tecnica", { cast: "Ação Comum", duration: "Imediata" }, "Linha de 15m × 3m. TR de Reflexos: 20d8 + dobro do bônus de perícia cortante (metade)."),
      A("Meteorito de Sangue", 4, "tecnica", { cast: "Ação Comum", range: "9 Metros", target: "Uma Criatura", duration: "Imediata" }, "TR de Fortitude: 18d10 + dobro do bônus de perícia perfurante (metade). Falha = Ferida Interna (base CD 20)."),
      A("Fluxo das Escamas Vermelhas: Empilhar", 2, "tecnica", { cast: "Ação Bônus", range: "Próprio", target: "Próprio", duration: "Sustentada" }, "Liberação Máxima: +2 FOR e DES, +4,5m movimento, +2 Reflexos/Fortitude/ataque, +2 CA. 1 PE/turno após o primeiro.")
    ]
  },

  {
    id: "milagres", name: "Milagres", character: "Haruta Shigemo",
    origin: "obra", element: "luck", color: "#fbbf24", kanji: "奇跡",
    summary: "Técnica de Shigemo: armazena pequenos milagres do dia-a-dia e os libera como sorte nos momentos certos.",
    basic: "Ao ver um pequeno milagre (ex.: relógio com dígitos iguais), ele é apagado da memória e armazenado. Você tem 1 + bônus de maestria Milagres, recuperados em descanso longo. Visíveis como marcas sob os olhos.",
    abilities: [
      A("Milagre da Sorte", 0, "passiva", {}, "Recebe o talento 'Favorecido pela Sorte'."),
      A("Por Pouco", 1, "tecnica", { cast: "Reação", range: "Próprio", target: "Próprio", duration: "Imediata" }, "Gaste 1 milagre para evitar ser acertado por um ataque."),
      A("Sucesso Milagroso", 2, "tecnica", { cast: "Reação", range: "Próprio", target: "Próprio", duration: "Imediata" }, "Gaste 2 milagres para transformar o próximo dado rolado no valor máximo."),
      A("Coincidência Forçada", 3, "tecnica", { cast: "Ação Completa", range: "Próprio", target: "Próprio", duration: "Imediata" }, "Um pequeno milagre ocorre, concedendo 2 milagres (descreva algo inesperado que o personagem esquecerá)."),
      A("Milagre Inacreditável", 4, "tecnica", { cast: "Reação", range: "Próprio", target: "Próprio", duration: "Imediata" }, "Gaste 5 milagres para evitar a morte/debilitação em situação desastrosa (descreva o milagre com o mestre)."),
      A("Milagroso", 5, "passiva", {}, "Energia máxima −10, mas +3 milagres por descanso longo.")
    ]
  },

  {
    id: "nulificacao", name: "Nulificação de Técnicas", character: "Anjo (Hana Kurusu)",
    origin: "obra", element: "light", color: "#fde68a", kanji: "術式反転光",
    summary: "Técnica do Anjo: anula jujutsu — técnicas, selos, barreiras — com luz purificadora. Antítese da energia amaldiçoada.",
    basic: "Anula técnicas, selos, barreiras e outras formas de jujutsu com luz purificadora (cruzes afiadas). Passa livremente por barreiras/cortinas; recebe auréola e asas (voo com movimento padrão).",
    abilities: [
      A("Criar Luz", 0, "tecnica", { cast: "Variável", range: "9 Metros", duration: "10 Minutos" }, "Cria luz (ilumina, vira objetos pequenos/instrumentos/orbes), fixa ou flutuante seguindo alguém."),
      A("Flecha Radiante", 0, "tecnica", { cast: "Ação Comum", range: "9 Metros", target: "Uma Maldição", duration: "Imediata" }, "Ataque vs CA; 1d10 radiante."),
      A("Graciosidade Angelical", 0, "passiva", {}, "+3m de voo; vantagem em Persuasão ou Performance (à escolha)."),
      A("Proteção Divina", 0, "tecnica", { cast: "Ação Comum", range: "9 Metros", target: "3 Criaturas", duration: "3 Turnos, Concentração" }, "Criaturas protegidas somam 1d4 em TRs contra energia amaldiçoada."),
      A("Amarras Sagradas", 1, "tecnica", { cast: "Ação Comum", range: "9 Metros", target: "Uma Maldição", duration: "Variável" }, "TR de Fortitude: 2d10 radiante; falha = Agarrado (1d10/turno). Fortitude no fim do turno para escapar."),
      A("Arma Celeste", 1, "tecnica", { cast: "Ação Comum", range: "Toque", target: "Uma Arma", duration: "Sustentada" }, "+1d10 radiante contra maldições. 1 PE/rodada."),
      A("Armadura Sacra", 1, "passiva", {}, "RD contra dano de energia amaldiçoada = mod. de técnica. Energia máxima −2."),
      A("Rejeitar o Pecado", 1, "passiva", {}, "+2 em TRs contra energia amaldiçoada (+1 nos níveis 10 e 20). Energia máxima −2."),
      A("Véu Abençoado", 1, "tecnica", { cast: "Ação Comum", range: "9 Metros", target: "2 Criaturas", duration: "Imediata" }, "2d10 + mod. de técnica em PV temporários para duas criaturas."),
      A("Cruz Celeste", 2, "tecnica", { cast: "Ação Comum", range: "12 Metros", target: "Uma Maldição", duration: "Imediata" }, "TR de Reflexos: 6d12 + mod. radiante (metade). Falha = Amedrontado."),
      A("Guarda de Querubins", 2, "tecnica", { cast: "Ação Comum", duration: "Sustentada" }, "4 querubins divididos entre aliados a 9m: cada um dá +2 CA e 2 RD. 1 PE/rodada."),
      A("Purificar", 2, "tecnica", { cast: "Ação Comum", range: "Toque", target: "Uma Criatura", duration: "Imediata" }, "Remove uma condição causada por energia amaldiçoada."),
      A("Dissipar o Maldito", 3, "tecnica", { cast: "Ação Completa", range: "9 Metros", area: "9 Metros", duration: "Imediata" }, "Dissipa/destrói barreiras, cortinas e habilidades sustentadas na área. Expansão de domínio fica vulnerável por 1 rodada."),
      A("Explosão Luminosa", 3, "tecnica", { cast: "Ação Comum", range: "9 Metros", area: "4,5 Metros", duration: "Imediata" }, "Maldições fazem Fortitude: 9d6 + perícia radiante (metade). Falha = Cego 2 rodadas."),
      A("O Som da Salvação", 3, "tecnica", { cast: "Ação Comum", area: "4,5 Metros", duration: "Imediata" }, "Aliados recebem 8d8 + perícia em PV temporários e somam o mod. principal nas 3 próximas rolagens."),
      A("Melodia da Purificação", 4, "tecnica", { cast: "Ação Comum", range: "9 Metros", area: "4,5 Metros", duration: "Imediata" }, "Maldições fazem Fortitude: 10d8 + dobro do bônus de perícia radiante (metade). Falha = Fragilizado e Exposto 2 rodadas."),
      A("O Peso Avassalador do Pecado", 4, "tecnica", { cast: "Ação Comum", range: "12 Metros", target: "Uma Maldição", duration: "Imediata" }, "TR de Vontade: sucesso = Amedrontado e Desorientado; falha = + Fragilizado e Paralisado (2 rodadas)."),
      A("Escada de Jacó", 5, "tecnica", { cast: "Ação Completa", range: "30 Metros", area: "18 Metros", duration: "Imediata" }, "Cilindro de 18m extingue energia: estruturas dissipadas, objetos anulados, condições extintas. Maldição faz Fortitude com desvantagem: 32d10 + dobro do nível e perícia radiante (ignora resistência/RD) (metade)."),
      A("Jardim de Éden", 5, "tecnica", { cast: "Ação Comum", range: "12 Metros", area: "7,5 Metros", duration: "Sustentada" }, "Recinto onde energia é rejeitada (maldições não entram; nenhuma habilidade de energia funciona; ferramentas viram mundanas). Maldição forçada a entrar: Fortitude, 30d12 + dobro do nível e perícia radiante. Terreno difícil. 5 PE/rodada."),
      A("Liberação Máxima: Escada de Jacó", 5, "tecnica", { cast: "Ação Completa", range: "30 Metros", area: "18 Metros", duration: "Imediata" }, "Como Escada de Jacó, mas com querubins e Fortitude com desvantagem −10: 32d12 + dobro do nível e perícia radiante (ignora resistência/RD). Alvo perde 3d12+5 PE.")
    ]
  },

  {
    id: "plantas-do-desastre", name: "Plantas do Desastre", character: "Hanami",
    origin: "obra", element: "plant", color: "#65a30d", kanji: "災花",
    summary: "Técnica da maldição Hanami: forma e controla flora amaldiçoada de tamanhos, formatos e fisiologias variados.",
    basic: "Forma e controla flora amaldiçoada (física ou telepaticamente), de pequenas flores a grandes raízes.",
    abilities: [
      A("Absorção Vital", 0, "passiva", {}, "Em descanso onde há plantas: +metade do bônus de maestria (curto) ou bônus de maestria (longo) em PE temporários. 1×/descanso, ação comum para recuperar PE = bônus de maestria."),
      A("Criar Plantas", 0, "tecnica", { cast: "Variável", range: "9 Metros", duration: "Imediata" }, "Cria plantas de tamanho/formato à escolha; controla telepaticamente."),
      A("Disparo de Ramo", 1, "tecnica", { cast: "Ação Comum", range: "12 Metros", target: "Uma Criatura", duration: "Imediata" }, "Ataque (Feitiçaria/Pontaria): 5d8 + mod. perfurante."),
      A("Revestimento de Espinhos", 1, "tecnica", { cast: "Ação Comum", range: "3 Metros", target: "Um Equipamento", duration: "Sustentada" }, "Arma: +1d10 perfurante. Armadura: atacante corpo-a-corpo recebe 2d6 perfurante. 1 PE/rodada."),
      A("Bolas de Madeira", 2, "tecnica", { cast: "Variável", range: "9 Metros", duration: "Imediata" }, "3 (completa) / 2 (comum) / 1 (bônus) bolas: TR de Reflexos: 4d12 + mod. de impacto cada (metade)."),
      A("Prisão de Raízes", 2, "tecnica", { cast: "Ação Comum", range: "12 Metros", target: "Uma Criatura", duration: "Imediata" }, "TR de Fortitude: 6d12 + mod. perfurante (metade). Falha = Agarrado."),
      A("Brotos Malditos", 3, "tecnica", { cast: "Ação Comum", range: "12 Metros", target: "Duas Criaturas", duration: "Imediata" }, "TR de Reflexos; falha = broto fixado: perde 1d8 de vida por PE gasto. Remover = ação comum (completa se usou energia)."),
      A("Campo Florido", 3, "tecnica", { cast: "Ação Comum", range: "18 Metros", area: "6 Metros (esfera)", duration: "Sustentada" }, "Ação agressiva na área exige TR de Vontade; falha = pacificado (perde a ação). 2 PE/rodada."),
      A("Bonecos de Madeira", 4, "tecnica", { cast: "Variável", range: "9 Metros", duration: "Imediata" }, "4 (completa) / 3 (comum) / 2 (bônus) bonecos (ficha: PV 100, CA 30, FOR 20; Atacar +25, 2d10+10 impacto, 3 ações)."),
      A("Emergência das Raízes", 4, "tecnica", { cast: "Ação Comum", area: "Cone de 9 Metros", duration: "Imediata" }, "TR de Reflexos: 15d8 + dobro do bônus de perícia perfurante (metade). Falha = Imóvel (Acrobacia/Atletismo para escapar).")
    ]
  },

  {
    id: "projecao", name: "Projeção", character: "Naobito Zenin",
    origin: "obra", element: "speed", color: "#fb923c", kanji: "投射呪法",
    summary: "Técnica herdada do clã Zenin: divide um segundo em 24 quadros, gerando velocidade antinatural. Tocar algo o força à mesma regra ou congela por 1 segundo.",
    basic: "Sua visão divide um segundo em 24 quadros. Ao ativar, traça uma sequência de movimentos imutável para o segundo. Não pode quebrar excessivamente a trajetória nem as leis da física.",
    abilities: [
      A("Movimento em 24 Quadros", 0, "passiva", {}, "+3m de movimento; ao se mover, criaturas que tentem ataque de oportunidade fazem TR de Reflexos (falha = cancelado)."),
      A("Reflexos Apurados", 0, "passiva", {}, "Bônus em Reflexos igual a metade do nível (mín 1)."),
      A("Conjunto de Movimentos Rápidos", 1, "tecnica", { cast: "Ação Completa", range: "Próprio", target: "Próprio", duration: "Imediata" }, "Move todo o deslocamento podendo usar ação comum e bônus; ataques durante o movimento forçam Reflexos (falha = desprevenido). Reações inimigas exigem Reflexos (falha = perde reação)."),
      A("Acúmulo de Velocidade", 1, "tecnica", { cast: "Reação", range: "Próprio", target: "Próprio", duration: "Sustentada" }, "1×/rodada ao se mover: +1,5m movimento. 1 PE/turno e +1,5m a cada movimento, até mod. de Destreza vezes."),
      A("Congelamento Defensivo", 2, "tecnica", { cast: "Reação", range: "Próprio", target: "Próprio", duration: "Imediata" }, "Ao ser atacado, teste de Reflexos vs ataque: superando, cancela e congela o atacante. Também contra ataques em área (Reflexos no lugar do TR; sucesso anula, falha = metade)."),
      A("Tempo de Reação Acelerado", 2, "passiva", {}, "Energia máxima −4, mas pode usar duas reações por rodada."),
      A("Congelamento Destrutivo", 3, "tecnica", { cast: "Ação Bônus", range: "Próprio", target: "Próprio", duration: "Sustentada" }, "Ao atacar, alvo faz Reflexos: falha = acerto garantido e tratado como Paralisado durante o ataque; sucesso = vantagem. Paralisado limitado ao bônus de maestria por cena. 1 PE/turno.")
    ]
  },

  {
    id: "proporcoes", name: "Proporções", character: "Kento Nanami",
    origin: "obra", element: "ratio", color: "#eab308", kanji: "十劃呪法",
    summary: "Técnica inata de Nanami: divide o alvo em linhas e força um ponto fraco na proporção 7:3, amplificando dano e críticos.",
    basic: "Marca o corpo do alvo com dez linhas e um ponto fraco no exato 7:3, aumentando significativamente o dano.",
    abilities: [
      A("Dividir Proporção", 0, "tecnica", { cast: "Ação Bônus", range: "12 Metros", target: "Uma Criatura", duration: "2 Turnos" }, "Ao atacar enquanto dividida: pode optar por −2 no acerto mirando o 7:3; no acerto, +1 dado de dano."),
      A("Proporção Destruidora", 1, "tecnica", { cast: "Ação Bônus", range: "12 Metros", target: "Uma Criatura", duration: "3 Turnos" }, "Opção de −4 no acerto: no acerto, +1 dado, crítico −1 e multiplicador +1x."),
      A("Proporção Letal", 2, "tecnica", { cast: "Ação Bônus", range: "12 Metros", target: "Uma Criatura", duration: "4 Turnos" }, "Opção de −6 no acerto: no acerto, +2 dados, crítico −2 e multiplicador +2x."),
      A("Colapso", 3, "tecnica", { cast: "Ação Comum", range: "12 Metros", area: "Até 9 Metros", duration: "Imediata" }, "Divide uma área; ao acertar qualquer ponto causa colapso. TR de Reflexos (exceto você): 14d6 + perícia de impacto (metade). Área vira terreno difícil."),
      A("Proporção Específica", 3, "tecnica", { cast: "Ação Bônus", range: "12 Metros", target: "Um Membro", duration: "3 Turnos" }, "Cria proporção num membro. Opção de −8 no acerto: no acerto, o membro é destruído e +10d10 de dano (tipo da arma).")
    ]
  },

  {
    id: "santuario", name: "Santuário", character: "Ryomen Sukuna",
    origin: "obra", element: "slash", color: "#dc2626", kanji: "伏魔御厨子",
    summary: "Técnica de Sukuna: cortes invisíveis de energia divididos em dois tipos — Clivar (adaptativo, toque) e Desmantelar (projétil à distância).",
    basic: "Produz cortes invisíveis de dois tipos: Clivar (toque, adapta-se à resistência do alvo) e Desmantelar (projétil cortante à distância). No 1º nível você recebe as versões nível 0 e a de nível 1 como variação de liberação; níveis superiores vêm como variações adicionais.",
    abilities: [
      A("Clivar — Nível 0", 0, "tecnica", { cast: "Ação Comum", range: "Toque", target: "Uma Criatura", duration: "Imediata" }, "TR de Fortitude: 2d10 cortante (metade). Adaptação ineficaz nesta versão."),
      A("Clivar — Nível 1", 1, "tecnica", { cast: "Ação Comum", range: "Toque", target: "Uma Criatura", duration: "Imediata" }, "TR de Fortitude: 3d8 + mod. cortante (metade). +1d8 por ponto do mod. de CON do alvo (máx +3 dados)."),
      A("Clivar — Nível 2", 2, "tecnica", { cast: "Ação Comum", range: "Toque", target: "Uma Criatura", duration: "Imediata" }, "TR de Fortitude: 6d12 + mod. cortante (metade). +1d12 por mod. de CON do alvo (máx +5)."),
      A("Clivar — Nível 3", 3, "tecnica", { cast: "Ação Comum", range: "Toque", target: "Uma Criatura", duration: "Imediata" }, "TR de Fortitude: 15d8 + perícia cortante (metade). +1d8 por mod. de CON do alvo (máx +7)."),
      A("Clivar — Nível 4", 4, "tecnica", { cast: "Ação Comum", range: "Toque", target: "Uma Criatura", duration: "Imediata" }, "TR de Fortitude: 18d10 + dobro do bônus de perícia cortante (metade). +1d10 por mod. de CON (máx +9)."),
      A("Clivar — Nível 5", 5, "tecnica", { cast: "Ação Comum", range: "Toque", target: "Uma Criatura", duration: "Imediata" }, "TR de Fortitude: 36d12 + dobro do nível e bônus de perícia cortante (metade). +1d12 por mod. de CON (máx +10)."),
      A("Desmantelar — Nível 0", 0, "tecnica", { cast: "Ação Comum", range: "9 Metros", target: "Uma Criatura", duration: "Imediata" }, "Ataque (Pontaria/Feitiçaria): 1d10 cortante."),
      A("Desmantelar — Nível 1", 1, "tecnica", { cast: "Ação Comum", range: "12 Metros", target: "Uma Criatura", duration: "Imediata" }, "Ataque: 5d8 + mod. cortante."),
      A("Desmantelar — Nível 2", 2, "tecnica", { cast: "Ação Comum", range: "18 Metros", target: "Uma Criatura", duration: "Imediata" }, "Ataque: 10d12 + mod. cortante."),
      A("Desmantelar — Nível 3", 3, "tecnica", { cast: "Ação Comum", range: "24 Metros", target: "Uma Criatura", duration: "Imediata" }, "Ataque: 20d8 + perícia cortante."),
      A("Desmantelar — Nível 4", 4, "tecnica", { cast: "Ação Comum", range: "30 Metros", target: "Uma Criatura", duration: "Imediata" }, "Ataque: 24d10 + dobro do bônus de perícia cortante."),
      A("Desmantelar — Nível 5", 5, "tecnica", { cast: "Ação Comum", range: "48 Metros", target: "Uma Criatura", duration: "Imediata" }, "Ataque: 42d12 + dobro do nível e bônus de perícia cortante."),
      A("Decepar", 4, "tecnica", { cast: "Ação Comum", range: "15 Metros", target: "Uma Criatura", duration: "Imediata" }, "Desmantelar focado em decepar: ataque, 20d10 + dobro do bônus de perícia cortante. Fortitude ou perde o membro selecionado."),
      A("Teia de Aranha", 3, "tecnica", { cast: "Ação Comum", range: "Toque", area: "4,5 Metros (esfera)", duration: "Imediata" }, "Clivar no chão: destrói/colapsa o terreno (terreno difícil); dano de queda/desabamento a quem estava sobre/sob."),
      A("Corte Ampliado", 3, "passiva", {}, "Ao usar Desmantelar, reação para +2 alvos adjacentes (custo extra = metade do nível por alvo). Usos = bônus de maestria. Energia máxima −6."),
      A("Corte Rápido", 3, "passiva", {}, "Ao usar uma habilidade, reação (custo metade) para repeti-la no mesmo alvo no mesmo ataque. Usos = bônus de maestria. Energia máxima −6."),
      A("Cortes Verdadeiros", 2, "passiva", {}, "Cortes ignoram redução de dano = dobro do mod. de técnica. Energia máxima −4."),
      A("Desmantelar Imperceptível", 2, "passiva", {}, "+bônus de maestria no acerto de Desmantelar. Energia máxima −4."),
      A("Destruição Máxima", 1, "passiva", {}, "Dano em estruturas/objetos é dobrado (vulnerabilidade). Energia máxima −2."),
      A("Santuário Malevolente", "dominio", "dominio", { area: "200 Metros (sem barreira)", duration: "Até ficar inconsciente" }, "Expansão de Domínio sem barreiras. Desmantelar tem acerto garantido e alcance = área; Clivar usável à distância. Pode afetar todas as criaturas da área. Duas vezes por rodada, habilidades de técnica como ação livre.")
    ]
  },

  {
    id: "transfiguracao-inerte", name: "Transfiguração Inerte", character: "Mahito",
    origin: "obra", element: "soul", color: "#a3e635", kanji: "無為転変",
    summary: "Técnica de Mahito: distorce o formato de almas, transfigurando corpos — o próprio ou os de outros que tocar.",
    basic: "Remodela a própria alma e a de quem toca (refletido no corpo). Transformações no próprio corpo duram até reverter (ação livre). Reduzir a integridade de um humano a 0 com a técnica o transforma em humano transfigurado compacto (2 ocupam ½ espaço de inventário).",
    abilities: [
      A("Braços de Espinho", 0, "tecnica", { cast: "Ação Bônus", range: "Próprio", target: "Próprio", duration: "Imediata" }, "Braços viram chicote com espinhos: desarmados causam 2d4 perfurante, +1,5m de alcance."),
      A("Pernas de Animal", 0, "tecnica", { cast: "Ação Bônus", range: "Próprio", target: "Próprio", duration: "Imediata" }, "+3m de movimento e ignora terreno difícil."),
      A("Toque Transfigurador", 0, "tecnica", { cast: "Ação Comum", range: "Toque", target: "Uma Criatura", duration: "Imediata" }, "Civil: teste de Integridade (metade no sucesso, zero na falha). Feiticeiro/maldição: 1d6 de dano na alma. Em combate exige rolagem de ataque para tocar."),
      A("Criar Asas", 1, "tecnica", { cast: "Ação Bônus", range: "Próprio", target: "Próprio", duration: "Imediata" }, "Movimento padrão vira voo."),
      A("Lâminas Corporais", 1, "tecnica", { cast: "Ação Bônus", range: "Próprio", target: "Próprio", duration: "Imediata" }, "Braço vira três lâminas: desarmados causam 3d6 cortante, +1,5m de alcance."),
      A("Transfiguração Aprimorada", 1, "passiva", {}, "Energia máxima −2; dano na alma do Toque Transfigurador vai de 1d6 para 1d10 + mod. de técnica."),
      A("Devastar", 2, "tecnica", { cast: "Ação Comum", area: "Cone de 3 Metros", duration: "Imediata" }, "TR de Reflexos: 8d6 + mod. de impacto (metade)."),
      A("Encolher e Fugir", 2, "tecnica", { cast: "Reação", range: "Próprio", target: "Próprio", duration: "Imediata" }, "Ignora um ataque corpo-a-corpo e move-se até metade do deslocamento sem ataques de oportunidade."),
      A("Restaurar Corpo", 2, "tecnica", { cast: "Ação Bônus", range: "Próprio", target: "Próprio", duration: "Imediata" }, "Recupera 6d6 + mod. de vida."),
      A("Repelir Corpo: Liberação Caótica", 2, "tecnica", { cast: "Ação Comum", range: "9 Metros", target: "Variável", duration: "Imediata" }, "Usa ≥4 humanos transfigurados, 2 alvos: TR de Reflexos, 8d6 de dano físico à escolha (metade). +1 alvo por 2 PE e 2 humanos (máx = bônus de maestria)."),
      A("Restauração Avançada", 3, "tecnica", { cast: "Ação Comum", range: "Próprio", target: "Próprio", duration: "Imediata" }, "Recupera 10d8 + perícia de vida e restaura membros quebrados/decepados."),
      A("Repelir Corpo: Concentração", 3, "tecnica", { cast: "Ação Comum", range: "12 Metros", target: "Uma Criatura", duration: "Imediata" }, "Gasta 3 humanos transfigurados: TR de Reflexos, 16d8 de dano físico à escolha (metade). +3d8 por humano extra (máx = bônus de maestria). Reação para se mover ao fim da formação."),
      A("Transfiguração Devastadora", 3, "passiva", {}, "Energia máxima −6; dano na alma do Toque vai de 1d10 para 3d6. [Requer Transfiguração Aprimorada]"),
      A("Dividir-se", 4, "tecnica", { cast: "Ação Completa", range: "Próprio", target: "Próprio", duration: "Imediata" }, "Cria um clone (½ PV, PE = gasto). Iniciativa própria; usa habilidades só em si. Dano na alma do clone vai ao corpo principal. Um clone por vez."),
      A("Alma Polimórfica Isômera", 4, "tecnica", { cast: "Variável", range: "Próprio", duration: "Imediata" }, "Cada corpo consome 4 humanos e 5 PE (1 bônus / 2 comum / 3 completa). Ficha: PV 50, CA 35, FOR 26; Golpear +25 (4d10+10 impacto, 3 ações)."),
      A("Regeneração Absoluta", 5, "tecnica", { cast: "Ação Bônus", range: "Próprio", target: "Próprio", duration: "Sustentada" }, "Todo dano recebido reduzido pela metade (exceto na alma). Metade do custo por rodada."),
      A("Transfiguração Máxima", 5, "passiva", {}, "Energia máxima −10; dano na alma do Toque vai de 3d6 para 3d10 + dobro do mod. de técnica. [Requer Transfiguração Devastadora]"),
      A("Auto-Personificação da Perfeição", "dominio", "dominio", { area: "9 Metros (esfera)", duration: "Bônus de maestria" }, "Expansão de Domínio. Habilidades de transfiguração afetam todas as criaturas presentes (contato constante com a alma). Habilidade ofensiva que force Integridade tem CD +10.")
    ]
  },

  {
    id: "trem-do-puro-amor", name: "Trem do Puro Amor", character: "Kinji Hakari",
    origin: "obra", element: "gamble", color: "#22c55e", kanji: "賭ケ",
    summary: "Técnica de Hakari baseada em pachinko, centrada na expansão de domínio Aposta Mortal Indolente. Um jackpot concede energia infinita.",
    basic: "Baseada no jogo de pachinko. Ao atingir o nível 4 você recebe a Aptidão Expansão de Domínio Não-Letal (custo reduzido para 10 PE), já configurada como Aposta Mortal Indolente. Antes disso, recebe habilidades de técnica normalmente.",
    abilities: [
      A("Indicador: Bola", 1, "tecnica", { cast: "Ação Comum", range: "9 Metros", target: "Uma Criatura", duration: "Imediata" }, "Ataque com Pontaria: 4d8 + mod. de impacto. Dentro do domínio, role 1d20 para gerar expectativa."),
      A("Indicador: Portas", 1, "tecnica", { cast: "Ação Comum", range: "9 Metros", target: "Uma Criatura", duration: "Imediata" }, "TR de Reflexos: 2d8 + mod. de impacto (metade). Falha = Agarrado 1 rodada. Dentro do domínio, role 1d20 para gerar expectativa."),
      A("Aposta Mortal Indolente", "dominio", "dominio", { area: "9 Metros (esfera)", duration: "Até vencer/perder o jogo" }, "Expansão de Domínio. Inicia no estágio neutro; gere indicadores (bolas, portas, efeitos consecutivos). Indicador arco-íris ou 4 efeitos consecutivos garantem jackpot. Ação bônus desencadeia evento riichi (1d100, +5 por expectativa): 1-45 Bilhete Único (+1 rolagem), 46-70 Disputa por Assentos (+2), 71-89 Emergência no Trem (+3), 90+ Último Trem de Sexta (+4). No fim da rodada, role 3d6: três iguais = JACKPOT (energia infinita por 5 rodadas: PE volta ao máximo no início do turno; acesso a Energia Reversa, Fluxo Constante e Regeneração Aprimorada).")
    ]
  },

  {
    id: "arauto-da-natureza", name: "Arauto da Natureza", character: null,
    origin: "original", element: "plant", color: "#16a34a", kanji: "自然",
    summary: "Técnica original: manipulação e criação de plantas, versátil para ataque e defesa.",
    basic: "Cria plantas a partir da energia e interage diretamente com plantas existentes.",
    abilities: [
      A("Chicote de Vinhas", 0, "tecnica", { cast: "Ação Bônus", range: "Próprio", target: "Próprio", duration: "Imediata" }, "Cria um chicote de vinhas espinhentas (conta como chicote espinhento, maestria, ligado ao corpo)."),
      A("Falar com Plantas", 0, "tecnica", { cast: "Ação Bônus", range: "9 Metros", target: "Uma Planta", duration: "Variável" }, "Comunica-se com uma planta (perguntas simples sobre o ambiente/pessoas que estiveram lá)."),
      A("Disparo de Espinhos", 1, "tecnica", { cast: "Ação Comum", range: "12 Metros", target: "Uma Criatura", duration: "Imediata" }, "Ataque: 4d8 + mod. perfurante."),
      A("Laços Selvagens", 1, "tecnica", { cast: "Ação Comum", range: "9 Metros", target: "Uma Criatura", duration: "Imediata" }, "TR de Fortitude: 2d8 + mod. de impacto e Agarrado (metade + sem condição no sucesso)."),
      A("Barreira de Plantas", 2, "tecnica", { cast: "Reação", range: "3 Metros", target: "Uma Criatura", duration: "Imediata" }, "Reduz o dano de um ataque em 20 (não reduz queimante)."),
      A("Jardim Mortal", 3, "tecnica", { cast: "Ação Comum", area: "Quadrado de 6 Metros", duration: "1 Minuto" }, "Criaturas hostis no jardim recebem Exposto e Fragilizado. Não pode ser movido.")
    ]
  },

  {
    id: "arma-viva", name: "Arma Viva", character: null,
    origin: "original", element: "puppet", color: "#71717a", kanji: "活兵",
    summary: "Técnica original: converte energia em equipamentos metálicos que surgem no corpo do usuário.",
    basic: "Converte energia em armas, armaduras e escudos que surgem no corpo; o poder depende das capacidades do feiticeiro.",
    abilities: [
      A("Criar Arma", 0, "tecnica", { cast: "Ação Bônus", range: "Próprio", target: "Próprio", duration: "Variável" }, "Cria uma arma (de custo ao qual você tenha acesso), ligada ao corpo, até desfazê-la."),
      A("Criar Armadura", 0, "tecnica", { cast: "Ação Bônus", range: "Próprio", target: "Próprio", duration: "Variável" }, "Cria uma armadura (de custo acessível), ligada ao corpo, até desfazê-la."),
      A("Criar Escudo", 0, "tecnica", { cast: "Ação Bônus", range: "Próprio", target: "Próprio", duration: "Variável" }, "Cria um escudo (de custo acessível), ligado ao corpo, até desfazê-lo.")
    ]
  },

  {
    id: "mestre-dos-venenos", name: "Mestre dos Venenos", character: null,
    origin: "original", element: "poison", color: "#84cc16", kanji: "毒",
    summary: "Técnica original de criação: gera venenos variados, armazenáveis ou liberados em grande quantidade.",
    basic: "Manifesta venenos a partir da energia, com propriedades benéficas ou maléficas.",
    abilities: [
      A("Cobrir com Veneno", 0, "tecnica", { cast: "Ação Bônus", range: "3 Metros", target: "Uma Arma", duration: "Imediata" }, "Próximo ataque com a arma: +1d8 venenoso."),
      A("Criar Veneno", 0, "tecnica", { cast: "Ação Comum", range: "Próprio", target: "Próprio", duration: "Imediata" }, "Cria qualquer veneno de custo 1 (precisa de recipiente; dissipa em 1 hora)."),
      A("Disparo de Veneno", 1, "tecnica", { cast: "Ação Comum", range: "12 Metros", target: "Uma Criatura", duration: "Imediata" }, "TR de Fortitude: 4d8 + mod. venenoso (metade)."),
      A("Estimulante", 1, "tecnica", { cast: "Ação Comum", range: "3 Metros", target: "Uma Criatura", duration: "Sustentada" }, "Alvo recebe +2 em ataques e TRs. 1 PE/rodada após a primeira."),
      A("Contaminação Debilitante", 2, "tecnica", { cast: "Ação Comum", range: "4,5 Metros", target: "Uma Criatura", duration: "Imediata" }, "TR de Fortitude: falha = Enjoado e Envenenado; sucesso = apenas Enjoado."),
      A("Onda Venenosa", 2, "tecnica", { cast: "Ação Comum", duration: "Imediata" }, "Onda de 4,5m que avança 6m: TR de Fortitude, 8d6 + mod. venenoso (metade).")
    ]
  },

/*__APPEND__*/
  ];

  // índice auxiliar
  window.FEM.techById = function (id) {
    return window.FEM.techniques.find(t => t.id === id) || null;
  };
})();
