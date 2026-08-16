/* ============================================================
   multiplayer.js — Salas online (WebSocket)
   Requer: npm install && npm start em /server
   ============================================================ */
(function () {
  window.FEM = window.FEM || {};
  window.FEM.views = window.FEM.views || {};

  const DEFAULT_WS = "ws://localhost:3921";
  let ws = null, roomId = null, playerName = "Feiticeiro";

  const MP = {
    isConnected() { return ws && ws.readyState === 1; },
    getRoom() { return roomId; },

    connect(url) {
      return new Promise((resolve, reject) => {
        try {
          if (ws) ws.close();
          ws = new WebSocket(url || localStorage.getItem("fem.mp.url") || DEFAULT_WS);
          ws.onopen = () => resolve();
          ws.onerror = () => reject(new Error("Falha ao conectar"));
          ws.onclose = () => { roomId = null; };
          ws.onmessage = (ev) => {
            let msg;
            try { msg = JSON.parse(ev.data); } catch (e) { return; }
            if (msg.type === "joined") { roomId = msg.roomId; MP.onRoomUpdate && MP.onRoomUpdate(msg); }
            if (msg.type === "roll" && MP.onRoll) MP.onRoll(msg);
            if (msg.type === "chat" && MP.onChat) MP.onChat(msg);
            if (msg.type === "state" && MP.onState) MP.onState(msg);
            if (msg.type === "error") window.FEM.UI.toast(msg.message || "Erro");
          };
        } catch (e) { reject(e); }
      });
    },

    createRoom(name) {
      playerName = name || playerName;
      ws.send(JSON.stringify({ type: "create", name: playerName }));
    },

    joinRoom(code, name) {
      playerName = name || playerName;
      ws.send(JSON.stringify({ type: "join", roomId: code.toUpperCase(), name: playerName }));
    },

    broadcastRoll(data) {
      if (!MP.isConnected() || !roomId) return;
      ws.send(JSON.stringify({ type: "roll", roomId, name: playerName, data }));
    },

    sendChat(text) {
      if (!MP.isConnected() || !roomId) return;
      ws.send(JSON.stringify({ type: "chat", roomId, name: playerName, text }));
    },

    syncState(state) {
      if (!MP.isConnected() || !roomId) return;
      ws.send(JSON.stringify({ type: "state", roomId, name: playerName, state }));
    }
  };

  window.FEM.Multiplayer = MP;

  window.FEM.views.multiplayer = function () {
    const wrap = document.createElement("div");
    const savedUrl = localStorage.getItem("fem.mp.url") || DEFAULT_WS;
    let chatLog = [];

    function paint() {
      const connected = MP.isConnected();
      wrap.innerHTML =
        '<h1 class="section-title">Multiplayer</h1>' +
        '<p class="section-sub">Crie ou entre numa sala para rolar dados e sincronizar estado com amigos. Inicie o servidor local primeiro.</p>' +
        '<div class="panel" style="padding:18px 20px;max-width:560px">' +
          '<label class="muted" style="font-size:12px">URL do servidor WebSocket</label>' +
          '<input type="text" id="mpUrl" value="' + savedUrl + '" style="width:100%;margin:8px 0 12px;padding:10px;border-radius:8px;border:1px solid var(--border);background:var(--panel-solid);color:var(--text)">' +
          '<label class="muted" style="font-size:12px">Seu nome</label>' +
          '<input type="text" id="mpName" value="' + playerName + '" style="width:100%;margin:8px 0 12px;padding:10px;border-radius:8px;border:1px solid var(--border);background:var(--panel-solid);color:var(--text)">' +
          (connected ?
            '<div class="tag gold" style="margin-bottom:12px">Conectado' + (roomId ? ' · Sala <b>' + roomId + '</b>' : '') + '</div>' +
            '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
              '<input type="text" id="mpCode" placeholder="Código da sala" style="flex:1;min-width:120px;padding:10px;border-radius:8px;border:1px solid var(--border);background:var(--panel-solid);color:var(--text)">' +
              '<button class="btn primary sm" id="mpJoin">Entrar</button>' +
              '<button class="btn sm" id="mpCreate">Criar sala</button>' +
            '</div>' :
            '<button class="btn primary" id="mpConnect">Conectar ao servidor</button>') +
        '</div>' +
        '<div class="panel" style="padding:14px 16px;margin-top:14px;max-width:560px">' +
          '<b style="font-family:var(--font-display)">Chat & rolagens</b>' +
          '<div id="mpChat" class="mp-chat" style="min-height:120px;max-height:200px;overflow:auto;margin:10px 0;font-size:13px">' +
            (chatLog.length ? chatLog.join("") : '<span class="muted">Nenhuma mensagem ainda.</span>') +
          '</div>' +
          '<div style="display:flex;gap:8px">' +
            '<input type="text" id="mpChatIn" placeholder="Mensagem…" style="flex:1;padding:8px;border-radius:8px;border:1px solid var(--border);background:var(--panel-solid);color:var(--text)">' +
            '<button class="btn sm" id="mpSend">Enviar</button>' +
          '</div></div>' +
        '<p class="muted" style="font-size:12px;margin-top:12px">No terminal: <code>cd server && npm install && npm start</code></p>';

      const conn = wrap.querySelector("#mpConnect");
      if (conn) conn.onclick = async () => {
        const url = wrap.querySelector("#mpUrl").value.trim();
        playerName = wrap.querySelector("#mpName").value.trim() || "Feiticeiro";
        localStorage.setItem("fem.mp.url", url);
        try {
          await MP.connect(url);
          window.FEM.UI.toast("Conectado!");
          paint();
        } catch (e) {
          window.FEM.UI.toast("Não foi possível conectar. Servidor rodando?");
        }
      };
      const join = wrap.querySelector("#mpJoin");
      if (join) join.onclick = () => {
        playerName = wrap.querySelector("#mpName").value.trim() || playerName;
        MP.joinRoom(wrap.querySelector("#mpCode").value.trim(), playerName);
      };
      const cr = wrap.querySelector("#mpCreate");
      if (cr) cr.onclick = () => {
        playerName = wrap.querySelector("#mpName").value.trim() || playerName;
        MP.createRoom(playerName);
      };
      const send = wrap.querySelector("#mpSend");
      if (send) send.onclick = () => {
        const t = wrap.querySelector("#mpChatIn").value.trim();
        if (t) { MP.sendChat(t); wrap.querySelector("#mpChatIn").value = ""; }
      };
    }

    MP.onChat = (msg) => {
      chatLog.unshift('<div><b>' + msg.name + '</b>: ' + msg.text + '</div>');
      chatLog = chatLog.slice(0, 30);
      const el = wrap.querySelector("#mpChat");
      if (el) el.innerHTML = chatLog.join("");
    };
    MP.onRoll = (msg) => {
      chatLog.unshift('<div class="dice-entry">🎲 <b>' + msg.name + '</b>: ' + msg.data.formula + ' → <span class="de-total">' + msg.data.result + '</span></div>');
      chatLog = chatLog.slice(0, 30);
      const el = wrap.querySelector("#mpChat");
      if (el) el.innerHTML = chatLog.join("");
    };
    MP.onRoomUpdate = (msg) => {
      window.FEM.UI.toast("Sala " + msg.roomId + " · " + (msg.players || []).length + " jogador(es)");
      paint();
    };

    paint();
    return wrap;
  };
})();
