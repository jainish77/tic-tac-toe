import { useMemo, useState } from 'react'
import './App.css'

// Define the eight possible three-in-a-row combinations on the board.
const WINNING_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
]

// Utility helper to start with a clean 3x3 board.
const createEmptyBoard = () => Array(9).fill(null)

const calculateWinner = (squares) => {
  // Check each winning line; return the player symbol and winning indexes if matched.
  for (const [a, b, c] of WINNING_LINES) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { player: squares[a], line: [a, b, c] }
    }
  }
  return null
}

function App() {
  // Track board state and whose turn it is.
  const [squares, setSquares] = useState(createEmptyBoard)
  const [isXNext, setIsXNext] = useState(true)

  // Derive useful facts about the current board.
  const winnerInfo = useMemo(() => calculateWinner(squares), [squares])
  const isBoardFull = useMemo(() => squares.every(Boolean), [squares])
  const isDraw = isBoardFull && !winnerInfo

  const handleSquareClick = (index) => {
    // Ignore clicks if the square is taken or the game is already decided.
    if (squares[index] || winnerInfo) {
      return
    }

    // Fill the square with the current player's mark and swap turns.
    setSquares((prevSquares) => {
      const nextSquares = prevSquares.slice()
      nextSquares[index] = isXNext ? 'X' : 'O'
      return nextSquares
    })
    setIsXNext((prev) => !prev)
  }

  const restartGame = () => {
    setSquares(createEmptyBoard())
    setIsXNext(true)
  }

  const statusMessage = winnerInfo
    ? `Winner: ${winnerInfo.player}`
    : isDraw
      ? "It's a draw!"
      : `Next player: ${isXNext ? 'X' : 'O'}`

  return (
    <div className="app">
      <header className="header">
        <h1>Tic Tac Toe</h1>
        {/* Announce the current game status for players and screen readers. */}
        <p className="status" role="status" aria-live="polite">
          {statusMessage}
        </p>
      </header>
      <div className="board" role="grid" aria-label="Tic Tac Toe board">
        {squares.map((value, index) => {
          // Highlight the squares that form the winning line.
          const isWinningSquare = winnerInfo?.line?.includes(index)
          return (
            <button
              key={index}
              type="button"
              role="gridcell"
              aria-label={`Square ${index + 1}`}
              className={[
                'square',
                value ? `square--${value.toLowerCase()}` : '',
                isWinningSquare ? 'square--winner' : '',
              ]
                .filter(Boolean)
                .join(' ')}
              onClick={() => handleSquareClick(index)}
              disabled={Boolean(value) || Boolean(winnerInfo)}
            >
              {value}
            </button>
          )
        })}
      </div>
      <div className="controls">
        <button type="button" className="reset-button" onClick={restartGame}>
          Start over
        </button>
      </div>
    </div>
  )
}

export default App
