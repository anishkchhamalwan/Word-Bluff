import { useState, useEffect } from "react";
import socket from "../socket";

export default function GameScreen({ roomId, nickname }) {
  const [messages, setMessages] = useState([]);
  const [word, setWord] = useState("");

  useEffect(() => {
    socket.on("message", (msg) => setMessages((prev) => [...prev, msg]));
    return () => socket.off("message");
  }, []);

  const playWord = () => {
    if (!word.trim()) return;
    socket.emit("playWord", { roomId, nickname, word });
    setWord("");
  };

  return (
    <div>
      <h2>Game Room {roomId}</h2>
      <input
        type="text"
        value={word}
        onChange={(e) => setWord(e.target.value)}
        placeholder="Enter a word"
      />
      <button onClick={playWord}>Play</button>
      <ul>
        {messages.map((m, i) => <li key={i}>{m}</li>)}
      </ul>
    </div>
  );
}
