const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

const rooms = {};

io.on("connection", (socket) => {
  socket.on("joinRoom", ({ roomId, nickname }) => {
    socket.join(roomId);

    if (!rooms[roomId]) rooms[roomId] = [];
    rooms[roomId].push(nickname);

    io.to(roomId).emit("playerList", rooms[roomId]);
    io.to(roomId).emit("message", `${nickname} joined the game!`);
  });

  socket.on("startGame", ({ roomId }) => {
    io.to(roomId).emit("gameStarted"); 
    io.to(roomId).emit("message", "Game has started!");

  });

  socket.on("getPlayerList", ({ roomId }) => {
  if (rooms[roomId]) {
    socket.emit("playerList", rooms[roomId]);
  }
});


  socket.on("playWord", ({ roomId, nickname, word }) => {
    io.to(roomId).emit("message", `${nickname} played: ${word}`);
  });

  socket.on("disconnect", () => {
    // TODO: handle removing players
  });
});



server.listen(3000, () => console.log("Server running on http://localhost:3000"));