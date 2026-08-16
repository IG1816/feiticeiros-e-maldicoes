# Feiticeiros & Maldições — Domínio Digital



Mesa online (web app) para o RPG de mesa **Feiticeiros & Maldições** (sistema por *Setsugiri*, adaptação de *Jujutsu Kaisen*). Inclui galeria 3D, compêndio, criador de personagens, **modo história com combate tático**, party, invocações, domínios, XP/loot e **multiplayer**.



> Projeto sem fins lucrativos. Créditos: **Gege Akutami** (obra); **Setsugiri** (sistema).



## ✨ O que tem



- **Galeria 3D** — modelos **3D reais** (Sketchfab, fan-art CC) para feiticeiros e chefes; modo aura ou GLB personalizado.

- **Compêndio** — 27 técnicas e todas as habilidades (incl. Máxima e Domínio).

- **Criador + Fichas** — regras v2.5.2, PV/PE/Defesa, condições, rolagens na ficha.

- **Modo História** — 7 capítulos (arcos JJK), combate por rodadas em grid.

  - **Grupo 2–4 feiticeiros** (cada um na iniciativa).

  - **Invocações/shikigami** como tokens no grid (Dez Sombras, Garuda, Rika…).

  - **Expansão de Domínio** — área no mapa, acerto garantido, CD +5, dano de zona por rodada.

  - **XP e level-up** ao vencer capítulos + **loot** de ferramentas amaldiçoadas.

- **Dados globais** — botão 🎲 flutuante em qualquer tela (`2d8+5`, `d20` vantagem/desvantagem, `4d6kh3`…).

- **Multiplayer** — salas WebSocket (chat + rolagens compartilhadas).



## ▶️ Como usar



Abra **`index.html`** no navegador ou sirva a pasta:



```bash

python -m http.server 8000

# http://localhost:8000

```



### Multiplayer (opcional)



```bash

cd server

npm install

npm start

```



No app: **Multiplayer** → conectar em `ws://localhost:3921` → criar ou entrar numa sala.



## 🧱 Estrutura



```

feiticeiros-e-maldicoes/

├─ index.html

├─ css/styles.css

├─ server/              # WebSocket (porta 3921)

└─ js/

   ├─ data/             # rules, techniques, characters, enemies, story, invocations, loot

   ├─ combat.js         # motor tático (party, invocações, domínio)

   ├─ story.js          # modo história + recompensas

   ├─ progression.js    # XP / level-up

   ├─ dice.js + diceTray.js

   ├─ multiplayer.js

   └─ … (gallery, compendium, creator, sheet, app)

```



## 🗺️ Roadmap



- Modelos 3D embutidos por personagem (licenciamento).

- Sincronização completa de combate em tempo real no multiplayer.

- Talentos, aptidões e equipamentos completos no criador.

- Exportar ficha PDF/imagem.



## Créditos



- **Feiticeiros & Maldições**: Setsugiri.

- **Jujutsu Kaisen**: Gege Akutami.

- **three.js** · **ws** (servidor multiplayer).

