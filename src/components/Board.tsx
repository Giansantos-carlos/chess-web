import { useState } from 'react'
import type { Color, Move, PieceSymbol, Square } from 'chess.js'
import PieceIcon from './PieceIcon'
import PromotionDialog from './PromotionDialog'

type BoardCell = { square: Square; type: PieceSymbol; color: Color } | null

interface BoardProps {
  board: BoardCell[][]
  turn: Color
  isCheck: boolean
  movesFrom: (square: Square) => Move[]
  onMove: (from: Square, to: Square, promotion?: PieceSymbol) => void
  lastMove: Move | null
}

function squareAt(row: number, col: number): Square {
  const file = String.fromCharCode(97 + col)
  const rank = 8 - row
  return `${file}${rank}` as Square
}

function Board({ board, turn, isCheck, movesFrom, onMove, lastMove }: BoardProps) {
  const [selected, setSelected] = useState<Square | null>(null)
  const [legalTargets, setLegalTargets] = useState<Move[]>([])
  const [pendingPromotion, setPendingPromotion] = useState<{ from: Square; to: Square } | null>(null)

  function getPieceAt(square: Square): BoardCell {
    for (const row of board) {
      for (const cell of row) {
        if (cell?.square === square) return cell
      }
    }
    return null
  }

  function selectSquare(square: Square) {
    const piece = getPieceAt(square)
    if (piece && piece.color === turn) {
      setSelected(square)
      setLegalTargets(movesFrom(square))
    } else {
      setSelected(null)
      setLegalTargets([])
    }
  }

  function attemptMove(from: Square, to: Square) {
    const matching = legalTargets.filter((m) => m.from === from && m.to === to)
    if (matching.length === 0) return false
    if (matching[0].promotion) {
      setPendingPromotion({ from, to })
    } else {
      onMove(from, to)
    }
    setSelected(null)
    setLegalTargets([])
    return true
  }

  function handleSquareClick(square: Square) {
    if (selected) {
      if (attemptMove(selected, square)) return
    }
    selectSquare(square)
  }

  function handleDragStart(square: Square) {
    const piece = getPieceAt(square)
    if (piece && piece.color === turn) {
      setSelected(square)
      setLegalTargets(movesFrom(square))
    }
  }

  function handleDrop(square: Square) {
    if (selected) {
      attemptMove(selected, square)
    }
  }

  function confirmPromotion(piece: PieceSymbol) {
    if (!pendingPromotion) return
    onMove(pendingPromotion.from, pendingPromotion.to, piece)
    setPendingPromotion(null)
  }

  return (
    <div className="board-wrap">
      <div className="board">
        {board.map((rowCells, row) =>
          rowCells.map((cell, col) => {
            const square = squareAt(row, col)
            const isLight = (row + col) % 2 === 0
            const target = legalTargets.find((m) => m.to === square)
            const classes = [
              'square',
              isLight ? 'square--light' : 'square--dark',
              selected === square && 'square--selected',
              lastMove && (lastMove.from === square || lastMove.to === square) && 'square--last-move',
              isCheck && cell?.type === 'k' && cell.color === turn && 'square--check',
            ]
              .filter(Boolean)
              .join(' ')

            return (
              <div
                key={square}
                className={classes}
                onClick={() => handleSquareClick(square)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => handleDrop(square)}
              >
                {col === 0 && <span className="coord coord--rank">{8 - row}</span>}
                {row === 7 && <span className="coord coord--file">{String.fromCharCode(97 + col)}</span>}
                {cell && (
                  <span
                    className="piece"
                    draggable
                    onDragStart={() => handleDragStart(square)}
                  >
                    <PieceIcon type={cell.type} color={cell.color} />
                  </span>
                )}
                {target && (
                  <span className={cell ? 'move-marker move-marker--capture' : 'move-marker move-marker--dot'} />
                )}
              </div>
            )
          }),
        )}
      </div>
      {pendingPromotion && <PromotionDialog color={turn} onChoose={confirmPromotion} />}
    </div>
  )
}

export default Board
