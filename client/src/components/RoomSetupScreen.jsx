import socket from "../socket";

export default function RoomSetupScreen({
  setScreen, nickname, setNickname, roomId, setRoomId, isCreator
}) {
  const handleSubmit = () => {
    if (!nickname || !roomId) {
      alert("Enter both nickname and room ID");
      return;
    }
    socket.emit("joinRoom", { roomId, nickname });
    setScreen("lobby");
  };

  return (
    <div>
      <h2>{isCreator ? "Create a Room" : "Join a Room"}</h2>
      <input
        type="text"
        placeholder="Nickname"
        value={nickname}
        onChange={(e) => setNickname(e.target.value)}
      />
      <input
        type="text"
        placeholder="Room ID"
        value={roomId}
        onChange={(e) => setRoomId(e.target.value)}
      />
      <button onClick={handleSubmit}>
        {isCreator ? "Create Room" : "Join Room"}
      </button>
    </div>
  );
}
