const express = require("express");
const http = require("http");
const { Server } = require("socket.io");


const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

const rooms = {};

function nextTurn(roomId) {
  const room = rooms[roomId];
  if (!room) return;

  do {
    room.turnIndex = (room.turnIndex + 1) % room.players.length;
  } while (room.players[room.turnIndex].eliminated);

  const currentPlayer = room.players[room.turnIndex];

  io.to(roomId).emit("nextTurn", {
    nickname: currentPlayer.nickname,
    fragment: room.fragment
  });
}

async function checkWordValidity(word) {
  try {
    const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
    return res.ok; // valid if API returns 200
  } catch {
    return false;
  }
}


io.on("connection", (socket) => {

  socket.on("joinRoom", ({ roomId, nickname }) => {
    socket.join(roomId);

    if (!rooms[roomId]) {
      rooms[roomId] = {
        players: [],
        fragment: "",
        turnIndex: -1,
        declaredWords: {},
        gameStarted: false
      };
    }

    rooms[roomId].players.push({
      nickname,
      socketId: socket.id,
      eliminated: false
    });


    io.to(roomId).emit("playerList", rooms[roomId].players.map(p => p.nickname));
    io.to(roomId).emit("message", `${nickname} joined the game!`);
  });

  socket.on("startGame", ({ roomId }) => {
    const room = rooms[roomId];
    if (!room ) return;

    room.gameStarted = true;
    room.fragment = "";
    room.turnIndex = -1;

    //io.to(roomId).emit("message", "Game has started!");
    //nextTurn(roomId);


    io.to(roomId).emit("gameStarted"); 
    io.to(roomId).emit("message", "Game has started!");
    nextTurn(roomId);

  });

  socket.on("getPlayerList", ({ roomId }) => {
  if (rooms[roomId]) {
    socket.emit("playerList", rooms[roomId]);
  }
});

  socket.on("playMove", ({ roomId, nickname, letter, side, targetWord }) => {
    const room = rooms[roomId];
    if (!room) return;

    // Update fragment
    if (side === "front") {
      room.fragment = letter + room.fragment;
    } else {
      room.fragment = room.fragment + letter;
    }

    // Save declared target word
    room.declaredWords[nickname] = targetWord;

    io.to(roomId).emit(
      "message",
      `${nickname} added '${letter}' to the ${side}. Fragment: ${room.fragment}`
    );
    io.to(roomId).emit("updateFragment", room.fragment);

    // Pass turn
    nextTurn(roomId);
  });

  socket.on("callBluff", async ({ roomId, challenger }) => {
    const room = rooms[roomId];
    if (!room) return;

    const prevIndex = (room.turnIndex - 1 + room.players.length) % room.players.length;
    const prevPlayer = room.players[prevIndex];
    const word = room.declaredWords[prevPlayer.nickname];

    let valid = await checkWordValidity(word);

    if (valid) {
      // Bluff was real → challenger loses
      const loser = room.players.find(p => p.nickname === challenger);
      loser.eliminated = true;
      io.to(roomId).emit("message", `${challenger} called bluff, but ${word} is valid! ${challenger} is eliminated.`);
    } else {
      // Bluff was fake → prevPlayer loses
      prevPlayer.eliminated = true;
      io.to(roomId).emit("message", `${challenger} called bluff, and ${word} is invalid! ${prevPlayer.nickname} is eliminated.`);
    }

    // Check if only 1 player remains
    const alive = room.players.filter(p => !p.eliminated);
    if (alive.length === 1) {
      io.to(roomId).emit("gameOver", { winner: alive[0].nickname });
      return;
    }

    // Continue with next turn
    nextTurn(roomId);
  });


  socket.on("playWord", ({ roomId, nickname, word }) => {
    io.to(roomId).emit("message", `${nickname} played: ${word}`);
  });

  socket.on("disconnect", () => {
    // TODO: handle removing players
  });
});



server.listen(3000, () => console.log("Server running on http://localhost:3000"));