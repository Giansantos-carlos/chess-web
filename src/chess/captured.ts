import type { Move, PieceSymbol } from 'chess.js'

export interface CapturedPieces {
  byWhite: PieceSymbol[]
  byBlack: PieceSymbol[]
}

/** Pieces captured by each side, derived from the move history. */
export function computeCaptured(history: Move[]): CapturedPieces {
  const byWhite: PieceSymbol[] = []
  const byBlack: PieceSymbol[] = []
  for (const move of history) {
    if (!move.captured) continue
    if (move.color === 'w') {
      byWhite.push(move.captured)
    } else {
      byBlack.push(move.captured)
    }
  }
  return { byWhite, byBlack }
}
