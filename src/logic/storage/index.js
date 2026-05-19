export const saveGameToStorage = (newBoard, newTurn) => {
    window.localStorage.setItem('board', JSON.stringify(newBoard))
    window.localStorage.setItem('turn', newTurn)
}

export const resetGameToStorage = () => {
    localStorage.removeItem('board')
    localStorage.removeItem('turn')
}