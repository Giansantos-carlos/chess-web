import type { Color, PieceSymbol } from 'chess.js'

const GLYPHS: Record<Color, Record<PieceSymbol, string>> = {
  w: { k: '♔', q: '♕', r: '♖', b: '♗', n: '♘', p: '♙' },
  b: { k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟' },
}

export function pieceGlyph(color: Color, type: PieceSymbol): string {
  return GLYPHS[color][type]
}
