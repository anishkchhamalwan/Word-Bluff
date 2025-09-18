
export default function LandingScreen({setScreen, setIsCreator}) {
  return (
    <div className="landing-screen">
      <h1>Welcome to Word Bluff!</h1>
      <p>Get ready to play and have fun.</p>
      <button onClick={()=> {
        setIsCreator(true); setScreen("setup");
      }}>
        Create Room
      </button>

      <button onClick={()=> {
        setIsCreator(false); setScreen("setup");
      }}>
        Join Room
      </button>

    <footer className="footer" style={{ background: "#222", color: "#fff", padding: "10px", marginTop: "20px" }}>
      <p>© by Anishk Chhamalwan 2025. Built with love .</p>
    </footer>
    </div>
  )
}