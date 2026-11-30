import Board from './components/Board'
import GameStatus from './components/GameStatus'
import MoveHistory from './components/MoveHistory'
import { useChessGame } from './chess/useChessGame'
import './App.css'

function App() {
  const { board, turn, isCheck, status, history, movesFrom, move, newGame } = useChessGame()
  const lastMove = history.length > 0 ? history[history.length - 1] : null

  return (
    <div className="app">
      <header className="app-header">
        <h1>Xadrez</h1>
      </header>
      <main className="app-main">
        <Board
          board={board}
          turn={turn}
          isCheck={isCheck}
          movesFrom={movesFrom}
          onMove={move}
          lastMove={lastMove}
        />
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
