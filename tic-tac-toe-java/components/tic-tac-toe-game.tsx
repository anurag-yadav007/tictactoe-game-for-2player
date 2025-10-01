"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

type Player = "X" | "O" | null
type Board = Player[]

const WINNING_COMBINATIONS = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
]

export default function TicTacToeGame() {
  const [board, setBoard] = useState<Board>(Array(9).fill(null))
  const [currentPlayer, setCurrentPlayer] = useState<"X" | "O">("X")
  const [winner, setWinner] = useState<Player>(null)
  const [winningLine, setWinningLine] = useState<number[]>([])
  const [scores, setScores] = useState({ X: 0, O: 0, draws: 0 })
  const [isDraw, setIsDraw] = useState(false)

  useEffect(() => {
    const result = checkWinner(board)
    if (result) {
      setWinner(result.winner)
      setWinningLine(result.line)
      if (result.winner) {
        setScores((prev) => ({
          ...prev,
          [result.winner as "X" | "O"]: prev[result.winner as "X" | "O"] + 1,
        }))
      }
    } else if (board.every((cell) => cell !== null)) {
      setIsDraw(true)
      setScores((prev) => ({ ...prev, draws: prev.draws + 1 }))
    }
  }, [board])

  const checkWinner = (board: Board): { winner: Player; line: number[] } | null => {
    for (const combination of WINNING_COMBINATIONS) {
      const [a, b, c] = combination
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return { winner: board[a], line: combination }
      }
    }
    return null
  }

  const handleCellClick = (index: number) => {
    if (board[index] || winner || isDraw) return

    const newBoard = [...board]
    newBoard[index] = currentPlayer
    setBoard(newBoard)
    setCurrentPlayer(currentPlayer === "X" ? "O" : "X")
  }

  const resetGame = () => {
    setBoard(Array(9).fill(null))
    setCurrentPlayer("X")
    setWinner(null)
    setWinningLine([])
    setIsDraw(false)
  }

  const resetScores = () => {
    setScores({ X: 0, O: 0, draws: 0 })
    resetGame()
  }

  return (
    <div className="flex flex-col items-center gap-8 w-full max-w-md">
      <div className="text-center space-y-2">
        <h1 className="text-4xl font-bold text-foreground">Tic Tac Toe</h1>
        <p className="text-muted-foreground">Two Player Game</p>
      </div>

      <Card className="p-6 w-full bg-card shadow-lg">
        <div className="flex justify-around mb-6 text-center">
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Player X</p>
            <p className="text-3xl font-bold text-primary">{scores.X}</p>
          </div>
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Draws</p>
            <p className="text-3xl font-bold text-foreground">{scores.draws}</p>
          </div>
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Player O</p>
            <p className="text-3xl font-bold text-primary">{scores.O}</p>
          </div>
        </div>

        {!winner && !isDraw && (
          <div className="mb-6 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary rounded-lg animate-pulse">
              <span className="text-lg font-bold text-secondary-foreground">Current Turn:</span>
              <span className="text-2xl font-bold text-secondary-foreground">{currentPlayer}</span>
            </div>
          </div>
        )}

        {(winner || isDraw) && (
          <div className="mb-6 text-center">
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-primary rounded-lg animate-bounce">
              <span className="text-xl font-bold text-primary-foreground">
                {isDraw ? "It's a Draw!" : `Player ${winner} Wins!`}
              </span>
            </div>
          </div>
        )}

        <div className="grid grid-cols-3 gap-3 mb-6">
          {board.map((cell, index) => (
            <button
              key={index}
              onClick={() => handleCellClick(index)}
              disabled={!!cell || !!winner || isDraw}
              className={`
                aspect-square rounded-lg text-5xl font-bold
                transition-all duration-200
                ${cell ? "bg-muted" : "bg-background hover:bg-muted hover:scale-105 active:scale-95"}
                ${winningLine.includes(index) ? "bg-primary animate-pulse" : ""}
                ${cell === "X" ? "text-primary" : ""}
                ${cell === "O" ? "text-primary" : ""}
                disabled:cursor-not-allowed
                border-2 border-border
                shadow-md
              `}
            >
              {cell && <span className={winningLine.includes(index) ? "text-primary-foreground" : ""}>{cell}</span>}
            </button>
          ))}
        </div>

        <div className="flex gap-3">
          <Button onClick={resetGame} className="flex-1 bg-secondary hover:bg-secondary/90 text-secondary-foreground">
            New Game
          </Button>
          <Button onClick={resetScores} variant="outline" className="flex-1 bg-transparent">
            Reset Scores
          </Button>
        </div>
      </Card>
    </div>
  )
}
