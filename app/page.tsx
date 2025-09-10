'use client'

import { useState, useEffect } from 'react'
import { Navbar } from '@/components/Navbar'
import { Leaderboard } from '@/components/Leaderboard'
import { AdminPanel } from '@/components/AdminPanel'
import CodeBreaker from '@/components/games/CodeBreaker'
import EmojiTech from '@/components/games/EmojiTech'
import { PhotoHunt } from '@/components/games/CypherQuest'

interface Player {
  id: string
  name: string
  score: number
  game: string
  level: number
}

interface GameSession {
  isActive: boolean
  isPaused: boolean
  timeRemaining: number
  playersConnected: number
  currentRound: number
}

export default function App() {
  const [activeGame, setActiveGame] = useState('cypher')
  const [gameSession, setGameSession] = useState<GameSession>({
    isActive: false,
    isPaused: false,
    timeRemaining: 300,
    playersConnected: 12,
    currentRound: 1,
  })

  const [players, setPlayers] = useState<Player[]>([
    { id: '1', name: 'Alice Chen', score: 850, game: 'cypher', level: 3 },
    { id: '2', name: 'Bob Kumar', score: 720, game: 'cypher', level: 2 },
    { id: '3', name: 'Carol Zhang', score: 950, game: 'emoji', level: 1 },
    { id: '4', name: 'David Park', score: 680, game: 'emoji', level: 1 },
    { id: '5', name: 'Eve Wilson', score: 1100, game: 'codebreaker', level: 1 },
    { id: '6', name: 'Frank Miller', score: 590, game: 'codebreaker', level: 1 },
    { id: '7', name: 'Grace Liu', score: 780, game: 'cypher', level: 2 },
    { id: '8', name: 'Henry Davis', score: 430, game: 'emoji', level: 1 },
  ])

  const [currentPlayerScore, setCurrentPlayerScore] = useState(0)

  // 🔹 Hints dropped by admin (null = hidden)
  const [droppedHints, setDroppedHints] = useState<{ [key: string]: string | null }>({
    cypher: null,
    emoji: null,
    codebreaker: null,
  })

  const dropHint = (game: string, hint: string) => {
    setDroppedHints(prev => ({ ...prev, [game]: hint }))
  }

  const clearHint = (game: string) => {
    setDroppedHints(prev => ({ ...prev, [game]: null }))
  }

  // Timer effect
  useEffect(() => {
    let interval: number | undefined

    if (gameSession.isActive && !gameSession.isPaused && gameSession.timeRemaining > 0) {
      interval = window.setInterval(() => {
        setGameSession(prev => ({
          ...prev,
          timeRemaining: Math.max(0, prev.timeRemaining - 1),
        }))
      }, 1000)
    }

    return () => {
      if (interval) clearInterval(interval)
    }
  }, [gameSession.isActive, gameSession.isPaused, gameSession.timeRemaining])

  // Stop game when timer hits 0
  useEffect(() => {
    if (gameSession.timeRemaining === 0 && gameSession.isActive) {
      setGameSession(prev => ({ ...prev, isActive: false }))
    }
  }, [gameSession.timeRemaining, gameSession.isActive])

  const handleStartGame = () => {
    setGameSession(prev => ({
      ...prev,
      isActive: true,
      isPaused: false,
      timeRemaining: prev.timeRemaining > 0 ? prev.timeRemaining : 300,
    }))
  }

  const handlePauseGame = () => {
    setGameSession(prev => ({ ...prev, isPaused: !prev.isPaused }))
  }

  const handleStopGame = () => {
    setGameSession(prev => ({ ...prev, isActive: false, isPaused: false }))
  }

  const handleResetGame = () => {
    setGameSession({
      isActive: false,
      isPaused: false,
      timeRemaining: 300,
      playersConnected: 12,
      currentRound: 1,
    })
    setCurrentPlayerScore(0)
  }

  const handleScoreUpdate = (score: number) => {
    setCurrentPlayerScore(score)
    setPlayers(prev => {
      const updated = prev.filter(p => p.id !== 'current-player')
      return [
        ...updated,
        { id: 'current-player', name: 'You', score, game: activeGame, level: 1 },
      ].sort((a, b) => b.score - a.score)
    })
  }

  const gameProps = {
    onScoreUpdate: handleScoreUpdate,
    isGameActive: gameSession.isActive && !gameSession.isPaused,
    timeRemaining: gameSession.timeRemaining,
  }

  const renderCurrentGame = () => {
    switch (activeGame) {
      case 'cypher':
        return <PhotoHunt {...gameProps}/>
      case 'emoji':
        return <EmojiTech {...gameProps} />
      case 'codebreaker':
        return <CodeBreaker {...gameProps}/>
      default:
        return <PhotoHunt {...gameProps}/>
    }
  }

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Background */}
      <div className="fixed inset-0 opacity-30">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/50 to-slate-950/50" />
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(148, 163, 184, 0.15) 1px, transparent 0)`,
            backgroundSize: '20px 20px',
          }}
        />
      </div>

      <Navbar activeGame={activeGame} onGameChange={setActiveGame} />

      <div className="relative pt-24 px-6 pb-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Game Area */}
            <div className="lg:col-span-2">{renderCurrentGame()}</div>

            {/* Sidebar */}
            <div className="space-y-6">
              <AdminPanel
                session={gameSession}
                onStartGame={handleStartGame}
                onPauseGame={handlePauseGame}
                onStopGame={handleStopGame}
                onResetGame={handleResetGame}
                activeGame={activeGame}
                dropHint={dropHint}
                clearHint={clearHint}
              />

              <Leaderboard players={players} currentGame={activeGame} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
