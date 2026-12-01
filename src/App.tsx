import Board from './components/Board'
import GameStatus from './components/GameStatus'
import MoveHistory from './components/MoveHistory'
import PlayerBar from './components/PlayerBar'
import { computeCaptured } from './chess/captured'
import { PIECE_VALUES } from './chess/pieceValues'
import { useChessGame } from './chess/useChessGame'
import './App.css'

function App() {
  const { board, turn, isCheck, status, history, movesFrom, move, newGame } = useChessGame()
  const lastMove = history.length > 0 ? history[history.length - 1] : null

  const { byWhite, byBlack } = computeCaptured(history)
  const whiteMaterial = byWhite.reduce((sum, p) => sum + PIECE_VALUES[p], 0)
  const blackMaterial = byBlack.reduce((sum, p) => sum + PIECE_VALUES[p], 0)
  const materialDiff = whiteMaterial - blackMaterial

  return (
    <div className="app">
      <header className="app-header">
        <a href="https://gforce-five.vercel.app/" className="app-brand">
          <img src="/favicon.svg" alt="GForce System" width={32} height={32} />
          <span>GForce System</span>
        </a>
        <h1>Xadrez</h1>
      </header>
      <main className="app-main">
        <div className="board-column">
          <PlayerBar
            color="b"
            label="Pretas"
            captured={byBlack}
            materialDiff={materialDiff < 0 ? -materialDiff : 0}
            isActive={turn === 'b'}
          />
          <Board
            board={board}
            turn={turn}
            isCheck={isCheck}
            movesFrom={movesFrom}
            onMove={move}
            lastMove={lastMove}
          />
          <PlayerBar
            color="w"
            label="Brancas"
            captured={byWhite}
            materialDiff={materialDiff > 0 ? materialDiff : 0}
            isActive={turn === 'w'}
          />
        </div>
        <aside className="sidebar">
          <GameStatus status={status} turn={turn} isCheck={isCheck} />
          <MoveHistory history={history} />
          <button className="btn-new-game" onClick={newGame}>
            Novo Jogo
          </button>
        </aside>
      </main>
    </div>
  )
}

export default App
