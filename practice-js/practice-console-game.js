const board = [null, null, null, null, null, null, null, null, null]
let current = 'X'



function render(board) {
    const cells = board.map(cell => {
        if (cell === null) {
            return '.'
        } else {
            return cell
        }
    })
    console.log(`${cells[0]} ${cells[1]} ${cells[2]}`)
    console.log(`${cells[3]} ${cells[4]} ${cells[5]}`)
    console.log(`${cells[6]} ${cells[7]} ${cells[8]}`)
}

function placeMark(board, index, current) {
    if (typeof index !== 'number' || index < 0 || index > 8) return false;
    if (board[index] !== null) return false;
    else {
        board[index] = current; 
        return true;
    }
}

function playRound(index) {
    let gameOver = false;

    if (gameOver) {
      console.log('The game is over');
      return
    }

    const success = placeMark(board, index, current)
    if (!success) {
        console.log('invalid move')
        return
    }

    render(board)

      if (isWin(board, current)) {
        render(board)
        console.log(`${current} wins`);
        gameOver = true;
        reset();
        return
      }

      if (isTie(board)) {
        console.log("It's a tie!");
        gameOver = true
        reset();
        return
      }

       current = current == "X" ? "O" : "X";
        console.log(`Next up: ${current}`)

    render(board)
}

const winLines = [
  [0,1,2],[3,4,5],[6,7,8],   // rows
  [0,3,6],[1,4,7],[2,5,8],   // cols
  [0,4,8],[2,4,6]            // diagonals
]

function isWin(board, mark) {
  const result = winLines.some(([a,b,c]) => {
    if(board[a] === mark && board[b] === mark && board[c] === mark) {

    console.log(`WIN LINE for ${mark}: [${a},${b},${c}]`); // proves which line
        return true
    }
    else return false
  })
  return result
}

function isFull(board) {
  return board.every(cell => cell !== null);
}

function isTie(board) {
  return isFull(board) && !isWin(board, 'X') && !isWin(board, 'O')
}

function reset() {
  board.fill(null);
  console.log('reset')
  render(board)
}

  







