"use client"
import { useState, useEffect } from 'react'
import { Card } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'
import { Input } from '../../../components/ui/input'
import { Code, Clock, Shuffle, CheckCircle, XCircle } from 'lucide-react'
import { Badge } from '../../../components/ui/badge'

interface CodeTerm {
  id: number
  original: string
  scrambled: string
  difficulty: 'easy' | 'medium' | 'hard'
  points: number
  category: string
  hint: string
}

interface CodeBreakerProps {
  onScoreUpdate: (score: number) => void
  isGameActive: boolean
  timeRemaining: number
}

export function CodeBreaker({ onScoreUpdate, isGameActive, timeRemaining }: CodeBreakerProps) {
  const [currentTerm, setCurrentTerm] = useState<CodeTerm | null>(null)
  const [userAnswer, setUserAnswer] = useState('')
  const [score, setScore] = useState(0)
  const [streak, setStreak] = useState(0)
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null)
  const [showHint, setShowHint] = useState(false)
  const [solvedTerms, setSolvedTerms] = useState<number[]>([])
  const [lives, setLives] = useState(3)

  const terms: CodeTerm[] = [
    {
      id: 1,
      original: 'ALGORITHM',
      scrambled: 'HTMIROGLA',
      difficulty: 'easy',
      points: 100,
      category: 'Basics',
      hint: 'Step-by-step procedure for solving problems'
    },
    {
      id: 2,
      original: 'VARIABLE',
      scrambled: 'AIRBEVAL',
      difficulty: 'easy',
      points: 100,
      category: 'Basics',
      hint: 'Storage container for data values'
    },
    {
      id: 3,
      original: 'FUNCTION',
      scrambled: 'UNCFOINT',
      difficulty: 'easy',
      points: 100,
      category: 'Basics',
      hint: 'Reusable block of code that performs a task'
    },
    {
      id: 4,
      original: 'RECURSION',
      scrambled: 'SRIONUCRE',
      difficulty: 'medium',
      points: 150,
      category: 'Concepts',
      hint: 'Function calling itself repeatedly'
    },
    {
      id: 5,
      original: 'POLYMORPHISM',
      scrambled: 'HPRMSOMYIPOL',
      difficulty: 'hard',
      points: 250,
      category: 'OOP',
      hint: 'Objects taking multiple forms'
    },
    {
      id: 6,
      original: 'INHERITANCE',
      scrambled: 'EHCNEIITARN',
      difficulty: 'medium',
      points: 150,
      category: 'OOP',
      hint: 'Class acquiring properties from another class'
    },
    {
      id: 7,
      original: 'ENCAPSULATION',
      scrambled: 'TNAULOCAPSINE',
      difficulty: 'hard',
      points: 250,
      category: 'OOP',
      hint: 'Bundling data and methods together'
    },
    {
      id: 8,
      original: 'BINARY',
      scrambled: 'NARYBI',
      difficulty: 'easy',
      points: 100,
      category: 'Data',
      hint: 'Base-2 number system'
    },
    {
      id: 9,
      original: 'DEBUGGING',
      scrambled: 'EBUGGNGID',
      difficulty: 'medium',
      points: 150,
      category: 'Development',
      hint: 'Finding and fixing errors in code'
    },
    {
      id: 10,
      original: 'COMPILATION',
      scrambled: 'LOIATINOCMP',
      difficulty: 'hard',
      points: 250,
      category: 'Development',
      hint: 'Converting source code to machine code'
    }
  ]

  useEffect(() => {
    if (isGameActive && !currentTerm) {
      loadNextTerm()
    }
  }, [isGameActive])

  const scrambleWord = (word: string) => {
    const letters = word.split('')
    for (let i = letters.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[letters[i], letters[j]] = [letters[j], letters[i]]
    }
    return letters.join('')
  }

  const loadNextTerm = () => {
    const availableTerms = terms.filter(t => !solvedTerms.includes(t.id))
    if (availableTerms.length > 0 && lives > 0) {
      const randomTerm = availableTerms[Math.floor(Math.random() * availableTerms.length)]
      let newScrambled = scrambleWord(randomTerm.original)
      while (newScrambled === randomTerm.original && randomTerm.original.length > 3) {
        newScrambled = scrambleWord(randomTerm.original)
      }
      setCurrentTerm({ ...randomTerm, scrambled: newScrambled })
      setUserAnswer('')
      setFeedback(null)
      setShowHint(false)
    } else {
      setCurrentTerm(null)
    }
  }

  const checkAnswer = () => {
    if (!currentTerm) return

    const isCorrect = userAnswer.toLowerCase().trim() === currentTerm.original.toLowerCase()
    
    if (isCorrect) {
      setFeedback('correct')
      const streakBonus = streak >= 3 ? Math.floor(currentTerm.points * 0.3) : 0
      const totalPoints = currentTerm.points + streakBonus
      setScore(prev => prev + totalPoints)
      setStreak(prev => prev + 1)
      setSolvedTerms(prev => [...prev, currentTerm.id])
      onScoreUpdate(score + totalPoints)
      
      setTimeout(() => {
        loadNextTerm()
      }, 2000)
    } else {
      setFeedback('incorrect')
      setStreak(0)
      setLives(prev => prev - 1)
      
      setTimeout(() => {
        if (lives - 1 > 0) {
          setFeedback(null)
        } else {
          setCurrentTerm(null)
        }
      }, 2000)
    }
  }

  const reshuffleLetters = () => {
    if (currentTerm) {
      let newScrambled = scrambleWord(currentTerm.original)
      while (newScrambled === currentTerm.scrambled && currentTerm.original.length > 3) {
        newScrambled = scrambleWord(currentTerm.original)
      }
      setCurrentTerm({ ...currentTerm, scrambled: newScrambled })
    }
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'bg-slate-600 border-slate-500'
      case 'medium': return 'bg-slate-500 border-slate-400'
      case 'hard': return 'bg-slate-700 border-slate-600'
      default: return 'bg-slate-600 border-slate-500'
    }
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Basics': return 'bg-slate-600 border-slate-500'
      case 'Concepts': return 'bg-slate-700 border-slate-600'
      case 'OOP': return 'bg-slate-500 border-slate-400'
      case 'Data': return 'bg-slate-600 border-slate-500'
      case 'Development': return 'bg-slate-700 border-slate-600'
      default: return 'bg-slate-600 border-slate-500'
    }
  }

  if (!isGameActive) {
    return (
      <Card className="backdrop-blur-xl bg-slate-900/50 border-slate-800/50 p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <Code className="w-6 h-6 text-slate-300" />
            <h2 className="text-xl font-bold text-slate-100">Code Breaker</h2>
          </div>
        </div>
        <div className="text-center py-12 text-slate-400">
          <Code className="w-16 h-16 mx-auto mb-4 opacity-50" />
          <h3 className="text-xl mb-2">Waiting for Game to Start</h3>
          <p>Unscramble programming terms as fast as you can!</p>
        </div>
      </Card>
    )
  }

  if (lives === 0) {
    return (
      <Card className="backdrop-blur-xl bg-slate-900/50 border-slate-800/50 p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <Code className="w-6 h-6 text-slate-300" />
            <h2 className="text-xl font-bold text-slate-100">Code Breaker</h2>
          </div>
        </div>
        <div className="text-center py-12">
          <XCircle className="w-16 h-16 mx-auto mb-4 text-slate-400" />
          <h3 className="text-xl text-slate-100 mb-2">Game Over!</h3>
          <p className="text-slate-400 mb-4">You've run out of lives.</p>
          <div className="space-y-2">
            <Badge className="bg-slate-600 text-slate-100 text-lg p-2 border border-slate-500">Final Score: {score} points</Badge>
            <p className="text-slate-400">Solved: {solvedTerms.length} / {terms.length} terms</p>
          </div>
        </div>
      </Card>
    )
  }

  if (!currentTerm) {
    return (
      <Card className="backdrop-blur-xl bg-slate-900/50 border-slate-800/50 p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <Code className="w-6 h-6 text-slate-300" />
            <h2 className="text-xl font-bold text-slate-100">Code Breaker</h2>
          </div>
        </div>
        <div className="text-center py-12">
          <CheckCircle className="w-16 h-16 mx-auto mb-4 text-slate-300" />
          <h3 className="text-xl text-slate-100 mb-2">All Terms Solved!</h3>
          <p className="text-slate-400 mb-4">Congratulations! You've unscrambled all programming terms.</p>
          <Badge className="bg-slate-600 text-slate-100 text-lg p-2 border border-slate-500">Final Score: {score} points</Badge>
        </div>
      </Card>
    )
  }

  return (
    <Card className="backdrop-blur-xl bg-slate-900/50 border-slate-800/50 p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <Code className="w-6 h-6 text-slate-300" />
          <h2 className="text-xl font-bold text-slate-100">Code Breaker</h2>
          {streak > 1 && (
            <Badge className="bg-slate-700 text-slate-100 animate-pulse border border-slate-600">
              {streak}x Streak!
            </Badge>
          )}
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 text-slate-400">
            <Clock className="w-4 h-4" />
            <span>{Math.floor(timeRemaining / 60)}:{(timeRemaining % 60).toString().padStart(2, '0')}</span>
          </div>
          <div className="flex space-x-1">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className={`w-3 h-3 rounded-full ${
                  i < lives ? 'bg-slate-400' : 'bg-slate-700'
                }`}
              />
            ))}
          </div>
          <Badge className="bg-slate-600 text-slate-100 border border-slate-500">{score} pts</Badge>
        </div>
      </div>

      <div className="space-y-6">
        {/* Term Display */}
        <div className="text-center bg-slate-800/30 rounded-lg p-8 border border-slate-700/30">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Badge className={`${getDifficultyColor(currentTerm.difficulty)} text-slate-100`}>
              {currentTerm.difficulty.toUpperCase()}
            </Badge>
            <Badge className={`${getCategoryColor(currentTerm.category)} text-slate-100`}>
              {currentTerm.category}
            </Badge>
            <Badge className="bg-slate-700 text-slate-100 border border-slate-600">
              {currentTerm.points} pts
            </Badge>
          </div>
          
          <div className="mb-6">
            <p className="text-slate-400 mb-2">Unscramble this programming term:</p>
            <div className="text-4xl font-mono text-slate-100 bg-slate-800/50 rounded-lg p-4 border border-slate-700">
              {currentTerm.scrambled.split('').map((letter, index) => (
                <span
                  key={index}
                  className="inline-block mx-1 p-2 bg-slate-700/50 rounded border border-slate-600"
                >
                  {letter}
                </span>
              ))}
            </div>
          </div>
          
          <div className="space-y-4">
            <Input
              type="text"
              placeholder="Enter the unscrambled word..."
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              className="bg-slate-800/50 border-slate-700 text-slate-100 placeholder-slate-400 text-center text-lg"
              onKeyPress={(e) => e.key === 'Enter' && checkAnswer()}
              disabled={feedback !== null}
            />
            
            <div className="flex space-x-2 justify-center">
              <Button
                onClick={checkAnswer}
                disabled={!userAnswer.trim() || feedback !== null}
                className="bg-slate-700 hover:bg-slate-600 text-slate-100 border border-slate-600"
              >
                <CheckCircle className="w-4 h-4 mr-2" />
                Submit
              </Button>
              
              <Button
                onClick={reshuffleLetters}
                variant="outline"
                className="border-slate-700 text-slate-300 hover:text-slate-100 hover:bg-slate-800/50"
                disabled={feedback !== null}
              >
                <Shuffle className="w-4 h-4 mr-2" />
                Reshuffle
              </Button>
              
              <Button
                onClick={() => setShowHint(!showHint)}
                variant="outline"
                className="border-slate-700 text-slate-300 hover:text-slate-100 hover:bg-slate-800/50"
              >
                💡 Hint
              </Button>
            </div>
            
            {showHint && (
              <div className="bg-slate-800/30 border border-slate-700/30 rounded-lg p-3">
                <p className="text-slate-300 text-sm">{currentTerm.hint}</p>
              </div>
            )}
          </div>
        </div>

        {/* Feedback */}
        {feedback && (
          <div className={`text-center p-4 rounded-lg border ${
            feedback === 'correct' 
              ? 'bg-slate-800/30 border-slate-700/30' 
              : 'bg-slate-800/50 border-slate-700/50'
          }`}>
            <div className="flex items-center justify-center space-x-2 mb-2">
              {feedback === 'correct' ? (
                <CheckCircle className="w-6 h-6 text-slate-300" />
              ) : (
                <XCircle className="w-6 h-6 text-slate-400" />
              )}
              <span className={`font-medium ${
                feedback === 'correct' ? 'text-slate-300' : 'text-slate-400'
              }`}>
                {feedback === 'correct' ? 'Correct!' : 'Incorrect!'}
              </span>
            </div>
            {feedback === 'correct' ? (
              <p className="text-slate-300">
                +{currentTerm.points} points{streak >= 3 && ` (+${Math.floor(currentTerm.points * 0.3)} streak bonus!)`}
              </p>
            ) : (
              <div className="text-slate-400">
                <p>The answer was: <span className="font-medium">{currentTerm.original}</span></p>
                <p className="text-sm">Lives remaining: {lives - 1}</p>
              </div>
            )}
          </div>
        )}

        {/* Progress */}
        <div className="text-center text-sm text-slate-400">
          Solved: {solvedTerms.length} / {terms.length} terms
        </div>
      </div>
    </Card>
  )
}

// keep everything above as it is...

export default function CodeBreakerPage() {
  return (
    <CodeBreaker
      onScoreUpdate={() => {}}
      isGameActive={true}
      timeRemaining={300}
    />
  )
}
