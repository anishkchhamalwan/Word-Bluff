import { useState, useEffect } from "react";
import socket from "../socket";

export default function GameScreen({ roomId, nickname }) {
  const [messages, setMessages] = useState([]);
  //const [word, setWord] = useState("");
  const [players, setPlayers] = useState([]);
  const [fragment, setFragment] = useState("");
  const [currentTurn, setCurrentTurn] = useState("");
  const [letter, setLetter] = useState("");
  const [side, setSide] = useState("end"); // "front" or "end"
  const [targetWord, setTargetWord] = useState("");

  useEffect(() => {
    socket.on("playerList", (list) => setPlayers(list));
    socket.emit("getPlayerList", { roomId });

    return () => socket.off("playerList");
  }, [roomId]);

  useEffect(() => {
    socket.on("message", (msg) => setMessages((prev) => [...prev, msg]));
    return () => socket.off("message");
  }, []);

    useEffect(() => {
    socket.on("updateFragment", (frag) => setFragment(frag));
    return () => socket.off("updateFragment");
  }, []);

  useEffect(() => {
    socket.on("nextTurn", ({ nickname, fragment }) => {
      setCurrentTurn(nickname);
      setFragment(fragment);
    });
    return () => socket.off("nextTurn");
  }, []);

  useEffect(() => {
    socket.on("gameOver", ({ winner }) => {
      alert(`Game Over! Winner: ${winner}`);
    });
    return () => socket.off("gameOver");
  }, []);


    const playMove = () => {
    if (!letter.trim() || !targetWord.trim()) return;
    socket.emit("playMove", { roomId, nickname, letter, side, targetWord });
    setLetter("");
    setTargetWord("");
  };

  const callBluff = () => {
    socket.emit("callBluff", { roomId, challenger: nickname });
  };


  const playWord = () => {
    if (!word.trim()) return;
    socket.emit("playWord", { roomId, nickname, word });
    setWord("");
  };

  return (
    <div>
      <h2>Game Room {roomId}</h2>
      <h3>Current Fragment: {fragment}</h3>
      <h4>Current Turn: {currentTurn}</h4>


      <ul>
        {Array.isArray(players) &&
          players.map((p, i) => (
            <li
              key={i}
              style={{
                fontWeight: p === currentTurn ? "bold" : "normal",
                color: p === currentTurn ? "green" : "black",
              }}
            >
              {p}
            </li>
          ))}
      </ul>

      {currentTurn === nickname ? (
        <div>
          <input
            type="text"
            value={letter}
            onChange={(e) => setLetter(e.target.value)}
            placeholder="Enter a single letter"
            maxLength={1}
          />
          <select value={side} onChange={(e) => setSide(e.target.value)}>
            <option value="front">Front</option>
            <option value="end">End</option>
          </select>
          <input
            type="text"
            value={targetWord}
            onChange={(e) => setTargetWord(e.target.value)}
            placeholder="Declare a target word"
          />
          <button onClick={playMove}>Play Move</button>
        </div>
      ) : (
        <button onClick={callBluff}>Call Bluff</button>
      )}

      <h4>Game Log</h4>
      <ul>
        {messages.map((m, i) => (
          <li key={i}>{m}</li>
        ))}
      </ul>
    </div>
  );


  //     <input
  //       type="text"
  //       value={word}
  //       onChange={(e) => setWord(e.target.value)}
  //       placeholder="Enter a word"
  //     />
  //     <button onClick={playWord}>Play</button>
      
  //     <ul>
  //       {messages.map((m, i) => <li key={i}>{m}</li>)}
  //     </ul>
  //   </div>
  // );
}
