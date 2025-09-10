import { useState, useEffect, useCallback } from 'react'
import { Card } from '../ui/card'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Camera, Lock, Unlock, Clock, Lightbulb } from 'lucide-react'
import { Badge } from '../ui/badge'

interface PuzzleLevel {
  id: number
  password: string
  hint: string
  images: string[]
}

interface PhotoHuntProps {
  onScoreUpdate: (score: number) => void
  isGameActive: boolean
  timeRemaining: number
}

export function PhotoHunt({ onScoreUpdate, isGameActive, timeRemaining }: PhotoHuntProps) {
  const [currentLevel, setCurrentLevel] = useState(1)
  const [password, setPassword] = useState('')
  const [score, setScore] = useState(0)
  const [isCompleted, setIsCompleted] = useState(false)
  const [hintRevealed, setHintRevealed] = useState(false)

  const puzzleLevels: PuzzleLevel[] = [
    {
      id: 1,
      password: 'CLOUDSTORAGE',
      hint: 'Remote data storage accessible from anywhere',
      images: [
        'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=300&h=200&fit=crop',
        'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=300&h=200&fit=crop'
      ]
    },
    {
      id: 2,
      password: 'SMARTHOME',
      hint: 'Internet-connected household devices',
      images: [
        'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=300&h=200&fit=crop',
        'https://images.unsplash.com/photo-1511882150382-421056c89033?w=300&h=200&fit=crop'
      ]
    },
    {
      id: 3,
      password: 'CYBERSECURITY',
      hint: 'Protection of internet-connected systems',
      images: [
        'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=300&h=200&fit=crop',
        'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=300&h=200&fit=crop'
      ]
    },
    {
      id: 4,
      password: 'ARTIFICIALINTELLIGENCE',
      hint: 'Machine simulation of human intelligence',
      images: [
        'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=300&h=200&fit=crop',
        'https://images.unsplash.com/photo-1534723328310-e82dad3ee43f?w=300&h=200&fit=crop'
      ]
    }
  ]

  const currentPuzzle = puzzleLevels[currentLevel - 1]

  const initializeGame = useCallback(() => {
    setPassword('')
    setIsCompleted(false)
    setHintRevealed(false)
  }, [])

  useEffect(() => {
    initializeGame()
  }, [currentLevel, initializeGame])

  const submitPassword = () => {
    if (password.trim().toUpperCase() === currentPuzzle.password) {
      setIsCompleted(true)
      const levelScore = currentLevel * 200 + Math.floor(timeRemaining / 10)
      setScore(prev => {
        const newScore = prev + levelScore
        onScoreUpdate(newScore)
        return newScore
      })
    } else {
      alert('❌ Incorrect password! Try again or reveal the hint.')
    }
  }

  const nextLevel = () => {
    if (currentLevel < puzzleLevels.length) {
      setCurrentLevel(prev => prev + 1)
    } else {
      alert('🎉 Congratulations! You completed all levels!')
    }
  }

  const revealHint = () => {
    if (!hintRevealed) {
      setHintRevealed(true)
      setScore(prev => {
        const newScore = prev - 50
        onScoreUpdate(newScore)
        return newScore
      })
    }
  }

  return (
    <Card className="backdrop-blur-xl bg-slate-900/50 border-slate-800/50 p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <Camera className="w-6 h-6 text-slate-300" />
          <h2 className="text-xl font-bold text-slate-100">PhotoHunt</h2>
          <Badge className="bg-slate-700 text-slate-100 border border-slate-600">Level {currentLevel}</Badge>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 text-slate-400">
            <Clock className="w-4 h-4" />
            <span>{Math.floor(timeRemaining / 60)}:{(timeRemaining % 60).toString().padStart(2, '0')}</span>
          </div>
          <Badge className="bg-slate-600 text-slate-100 border border-slate-500">{score} pts</Badge>
        </div>
      </div>

      {!isGameActive ? (
        <div className="text-center py-12 text-slate-400">
          <Camera className="w-16 h-16 mx-auto mb-4 opacity-50" />
          <h3 className="text-xl mb-2">Waiting for Game to Start</h3>
          <p>Combine the images to guess the tech concept!</p>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Image Combination Area */}
          <div className="bg-slate-800/30 rounded-lg p-6 border border-slate-700/30">
            <h3 className="text-slate-100 mb-4">What tech concept do these images represent?</h3>
            <div className="flex flex-wrap justify-center gap-4 mb-4">
              {currentPuzzle.images.map((image, index) => (
                <div key={index} className="relative">
                  <img
                    src={image}
                    alt={`Clue ${index + 1}`}
                    className="w-40 h-32 object-cover rounded-lg border border-slate-600"
                  />
                  {index < currentPuzzle.images.length - 1 && (
                    <div className="absolute -right-5 top-1/2 transform -translate-y-1/2 text-xl text-slate-300">+</div>
                  )}
                </div>
              ))}
            </div>
            <div className="text-center text-slate-400 text-sm">
              Combine these images to form a tech concept
            </div>
          </div>

          {/* Hint Area */}
          {hintRevealed && (
            <div className="bg-slate-800/30 rounded-lg p-4 border border-slate-700/30">
              <div className="flex items-center space-x-2 mb-2">
                <Lightbulb className="w-5 h-5 text-slate-300" />
                <span className="text-slate-300 font-medium">Hint Revealed!</span>
              </div>
              <p className="text-slate-300">{currentPuzzle.hint}</p>
            </div>
          )}

          {/* Password Input */}
          <div className="bg-slate-800/30 rounded-lg p-6 border border-slate-700/30">
            <h3 className="text-slate-100 mb-4">Enter the Tech Concept</h3>
            <div className="flex space-x-2">
              <Input
                type="text"
                placeholder="Based on the images, enter the concept..."
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-slate-800/50 border-slate-700 text-slate-100 placeholder-slate-400"
                onKeyDown={(e) => e.key === 'Enter' && submitPassword()}
                disabled={isCompleted}
              />
              <Button 
                onClick={submitPassword}
                className="bg-slate-700 hover:bg-slate-600 text-slate-100 border border-slate-600"
                disabled={isCompleted || !password.trim()}
              >
                <Lock className="w-4 h-4" />
              </Button>
            </div>

            {!hintRevealed && !isCompleted && (
              <div className="mt-4">
                <Button
                  onClick={revealHint}
                  variant="outline"
                  className="border-slate-600 text-slate-300 hover:text-slate-100 hover:bg-slate-800/50"
                >
                  <Lightbulb className="w-4 h-4 mr-2" />
                  Reveal Hint (-50 pts)
                </Button>
              </div>
            )}
          </div>

          {/* Level Complete Section */}
          {isCompleted && (
            <div className="bg-slate-800/30 border border-slate-700/30 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Unlock className="w-5 h-5 text-slate-300" />
                <span className="text-slate-300 font-medium">Level Complete!</span>
              </div>
              <div className="space-y-3">
                <p className="text-slate-300">
                  ✅ Correct! The tech concept is: <span className="font-bold">{currentPuzzle.password}</span>
                </p>
                <Button 
                  onClick={nextLevel} 
                  className="bg-slate-700 hover:bg-slate-600 text-slate-100 border border-slate-600"
                >
                  {currentLevel < puzzleLevels.length ? 'Next Level' : 'Finish Game'}
                </Button>
              </div>
            </div>
          )}
        </div>
      )}
    </Card>
  )
}
