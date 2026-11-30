import type { Move } from 'chess.js'

interface MoveHistoryProps {
  history: Move[]
}

interface MovePair {
  number: number
  white?: string
  black?: string
}

function pairMoves(history: Move[]): MovePair[] {
  const pairs: MovePair[] = []
  for (let i = 0; i < history.length; i += 2) {
    pairs.push({
      number: i / 2 + 1,
      white: history[i]?.san,
      black: history[i + 1]?.san,
    })
  }
  return pairs
}

function MoveHistory({ history }: MoveHistoryProps) {
  const pairs = pairMoves(history)

  return (
    <div className="move-history">
      <h2>Lances</h2>
      {pairs.length === 0 ? (
        <p className="move-history-empty">Posição inicial.</p>
      ) : (
        <ol className="move-list">
          {pairs.map((pair) => (
            <li key={pair.number}>
              <span className="move-number">{pair.number}.</span>
              <span className="move-san">{pair.white}</span>
              <span className="move-san">{pair.black ?? ''}</span>
            </li>
          ))}
        </ol>
      )}
    </div>
  )
}

export default MoveHistory
