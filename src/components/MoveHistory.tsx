import { useEffect, useRef } from 'react'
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
  const lastIsWhite = history.length % 2 === 1
  const listRef = useRef<HTMLOListElement>(null)

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight })
  }, [history.length])

  return (
    <div className="move-history">
      <h2>Lances</h2>
      {pairs.length === 0 ? (
        <p className="move-history-empty">Posição inicial.</p>
      ) : (
        <ol className="move-list" ref={listRef}>
          {pairs.map((pair, i) => {
            const isLastPair = i === pairs.length - 1
            return (
              <li key={pair.number}>
                <span className="move-number">{pair.number}.</span>
                <span className={`move-san ${isLastPair && lastIsWhite ? 'move-san--current' : ''}`}>
                  {pair.white}
                </span>
                <span className={`move-san ${isLastPair && !lastIsWhite && pair.black ? 'move-san--current' : ''}`}>
                  {pair.black ?? ''}
                </span>
              </li>
            )
          })}
        </ol>
      )}
    </div>
  )
}

export default MoveHistory
