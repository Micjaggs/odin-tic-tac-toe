// 🧠 TIC TAC TOE — PRACTICE GUIDE (ROUND 2)
// -----------------------------------------
// Copy into VS Code.
// Implement each step in order.
// Use the comments + test ideas as your guide.

// =======================================================
// STEP 1 — Setup the Data
// =======================================================

// ❓ What data do I need to represent the game state?
// - board: array with 9 empty spots (null)
// - currentPlayer: 'X' or 'O'
// - gameOver: true/false

// TODO: define these:
let board = Array(9).fill(null); // = ?
let currentPlayer = "X"; // = ?
let gameOver = false; // = ?

// 🧪 Test once implemented:
//         // should show an array of 9 nulls
// console.log(currentPlayer); // 'X'
// console.log(gameOver);      // false

// =======================================================
// STEP 2 — Render Function (view)
// =======================================================

// function render(board):
//   Purpose: display the board as a 3x3 grid.
//   - map null -> '.'; X and O stay as they are
//   - print three rows: indices [0..2], [3..5], [6..8]

function render() {
  let cell = board.map((cell) => {
    if (cell === null) {
      return ".";
    } else return cell;
  });
  console.log(`it's ${currentPlayer}'s turn`);
  console.log(`${cell[0]}`, `${cell[1]}`, `${cell[2]}`);
  console.log(`${cell[3]}`, `${cell[4]}`, `${cell[5]}`);
  console.log(`${cell[6]}`, `${cell[7]}`, `${cell[8]}`);
}

// TODO:
// 1. create a transformed array of display cells
// 2. console.log each row as "a b c"

// 🧪 Test idea after implementing:
// render(board); // should show 3x3 dots at the start
// Then manually set some marks in board and render again.

// =======================================================
// STEP 3 — Gatekeeper: placeMark
// =======================================================

// function placeMark(index, board, mark):
//   Purpose: ensure a move is valid before mutating the board.
//   Guard checks:
//     - index is a number between 0 and 8
//     - board[index] is currently null
//   If any guard fails: return false
//   Otherwise: write mark into board[index] and return true

function placeMark(index) {
  // TODO:
  // 1. check index validity
  if (typeof index !== "number" || index < 0 || index > 8) {
    return false;
  }

  if (currentPlayer !== "X" && currentPlayer !== "O") {
    return false;
  }

  if (board[index] !== null) {
    return false;
  }

  board[index] = currentPlayer;

  return true;
}
// 2. check if spot is free
// 3. write mark if valid
// 4. return true/false accordingly

// 🧪 Test idea:
// console.log(placeMark(0, board, 'X')); // true
// render(board);
// console.log(placeMark(0, board, 'O')); // false (already filled)

// =======================================================
// STEP 4 — Win Lines + isWin
// =======================================================

// WIN_LINES: list of all 8 win combinations:
//   rows:    [0,1,2], [3,4,5], [6,7,8]
//   cols:    [0,3,6], [1,4,7], [2,5,8]
//   diagonals:[0,4,8],[2,4,6]

const WIN_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

// function isWin(board, mark):
//   Purpose: check if `mark` has any 3-in-a-row.
//   - loop over WIN_LINES
//   - for each [a,b,c], check if board[a], board[b], board[c] all equal `mark`
//   - return true on first match, otherwise false at the end

function isWin(currentPlayer) {
  let result = WIN_LINES.some(([a, b, c]) => {
    if (board[a] === currentPlayer && board[b] === currentPlayer && board[c] === currentPlayer) {
      return true;
    }
    return false;
  });
  return result;
}

// 🧪 Test idea:
// board[0] = 'X'; board[1] = 'X'; board[2] = 'X';
// render(board);
// console.log(isWin(board, 'X')); // true
// console.log(isWin(board, 'O')); // false

// =======================================================
// STEP 5 — isFull + isTie
// =======================================================

// function isFull(board):
//   Purpose: check if there are no null cells left.
//   - loop or use .every to ensure each cell is not null
//   - return true/false

function isFull() {
  return board.every((cell) => cell !== null);
  // TODO:
  // return boolean indicating if all cells are non-null
}

// function isTie(board):
//   Purpose: detect a tie.
//   - Tie happens when:
//       board is full AND
//       X has not won AND
//       O has not won
//   - Return true if tie, otherwise false.

function isTie() {
  if (isFull() && !isWin("X") && !isWin("O")) {
    return true;
  }
  return false;
  // TODO:
  // use isFull(board), isWin(board, 'X') and isWin(board, 'O')
  // combine them into a boolean expression
}



// console.log(isFull(board))

// 🧪 Test idea:
// Fill the board manually with no winning line and test isTie(board).

// =======================================================
// STEP 6 — Controller: playRound
// =======================================================


function playRound(index) {
  if (!gameOver) {
    placeMark(index, currentPlayer);
    render(board);

    if (isWin(currentPlayer)) {
      console.log(`${currentPlayer} wins`);
      gameOver = true;
      reset();
      render();
      return;
    }

    if (isTie()) {
      console.log(`it's a tie`);
      gameOver = true;
      reset();
      render();
      return;
    }
   
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
}

playRound(1)
playRound(0)
playRound(2)
playRound(3)
playRound(4)
playRound(5)
playRound(6)


// 🧪 Test idea (once implemented):
// playRound(0, currentPlayer);
// playRound(1, currentPlayer);
// playRound(4, currentPlayer);
// playRound(3, currentPlayer);
// playRound(8, currentPlayer); // X should win on diagonal [0,4,8]

// =======================================================
// STEP 7 — Reset Function
// =======================================================

// function reset():
//   Purpose: start a new clean game.
//   - set board back to 9 nulls
//   - set currentPlayer to 'X'
//   - set gameOver to false
//   - print something like "New game! X's turn"
//   - optionally call render(board)

function reset() {
  if(gameOver) {
    currentPlayer = "X"
    board = Array(9).fill(null)
    return
  }
  return
}

// 🧪 Test idea:
// After a win, call reset(); ensure board is empty, currentPlayer is 'X', gameOver is false.

// =======================================================
// ✅ BUILD ORDER CHECKLIST
// =======================================================
//
// 1️⃣ Setup data (board, currentPlayer, gameOver)
// 2️⃣ render() — visualize the board
// 3️⃣ placeMark() — safely add moves
// 4️⃣ WIN_LINES + isWin() — detect 3-in-a-row
// 5️⃣ isFull() / isTie() — detect end states
// 6️⃣ playRound() — main game controller
// 7️⃣ reset() — new game
//
// Use console.log at each step to inspect values and behavior.



