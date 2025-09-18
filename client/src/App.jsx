import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Game from './components/GameScreen'
import LandingScreen from './components/LandingScreen'
import RoomSetupScreen from './components/RoomSetupScreen'
import LobbyScreen from './components/LobbyScreen'
import GameScreen from './components/GameScreen'

function App() {
  const [screen, setScreen] = useState("landing")
  const [nickname, setNickname] = useState("")
  const [roomId, setRoomId] = useState("")
  const [isCreator, setIsCreator] = useState(false)

  return (
    <>
      <div>
        {screen === "landing" && (<LandingScreen 
        setScreen={setScreen} 
        setIsCreator ={setIsCreator} 
        /> ) }

        {screen === "setup" && (
        <RoomSetupScreen
          setScreen={setScreen}
          nickname={nickname}
          setNickname={setNickname}
          roomId={roomId}
          setRoomId={setRoomId}
          isCreator={isCreator}
        />
      )}

      {screen === "lobby" && (
        <LobbyScreen
          setScreen={setScreen}
          roomId={roomId}
          nickname={nickname}
          isCreator={isCreator}
        />
      )}

      {screen === "game" && (
        <GameScreen roomId={roomId} nickname={nickname} />
      )}
      </div>
    </>
  )
}

export default App
