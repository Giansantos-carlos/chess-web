import type { Color, PieceSymbol } from 'chess.js'
import { pieceGlyph } from '../chess/pieceGlyphs'

const CHOICES: PieceSymbol[] = ['q', 'r', 'b', 'n']

interface PromotionDialogProps {
  color: Color
  onChoose: (piece: PieceSymbol) => void
}

function PromotionDialog({ color, onChoose }: PromotionDialogProps) {
  return (
    <div className="promotion-overlay">
      <div className="promotion-dialog">
        <p>Promover para:</p>
        <div className="promotion-choices">
          {CHOICES.map((piece) => (
            <button key={piece} onClick={() => onChoose(piece)} className="promotion-choice" aria-label={piece}>
              {pieceGlyph(color, piece)}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default PromotionDialog
