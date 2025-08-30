"use client"
import { useState, useEffect } from 'react'
import { Card } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'
import { Input } from '../../../components/ui/input'
import { Smile, Clock, Zap, CheckCircle, XCircle } from 'lucide-react'
import { Badge } from '../../../components/ui/badge'

interface EmojiChallenge {
  id: number
  emojis: string
  answer: string
  difficulty: 'easy' | 'medium' | 'hard'
  points: number
  hint: string
}

interface EmojiTechProps {
  onScoreUpdate: (score: number) => void
  isGameActive: boolean
  timeRemaining: number
}

export function EmojiTech({ onScoreUpdate, isGameActive, timeRemaining }: EmojiTechProps) {
  const [currentChallenge, setCurrentChallenge] = useState<EmojiChallenge | null>(null)
  const [userAnswer, setUserAnswer] = useState('')
  const [score, setScore] = useState(0)
  const [streak, setStreak] = useState(0)
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null)
  const [showHint, setShowHint] = useState(false)
  const [completedChallenges, setCompletedChallenges] = useState<number[]>([])

  const challenges: EmojiChallenge[] = [
    {
      id: 1,
      emojis: '🤖🧠',
      answer: 'artificial intelligence',
      difficulty: 'easy',
      points: 100,
      hint: 'Technology that mimics human intelligence'
    },
    {
      id: 2,
      emojis: '☁️💾',
      answer: 'cloud storage',
      difficulty: 'easy',
      points: 100,
      hint: 'Remote data storage service'
    },
    {
      id: 3,
      emojis: '🔐🔑',
      answer: 'encryption',
      difficulty: 'medium',
      points: 150,
      hint: 'Process of securing data'
    },
    {
      id: 4,
      emojis: '🌐💻',
      answer: 'web development',
      difficulty: 'medium',
      points: 150,
      hint: 'Creating websites and web applications'
    },
    {
      id: 5,
      emojis: '⛓️📊',
      answer: 'blockchain',
      difficulty: 'medium',
      points: 150,
      hint: 'Distributed ledger technology'
    },
    {
      id: 6,
      emojis: '🚀📱',
      answer: 'mobile app',
      difficulty: 'easy',
      points: 100,
      hint: 'Software for smartphones'
    },
    {
      id: 7,
      emojis: '🔍📈',
      answer: 'data analytics',
      difficulty: 'hard',
      points: 200,
      hint: 'Examining data to draw conclusions'
    },
    {
      id: 8,
      emojis: '🎮🕹️',
      answer: 'game development',
      difficulty: 'medium',
      points: 150,
      hint: 'Creating video games'
    },
    {
      id: 9,
      emojis: '🔊🎵',
      answer: 'audio processing',
      difficulty: 'hard',
      points: 200,
      hint: 'Manipulating sound signals'
    },
    {
      id: 10,
      emojis: '👁️🖼️',
      answer: 'computer vision',
      difficulty: 'hard',
      points: 200,
      hint: 'Teaching computers to see'
    }
  ]

  useEffect(() => {
    if (isGameActive && !currentChallenge) {
      loadNextChallenge()
    }
  }, [isGameActive])

  const loadNextChallenge = () => {
    const availableChallenges = challenges.filter(c => !completedChallenges.includes(c.id))
    if (availableChallenges.length > 0) {
      const randomChallenge = availableChallenges[Math.floor(Math.random() * availableChallenges.length)]
      setCurrentChallenge(randomChallenge)
      setUserAnswer('')
      setFeedback(null)
      setShowHint(false)
    } else {
      setCurrentChallenge(null)
    }
  }

const checkAnswer = () => {
  if (!currentChallenge) return;

  const isCorrect =
    userAnswer.toLowerCase().trim() === currentChallenge.answer.toLowerCase();

  if (isCorrect) {
    setFeedback("correct");
    const bonusPoints = streak >= 3 ? Math.floor(currentChallenge.points * 0.5) : 0;
    const totalPoints = currentChallenge.points + bonusPoints;

    setScore((prev) => {
      const newScore = prev + totalPoints;
      onScoreUpdate(newScore); // ✅ ab hamesha latest score milega
      return newScore;
    });

    setStreak((prev) => prev + 1);
    setCompletedChallenges((prev) => [...prev, currentChallenge.id]);

    setTimeout(() => {
      loadNextChallenge();
    }, 2000);
  } else {
    setFeedback("incorrect");
    setStreak(0);

    setTimeout(() => {
      setFeedback(null);
      loadNextChallenge(); // ❌ galat hone ke baad bhi agla challenge load hoga
    }, 2000);
  }
};


  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'bg-slate-600 border-slate-500'
      case 'medium': return 'bg-slate-500 border-slate-400'
      case 'hard': return 'bg-slate-700 border-slate-600'
      default: return 'bg-slate-600 border-slate-500'
    }
  }

  const getStreakMultiplier = () => {
    if (streak >= 5) return '🔥 Fire Streak!'
    if (streak >= 3) return '⚡ Hot Streak!'
    if (streak >= 2) return '✨ Good Streak!'
    return ''
  }

  return (
    <Card className="backdrop-blur-xl bg-slate-900/50 border-slate-800/50 p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <Smile className="w-6 h-6 text-slate-300" />
          <h2 className="text-xl font-bold text-slate-100">Emoji Tech</h2>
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
          <Badge className="bg-slate-600 text-slate-100 border border-slate-500">{score} pts</Badge>
        </div>
      </div>

      {!isGameActive ? (
        <div className="text-center py-12 text-slate-400">
          <Smile className="w-16 h-16 mx-auto mb-4 opacity-50" />
          <h3 className="text-xl mb-2">Waiting for Game to Start</h3>
          <p>Decode emoji combinations to tech terms and earn points!</p>
        </div>
      ) : !currentChallenge ? (
        <div className="text-center py-12">
          <CheckCircle className="w-16 h-16 mx-auto mb-4 text-slate-300" />
          <h3 className="text-xl text-slate-100 mb-2">All Challenges Completed!</h3>
          <p className="text-slate-400">Amazing work! You've decoded all emoji challenges.</p>
          <div className="mt-4">
            <Badge className="bg-slate-600 text-slate-100 text-lg p-2 border border-slate-500">Final Score: {score} points</Badge>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Challenge Display */}
          <div className="text-center bg-slate-800/30 rounded-lg p-8 border border-slate-700/30">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Badge className={`${getDifficultyColor(currentChallenge.difficulty)} text-slate-100`}>
                {currentChallenge.difficulty.toUpperCase()}
              </Badge>
              <Badge className="bg-slate-700 text-slate-100 border border-slate-600">
                {currentChallenge.points} pts
              </Badge>
            </div>
            
            <div className="text-6xl mb-6">{currentChallenge.emojis}</div>
            
            {getStreakMultiplier() && (
              <div className="text-slate-300 font-medium mb-4">
                {getStreakMultiplier()}
              </div>
            )}
            
            <div className="space-y-4">
              <Input
                type="text"
                placeholder="What tech term do these emojis represent?"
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
                  <Zap className="w-4 h-4 mr-2" />
                  Submit Answer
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
                  <p className="text-slate-300 text-sm">{currentChallenge.hint}</p>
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
                  +{currentChallenge.points} points{streak >= 3 && ` (+${Math.floor(currentChallenge.points * 0.5)} streak bonus!)`}
                </p>
              ) : (
                <p className="text-slate-400">
                  The answer was: <span className="font-medium">{currentChallenge.answer}</span>
                </p>
              )}
            </div>
          )}

          {/* Progress */}
          <div className="text-center text-sm text-slate-400">
            Completed: {completedChallenges.length} / {challenges.length} challenges
          </div>
        </div>
      )}
    </Card>
  )
}

export default function EmojiTechPage() {
  return (
    <EmojiTech
      onScoreUpdate={() => {}}
      isGameActive={true}
      timeRemaining={300}
    />
  );
}