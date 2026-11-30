import type { GameStatus as GameStatusValue } from '../chess/useChessGame'
import type { Color } from 'chess.js'

interface GameStatusProps {
  status: GameStatusValue
  turn: Color
  isCheck: boolean
}

function colorLabel(color: Color): string {
  return color === 'w' ? 'Brancas' : 'Pretas'
}

function GameStatus({ status, turn, isCheck }: GameStatusProps) {
  if (status.kind === 'checkmate') {
    return <p className="game-status game-status--over">Xeque-mate! Vencedor: {colorLabel(status.winner)}</p>
  }
  if (status.kind === 'stalemate') {
    return <p className="game-status game-status--over">Empate por afogamento.</p>
  }
  if (status.kind === 'draw') {
    return <p className="game-status game-status--over">Empate.</p>
  }
  return (
    <p className="game-status">
      Vez das {colorLabel(turn)}
      {isCheck && <span className="game-status-check"> — Xeque!</span>}
    </p>
  )
}

export default GameStatus
