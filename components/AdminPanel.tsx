import { Play, Pause, Square, RotateCcw, Users, Clock, Settings, Lightbulb } from 'lucide-react'
import { Button } from './ui/button'
import { Card } from './ui/card'
import { Badge } from './ui/badge'
import { Input } from './ui/input'
import { useState } from 'react'

interface GameSession {
  isActive: boolean
  isPaused: boolean
  timeRemaining: number
  playersConnected: number
  currentRound: number
  hint?: string | null
}

interface AdminPanelProps {
  session: GameSession
  onStartGame: () => void
  onPauseGame: () => void
  onStopGame: () => void
  onResetGame: () => void
  onTriggerHint: (hint: string) => void
  onScheduleHint: (hint: string, delay: number) => void
  onUpdateSettings?: (settings: { duration?: number; maxPlayers?: number }) => void
}

export function AdminPanel({
  session,
  onStartGame,
  onPauseGame,
  onStopGame,
  onResetGame,
  onTriggerHint,
  onScheduleHint,
  onUpdateSettings,
}: AdminPanelProps) {
  const [showSettings, setShowSettings] = useState(false)
  const [hintText, setHintText] = useState('')
  const [hintDelay, setHintDelay] = useState(30)
  const [roundDuration, setRoundDuration] = useState(300) // default 5 min
  const [maxPlayers, setMaxPlayers] = useState(50)

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const getStatusColor = () => {
    if (!session.isActive) return 'bg-slate-600'
    if (session.isPaused) return 'bg-slate-500'
    return 'bg-slate-400'
  }

  const getStatusText = () => {
    if (!session.isActive) return 'Stopped'
    if (session.isPaused) return 'Paused'
    return 'Live'
  }

  return (
    <Card className="backdrop-blur-xl bg-slate-900/50 border-slate-800/50 p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <Settings className="w-6 h-6 text-slate-300" />
          <h2 className="text-xl font-bold text-slate-100">Admin Control</h2>
          <Badge className={`${getStatusColor()} text-slate-100 animate-pulse`}>
            {getStatusText()}
          </Badge>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setShowSettings(!showSettings)}
          className="text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
        >
          <Settings className="w-4 h-4" />
        </Button>
      </div>

      {/* Game Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-slate-800/30 rounded-lg p-3 text-center border border-slate-700/30">
          <Clock className="w-5 h-5 text-slate-400 mx-auto mb-1" />
          <p className="text-sm text-slate-400">Time Left</p>
          <p className="text-slate-100 font-bold">{formatTime(session.timeRemaining)}</p>
        </div>
        <div className="bg-slate-800/30 rounded-lg p-3 text-center border border-slate-700/30">
          <Users className="w-5 h-5 text-slate-400 mx-auto mb-1" />
          <p className="text-sm text-slate-400">Players</p>
          <p className="text-slate-100 font-bold">{session.playersConnected}</p>
        </div>
        <div className="bg-slate-800/30 rounded-lg p-3 text-center border border-slate-700/30">
          <Badge className="w-5 h-5 bg-slate-600 text-slate-100 mx-auto mb-1 flex items-center justify-center rounded-full">
            {session.currentRound}
          </Badge>
          <p className="text-sm text-slate-400">Round</p>
          <p className="text-slate-100 font-bold">#{session.currentRound}</p>
        </div>
      </div>

      {/* Control Buttons */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        {!session.isActive ? (
          <Button
            onClick={onStartGame}
            className="bg-slate-700 hover:bg-slate-600 text-slate-100 border border-slate-600"
          >
            <Play className="w-4 h-4 mr-2" />
            Start Game
          </Button>
        ) : (
          <Button
            onClick={onPauseGame}
            className={`${
              session.isPaused
                ? 'bg-slate-700 hover:bg-slate-600 border-slate-600'
                : 'bg-slate-600 hover:bg-slate-500 border-slate-500'
            } text-slate-100 border`}
          >
            {session.isPaused ? (
              <>
                <Play className="w-4 h-4 mr-2" />
                Resume
              </>
            ) : (
              <>
                <Pause className="w-4 h-4 mr-2" />
                Pause
              </>
            )}
          </Button>
        )}

        <Button
          onClick={onStopGame}
          variant="destructive"
          disabled={!session.isActive}
          className="bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700"
        >
          <Square className="w-4 h-4 mr-2" />
          Stop Game
        </Button>
      </div>

      <Button
        onClick={onResetGame}
        variant="outline"
        className="w-full border-slate-700 text-slate-300 hover:text-slate-100 hover:bg-slate-800/50 mb-6"
      >
        <RotateCcw className="w-4 h-4 mr-2" />
        Reset Session
      </Button>

      {/* Hint Controls */}
      <div className="space-y-3 mb-6">
        <h3 className="text-slate-100 font-medium flex items-center gap-2">
          <Lightbulb className="w-4 h-4 text-yellow-400" /> Hint Control
        </h3>
        <Input
          placeholder="Enter a hint..."
          value={hintText}
          onChange={(e) => setHintText(e.target.value)}
          className="bg-slate-800/50 border-slate-700 text-slate-100"
        />
        <div className="flex gap-2">
          <Input
            type="number"
            placeholder="Delay (s)"
            value={hintDelay}
            onChange={(e) => setHintDelay(Number(e.target.value))}
            className="bg-slate-800/50 border-slate-700 text-slate-100 w-24"
          />
          <Button
            onClick={() => onScheduleHint(hintText, hintDelay)}
            className="bg-slate-700 hover:bg-slate-600 text-slate-100"
          >
            Schedule
          </Button>
          <Button
            onClick={() => onTriggerHint(hintText)}
            className="bg-yellow-500 hover:bg-yellow-400 text-black"
          >
            Drop Now
          </Button>
        </div>
      </div>

      {/* Settings Panel */}
      {showSettings && (
        <div className="mt-6 pt-4 border-t border-slate-800/50 space-y-3">
          <h3 className="text-slate-100 font-medium mb-3">Game Settings</h3>
          <div className="flex justify-between items-center text-slate-400">
            <span>Round Duration (s):</span>
            <Input
              type="number"
              value={roundDuration}
              onChange={(e) => setRoundDuration(Number(e.target.value))}
              onBlur={() => onUpdateSettings?.({ duration: roundDuration })}
              className="w-24 bg-slate-800/50 border-slate-700 text-slate-100"
            />
          </div>
          <div className="flex justify-between items-center text-slate-400">
            <span>Max Players:</span>
            <Input
              type="number"
              value={maxPlayers}
              onChange={(e) => setMaxPlayers(Number(e.target.value))}
              onBlur={() => onUpdateSettings?.({ maxPlayers })}
              className="w-24 bg-slate-800/50 border-slate-700 text-slate-100"
            />
          </div>
        </div>
      )}
    </Card>
  )
}
