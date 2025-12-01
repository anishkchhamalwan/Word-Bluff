import { useEffect, useState } from "react";
import socket from "../socket";

export default function LobbyScreen({ setScreen, roomId, nickname, isCreator }) {
  const [players, setPlayers] = useState([]);

  useEffect(() => {
    socket.on("playerList", (list) => setPlayers(list));
    return () => socket.off("playerList");
  }, []);

  const startGame = () => {
    if (isCreator) {
      socket.emit("startGame", { roomId });
      //setScreen("game");
    }
  };


  useEffect(() => {
    socket.on("gameStarted", () => {
      setScreen("game");  // <-- switch to GameScreen
    });

    return () => socket.off("gameStarted");
  }, [setScreen]);



  return (
    <div>
      <h2>Lobby - Room {roomId}</h2>
      <ul>
        {players.map((p, i) => <li key={i}>{p}</li>)}
      </ul>
      {isCreator && (
        <div>
          <button onClick={startGame}>Start Game</button>
          <button>Edit Rules</button>
        </div>
      )}
      {!isCreator && <p>Waiting for the creator to start the game...</p>}
    </div>
  );
}
