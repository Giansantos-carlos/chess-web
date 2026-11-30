import { useCallback, useState } from 'react'
import { Chess, type Color, type Move, type PieceSymbol, type Square } from 'chess.js'

const STORAGE_KEY = 'chess-web-pgn'

function createGame(): Chess {
  const chess = new Chess()
  const saved = localStorage.getItem(STORAGE_KEY)
  if (saved) {
    try {
      chess.loadPgn(saved)
    } catch {
      localStorage.removeItem(STORAGE_KEY)
    }
  }
  return chess
}

export type GameStatus =
  | { kind: 'in-progress' }
  | { kind: 'checkmate'; winner: Color }
  | { kind: 'stalemate' }
  | { kind: 'draw' }

export interface PendingPromotion {
  from: Square
  to: Square
}

export function useChessGame() {
  const [chess] = useState(createGame)
  const [, setTick] = useState(0)
  const rerender = useCallback(() => setTick((n) => n + 1), [])

  const persist = useCallback(() => {
    localStorage.setItem(STORAGE_KEY, chess.pgn())
  }, [chess])

  const move = useCallback(
    (from: Square, to: Square, promotion?: PieceSymbol): Move | null => {
      try {
        const result = chess.move({ from, to, promotion })
        persist()
        rerender()
        return result
      } catch {
        return null
      }
    },
    [chess, persist, rerender],
  )

  const movesFrom = useCallback(
    (square: Square): Move[] => chess.moves({ square, verbose: true }),
    [chess],
  )

  const newGame = useCallback(() => {
    chess.reset()
    localStorage.removeItem(STORAGE_KEY)
    rerender()
  }, [chess, rerender])

  let status: GameStatus = { kind: 'in-progress' }
  if (chess.isCheckmate()) {
    status = { kind: 'checkmate', winner: chess.turn() === 'w' ? 'b' : 'w' }
  } else if (chess.isStalemate()) {
    status = { kind: 'stalemate' }
  } else if (chess.isDraw()) {
    status = { kind: 'draw' }
  }

  return {
    board: chess.board(),
    turn: chess.turn(),
    isCheck: chess.isCheck(),
    status,
    history: chess.history({ verbose: true }),
    movesFrom,
    move,
    newGame,
  }
}
