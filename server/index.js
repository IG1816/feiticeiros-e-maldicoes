/* ============================================================
   FEM Multiplayer Server — salas, chat, rolagens compartilhadas
   Porta padrão: 3921
   ============================================================ */
const WebSocket = require("ws");

const PORT = process.env.PORT || 3921;
const rooms = new Map();

function genCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let s = "";
  for (let i = 0; i < 5; i++) s += chars[Math.floor(Math.random() * chars.length)];
  return s;
}

function getRoom(id) {
  if (!rooms.has(id)) rooms.set(id, { id, players: [], state: null, log: [] });
  return rooms.get(id);
}

function broadcast(roomId, msg, except) {
  const room = rooms.get(roomId);
  if (!room) return;
  const data = JSON.stringify(msg);
  room.players.forEach(p => {
    if (p.ws.readyState === 1 && p.ws !== except) p.ws.send(data);
  });
}

const wss = new WebSocket.Server({ port: PORT });
console.log("FEM multiplayer server on ws://localhost:" + PORT);

wss.on("connection", (ws) => {
  let myRoom = null;
  let myName = "Jogador";

  ws.on("message", (raw) => {
    let msg;
    try { msg = JSON.parse(raw); } catch (e) { return; }

    if (msg.type === "create") {
      myName = msg.name || myName;
      let code = genCode();
      while (rooms.has(code)) code = genCode();
      const room = getRoom(code);
      room.players.push({ name: myName, ws });
      myRoom = code;
      ws.send(JSON.stringify({ type: "joined", roomId: code, players: room.players.map(p => p.name) }));
      return;
    }

    if (msg.type === "join") {
      myName = msg.name || myName;
      const code = (msg.roomId || "").toUpperCase();
      const room = rooms.get(code);
      if (!room) {
        ws.send(JSON.stringify({ type: "error", message: "Sala não encontrada." }));
        return;
      }
      room.players.push({ name: myName, ws });
      myRoom = code;
      ws.send(JSON.stringify({ type: "joined", roomId: code, players: room.players.map(p => p.name) }));
      broadcast(code, { type: "join", name: myName, players: room.players.map(p => p.name) });
      return;
    }

    if (!myRoom && msg.roomId) myRoom = msg.roomId.toUpperCase();
    if (!myRoom) return;

    if (msg.type === "chat") {
      broadcast(myRoom, { type: "chat", name: msg.name || myName, text: msg.text });
    }
    if (msg.type === "roll") {
      broadcast(myRoom, { type: "roll", name: msg.name || myName, data: msg.data });
    }
    if (msg.type === "state") {
      const room = getRoom(myRoom);
      room.state = msg.state;
      broadcast(myRoom, { type: "state", name: msg.name || myName, state: msg.state }, ws);
    }
  });

  ws.on("close", () => {
    if (!myRoom) return;
    const room = rooms.get(myRoom);
    if (!room) return;
    room.players = room.players.filter(p => p.ws !== ws);
    if (!room.players.length) rooms.delete(myRoom);
    else broadcast(myRoom, { type: "leave", name: myName, players: room.players.map(p => p.name) });
  });
});
