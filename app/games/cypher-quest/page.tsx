"use client";

import { useState, useEffect } from "react";
import { Card } from "../../../components/ui/card";
import { Button } from "../../../components/ui/button";
import { Puzzle, Clock } from "lucide-react";
import { Badge } from "../../../components/ui/badge";

// --- Types ---
interface PuzzlePiece {
  id: number;
  content: string;
  correctX: number;
  correctY: number;
  currentX: number;
  currentY: number;
  isPlaced: boolean;
}

interface CypherQuestProps {
  onScoreUpdate: (score: number) => void;
  isGameActive: boolean;
  timeRemaining: number;
}

// --- Game Component ---
function CypherQuest({
  onScoreUpdate,
  isGameActive,
  timeRemaining,
}: CypherQuestProps) {
  const [currentLevel, setCurrentLevel] = useState(1);
  const [puzzlePieces, setPuzzlePieces] = useState<PuzzlePiece[]>([]);
  const [score, setScore] = useState(0);

  const puzzles = [
    {
      level: 1,
      gridSize: 3,
      solution: [
        ["🔐", "🔑", "💻"],
        ["📊", "🔍", "📈"],
        ["🛡️", "⚡", "🎯"],
      ],
      password: "SECURE",
    },
  ];

  const currentPuzzle = puzzles[currentLevel - 1];

  // --- Initialize Puzzle ---
  const initializePuzzle = () => {
    if (!currentPuzzle) return;

    const pieces: PuzzlePiece[] = [];
    let id = 0;

    for (let y = 0; y < currentPuzzle.gridSize; y++) {
      for (let x = 0; x < currentPuzzle.gridSize; x++) {
        pieces.push({
          id: id++,
          content: currentPuzzle.solution[y][x],
          correctX: x,
          correctY: y,
          currentX: -1,
          currentY: -1,
          isPlaced: false,
        });
      }
    }

    // 🔀 shuffle kar do
    const shuffled = [...pieces].sort(() => Math.random() - 0.5);
    setPuzzlePieces(shuffled);
  };

  useEffect(() => {
    initializePuzzle();
  }, [currentLevel]);

  // --- Drag Handlers ---
  const onDragStart = (e: React.DragEvent<HTMLDivElement>, id: number) => {
    e.dataTransfer.setData("pieceId", id.toString());
  };

  const onDrop = (e: React.DragEvent<HTMLDivElement>, x: number, y: number) => {
    const pieceId = parseInt(e.dataTransfer.getData("pieceId"), 10);
    setPuzzlePieces((prev) =>
      prev.map((p) => {
        if (p.id === pieceId) {
          const isCorrect = p.correctX === x && p.correctY === y;
          if (isCorrect) {
            setScore((s) => s + 10);
            return { ...p, currentX: x, currentY: y, isPlaced: true };
          }
        }
        return p;
      })
    );
  };

  // --- Reset Puzzle ---
  const resetPuzzle = () => {
    initializePuzzle();
    setScore(0);
  };

  return (
    <Card className="backdrop-blur-xl bg-slate-900/50 border-slate-800/50 p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <Puzzle className="w-6 h-6 text-slate-300" />
          <h2 className="text-xl font-bold text-slate-100">Cypher Quest</h2>
          <Badge className="bg-slate-700 text-slate-100 border border-slate-600">
            Level {currentLevel}
          </Badge>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 text-slate-400">
            <Clock className="w-4 h-4" />
            <span>
              {Math.floor(timeRemaining / 60)}:
              {(timeRemaining % 60).toString().padStart(2, "0")}
            </span>
          </div>
          <Badge className="bg-slate-600 text-slate-100 border border-slate-500">
            {score} pts
          </Badge>
        </div>
      </div>

      {/* Reset Button */}
      <Button onClick={resetPuzzle} className="mb-4">
        Reset Puzzle
      </Button>

      {/* Puzzle Grid */}
      <div
        className="grid gap-2 mb-6"
        style={{
          gridTemplateColumns: `repeat(${currentPuzzle.gridSize}, 80px)`,
        }}
      >
        {Array.from({ length: currentPuzzle.gridSize }).map((_, y) =>
          Array.from({ length: currentPuzzle.gridSize }).map((_, x) => {
            const placedPiece = puzzlePieces.find(
              (p) => p.currentX === x && p.currentY === y && p.isPlaced
            );
            return (
              <div
                key={`${x}-${y}`}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => onDrop(e, x, y)}
                className="w-20 h-20 border border-slate-600 rounded-lg flex items-center justify-center bg-slate-800/50"
              >
                {placedPiece ? placedPiece.content : ""}
              </div>
            );
          })
        )}
      </div>

      {/* Pieces to drag */}
      <div className="flex flex-wrap gap-2">
        {puzzlePieces
          .filter((p) => !p.isPlaced)
          .map((piece) => (
            <div
              key={piece.id}
              draggable
              onDragStart={(e) => onDragStart(e, piece.id)}
              className="w-16 h-16 flex items-center justify-center bg-blue-600 rounded-lg text-2xl cursor-move"
            >
              {piece.content}
            </div>
          ))}
      </div>
    </Card>
  );
}

// --- Default Export for Next.js Page ---
export default function CypherQuestPage() {
  return (
    <CypherQuest
      onScoreUpdate={() => {}}
      isGameActive={true}
      timeRemaining={300}
    />
  );
}
