import type { Color, PieceSymbol } from 'chess.js'
import PieceIcon from './PieceIcon'

interface PlayerBarProps {
  color: Color
  label: string
  captured: PieceSymbol[]
  materialDiff: number
  isActive: boolean
}

const ORDER: PieceSymbol[] = ['p', 'n', 'b', 'r', 'q']

function PlayerBar({ color, label, captured, materialDiff, isActive }: PlayerBarProps) {
  const sorted = [...captured].sort((a, b) => ORDER.indexOf(a) - ORDER.indexOf(b))

  return (
    <div className={`player-bar ${isActive ? 'player-bar--active' : ''}`}>
      <span className="player-bar-name">{label}</span>
      <div className="player-bar-captured">
        {sorted.map((piece, i) => (
          <span key={`${piece}-${i}`} className="captured-piece">
            <PieceIcon type={piece} color={color === 'w' ? 'b' : 'w'} />
          </span>
        ))}
        {materialDiff > 0 && <span className="material-diff">+{materialDiff}</span>}
      </div>
    </div>
  )
}

export default PlayerBar
