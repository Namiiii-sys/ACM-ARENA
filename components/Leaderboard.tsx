import { Trophy, Medal, Award } from 'lucide-react'
import { Card } from './ui/card'

interface Player {
  id: string
  name: string
  score: number
  game: string
  level: number
}

interface LeaderboardProps {
  players: Player[]
  currentGame: string
}

export function Leaderboard({ players, currentGame }: LeaderboardProps) {
  const sortedPlayers = players
    .filter(player => player.game === currentGame)
    .sort((a, b) => b.score - a.score)
    .slice(0, 10)

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="w-5 h-5 text-slate-300" />
      case 2:
        return <Medal className="w-5 h-5 text-slate-400" />
      case 3:
        return <Award className="w-5 h-5 text-slate-500" />
      default:
        return <span className="w-5 h-5 flex items-center justify-center text-slate-500 font-bold">{rank}</span>
    }
  }

  return (
    <Card className="backdrop-blur-xl bg-slate-900/50 border-slate-800/50 p-6">
      <div className="flex items-center space-x-2 mb-6">
        <Trophy className="w-6 h-6 text-slate-300" />
        <h2 className="text-xl font-bold text-slate-100">Live Leaderboard</h2>
        <div className="w-2 h-2 rounded-full bg-slate-400 animate-pulse" />
      </div>

      <div className="space-y-3">
        {sortedPlayers.length === 0 ? (
          <div className="text-center py-8 text-slate-400">
            <Trophy className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p>No players yet. Start playing to see rankings!</p>
          </div>
        ) : (
          sortedPlayers.map((player, index) => (
            <div
              key={player.id}
              className={`flex items-center justify-between p-3 rounded-lg transition-all duration-300 ${
                index < 3 
                  ? 'bg-slate-800/30 border border-slate-700/50' 
                  : 'bg-slate-800/20 hover:bg-slate-800/30'
              }`}
            >
              <div className="flex items-center space-x-3">
                {getRankIcon(index + 1)}
                <div>
                  <p className="text-slate-100 font-medium">{player.name}</p>
                  <p className="text-sm text-slate-400">Level {player.level}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-slate-100 font-bold">{player.score.toLocaleString()}</p>
                <p className="text-xs text-slate-400">points</p>
              </div>
            </div>
          ))
        )}
      </div>

      {sortedPlayers.length > 0 && (
        <div className="mt-6 pt-4 border-t border-slate-800/50">
          <div className="flex justify-between text-sm text-slate-400">
            <span>Total Players: {sortedPlayers.length}</span>
            <span>Game: {currentGame}</span>
          </div>
        </div>
      )}
    </Card>
  )
}