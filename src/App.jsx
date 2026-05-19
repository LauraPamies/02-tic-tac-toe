import './App.css'
import { useState } from 'react'
import confetti from 'canvas-confetti'
import {Square} from './components/Square.jsx'
import { TURNS } from './constants.js'
import { checkWinner,checkEndGame } from './logic/board.js'
import { WinnerModal } from './components/WinnerModal.jsx'
import { Board } from './components/Board.jsx'
import { TurnIndicator } from './components/TurnIndicator.jsx'
import {saveGameToStorage, resetGameToStorage} from './logic/storage/index.js'

function App() {
  const [board, setBoard] = useState(()=>{
    const boardFromStorage = window.localStorage.getItem('board')
    return boardFromStorage ? JSON.parse(boardFromStorage) : Array(9).fill(null)
  })
  const [turn, setTurn] = useState(()=>{
    const turnFromStorage = window.localStorage.getItem('turn')
    return turnFromStorage ? turnFromStorage : TURNS.X
  })
  //null no hay ganador, false empate, true hay ganador
  const [winner, setWinner] = useState(null)

  const updateBoard = (index) => {
    //No actualizamos esta posición si ya tiene algo o hay un ganador
    if (board[index] || winner) return

    //actualizamos el tablero
    const newBoard = [...board]
    newBoard[index] = turn
    setBoard(newBoard)

    //cambiar el turno
    const newTurn = turn === TURNS.X ? TURNS.O : TURNS.X
    setTurn(newTurn)

    //guardar aqui partida
    saveGameToStorage(newBoard, newTurn)

    //revisamos si hay ganador
    const newWinner = checkWinner(newBoard)
    if (newWinner) {
      confetti()
      setWinner(newWinner)
    }else if(checkEndGame(newBoard)){
      setWinner(false) //empate
    }
  }

  const resetGame = () => {
    //seteamos los estados a su valor inicial
    setBoard(Array(9).fill(null))
    setTurn(TURNS.X)
    setWinner(null)
    resetGameToStorage()
  }

  return (
    <main className='board'>
      <h1>Tic tac toe</h1>
      <button onClick={resetGame}>Resetear el juego</button>
      <section className='game'>
        <Board board={board} updateBoard={updateBoard}/>
      </section>
      <section className='turn'>
        <TurnIndicator turn={turn}/>
      </section>
        <WinnerModal resetGame={resetGame} winner={winner}/>
    </main>
  )
}

export default App
