import type { Color, PieceSymbol } from 'chess.js'

interface PieceIconProps {
  type: PieceSymbol
  color: Color
}

const BODY_PATHS: Record<PieceSymbol, string> = {
  p: 'M22.5 11 a4 4 0 1 0 0.01 0 M18 20 q4.5 -5 9 0 l2 8 h-13 z M14 32 h17 v4 h-17 z',
  r: 'M12 10 h5 v4 h5 v-4 h5 v4 h5 v-4 h3 v8 l-2 2 v12 l2 4 h-26 l2 -4 v-12 l-2 -2 z M14 36 h17 v3 h-17 z',
  n: 'M14 37 L13 30 L16 24 L10 22 L11 18 L14 17 L14 12 L17 8 L19 11 L18 14 L23 16 L26 14 L24 19 L28 24 L31 34 L31 37 Z M13 37 h18 v3 h-18 z',
  b: 'M22.5 8 a3 3 0 1 0 0.01 0 M22.5 12 q7 4 5 13 q-1 4 -5 5 q-4 -1 -5 -5 q-2 -9 5 -13 z M17 20 l11 0 M14 33 h17 v4 h-17 z',
  q: 'M22.5 9 a2.6 2.6 0 1 0 0.01 0 M12.5 15 a2 2 0 1 0 0.01 0 M32.5 15 a2 2 0 1 0 0.01 0 M16 15 a2 2 0 1 0 0.01 0 M29 15 a2 2 0 1 0 0.01 0 M12.5 17 l2 11 h16 l2 -11 l-5 6 l-2 -8 l-3 8 l-2.5 -9 l-2.5 9 l-3 -8 l-2 8 z M14 32 h17 v4 h-17 z',
  k: 'M22.5 6 v6 M19.5 9 h6 M22.5 14 q8 5 5 15 q-1 5 -5 6 q-4 -1 -5 -6 q-3 -10 5 -15 z M15 24 h15 M14 33 h17 v4 h-17 z',
}

function PieceIcon({ type, color }: PieceIconProps) {
  const fill = color === 'w' ? '#f7f5f0' : '#2c2a27'
  const stroke = color === 'w' ? '#2c2a27' : '#f7f5f0'
  return (
    <svg viewBox="0 0 45 45" className="piece-icon" aria-hidden="true">
      <path d={BODY_PATHS[type]} fill={fill} stroke={stroke} strokeWidth={1.3} strokeLinejoin="round" />
      {type === 'n' && <circle cx={15} cy={16} r={1.1} fill={stroke} />}
    </svg>
  )
}

export default PieceIcon
