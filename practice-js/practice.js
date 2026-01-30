// 🧠 TIC TAC TOE — BUILD & TEST PSEUDOCODE GUIDE
// ----------------------------------------------
// Copy this into VS Code. 
// Fill in each section's code yourself, using the comments and hints.
// After each section, test it in the console before continuing.

// =======================================================
// STEP 1 — Setup the Data
// =======================================================

// ❓ What data do I need to represent the game state?
// board := array with 9 empty spots (null)
// currentPlayer := 'X'
// gameOver := false

let board = Array(9).fill(null)
let currentPlayer = 'X'
let gameOver = false

// 💭 Ask yourself:
// - What information must persist between turns?
// - What starts empty? What starts defined?

// 🧪 Test ideas:
// - print(board) → should show 9 nulls
// - print(currentPlayer) → should show 'X'



// =======================================================
// STEP 2 — Render Function (view)
// =======================================================

// function render(board):
//   💭 Purpose: display the board in a readable grid
//   for each cell in board:
//       if cell is empty → use '.' (or similar placeholder)
//       else → show the mark ('X' or 'O')
//   print 3 rows: 0-2, 3-5, 6-8

function render(board) {
    let cell = board.map(cell => {
        if (cell === null) {
            return '.';
        } else {
            return cell;
        }
    })
    console.log(`${cell[0]} ${cell[1]} ${cell[2]}`);
    console.log(`${cell[3]} ${cell[4]} ${cell[5]}`);
    console.log(`${cell[6]} ${cell[7]} ${cell[8]}`);
}



// 💭 Ask yourself:
// - Do I mutate anything here? (no)
// - What should the output look like?

// 🧪 Test ideas:
// - Call render(board) before and after adding marks
// - Should show dots initially, then X’s and O’s



// =======================================================
// STEP 3 — Gatekeeper: placeMark
// =======================================================

// function placeMark(board, index, mark):
//   💭 Purpose: make sure the move is legal before placing
//   if index invalid (less than 0 or greater than 8):
//       return false
//   if board cell already filled:
//       return false
//   otherwise:
//       place the mark on the board
//       return true

function placeMark(index, board, currentPlayer) {
    if (typeof index !== 'number' || index < 0 || index > 8) return false;
    else if (board[index] !== null) return false;
    else {
        board[index] = currentPlayer;
        return true;
        }
    }

// 💭 Ask yourself:
// - What are the “bad cases” I must handle?
// - How do I tell the caller it worked? (true/false)

// 🧪 Test ideas:
// - Try valid move → returns true
// - Try same spot again → returns false
// - render(board) → should show your mark in the correct spot



// =======================================================
// STEP 4 — Win Lines + Win Check
// =======================================================

// WIN_LINES := list of all 8 possible 3-in-a-row combinations
//   e.g. [0,1,2], [3,4,5], [6,7,8], [0,3,6], [1,4,7], [2,5,8], [0,4,8], [2,4,6]

const winLines = [[0,1,2], [3,4,5], [6,7,8], [0,3,6], [1,4,7], [2,5,8], [0,4,8], [2,4,6]]

function isWin(board, currentPlayer) {
    let result = winLines.some(([a,b,c]) => {
        if (board[a] === currentPlayer && board[b] === currentPlayer && board[c] === currentPlayer) {
            console.log(`${currentPlayer} wins with ${board[a]}${board[b]}${board[c]}`)
            reset()
            return 
        } else return false
    })
    return result
}

// function isWin(board, mark):
//   💭 Purpose: check if a given mark has any winning line
//   for each triple (a,b,c) in WIN_LINES:
//       if board[a]==mark AND board[b]==mark AND board[c]==mark:
//           return true
//   return false

// 💭 Ask yourself:
// - Who can possibly win right now? (the player who just moved)
// - Do I mutate anything? (no)
// - Can I stop early? (yes)

// 🧪 Test ideas:
// - Manually set board[0]=board[1]=board[2]='X'
// - isWin(board, 'X') → should return true



// =======================================================
// STEP 5 — Full Board + Tie Check
// =======================================================

// function isFull(board):
//   💭 Purpose: check if board has no empty cells
//   for each cell:
//       if any cell == null → return false
//   return true

function isFull(board) {
    return board.every(cell => cell !== null)
}


// function isTie(board):
//   💭 Purpose: detect tie
//   return true if board is full AND there’s no winner for either player

function isTie(board) {
    if(isFull(board) && !isWin(board, 'X') && !isWin(board, 'O')) {
        console.log('Its a Tie');
        reset();
        return true;
    }
    return false
}

// 💭 Ask yourself:
// - What’s the exact definition of a tie? (board full + no win)
// - Should I check win first? (yes)

// 🧪 Test ideas:
// - Fill board manually with no winning line
// - isTie(board) → true

// placeMark(0, board, 'X');
// placeMark(1, board, 'O');
// placeMark(2, board, 'X');
// placeMark(4, board, 'O');
// placeMark(3, board, 'X');
// placeMark(5, board, 'O');
// placeMark(7, board, 'X');
// placeMark(6, board, 'O');
// placeMark(8, board, 'X');

// isTie(board)

// console.log(board);

// =======================================================
// STEP 6 — Controller: playRound
// =======================================================

// function playRound(index):
//   💭 Purpose: combine all logic into one player turn

function playRound(index) {
    if (gameOver) {
        console.log("game over");
        return
    }

//   // 1️⃣ Guard
//   if gameOver → print “Game over” and stop
    let success = placeMark(index, board, currentPlayer)
    if (!success) {
        console.log('invalid move');
        return
    }
    render(board)

    if(isWin(board, currentPlayer)) {
        return;
    }

    if (isTie(board)) {
        return;
    }

    if(currentPlayer == "X") {
        currentPlayer = "O";
        console.log(`Next up ${currentPlayer}`)
    } else {
        currentPlayer = "X";
        console.log(`Next up ${currentPlayer}`)
    }

}

playRound(0)
playRound(1)
playRound(4)
playRound(3)
playRound(8)

//   // 2️⃣ Attempt move
//   success := call placeMark(board, index, currentPlayer)
//   if success == false → print “Invalid move” and stop

//   // 3️⃣ Show board
//   render(board)

//   // 4️⃣ Check win
//   if isWin(board, currentPlayer):
//       print "<player> wins!"
//       set gameOver = true
//       stop

//   // 5️⃣ Check tie
//   if isTie(board):
//       print "It's a tie!"
//       set gameOver = true
//       stop

//   // 6️⃣ Switch player
//   if currentPlayer == 'X' → currentPlayer = 'O'
//   else → currentPlayer = 'X'
//   print "Next up: " + currentPlayer

// 💭 Ask yourself:
// - What’s the correct order? apply → render → win → tie → switch
// - When do I stop the turn? (on invalid, win, or tie)

// 🧪 Test ideas:
// - playRound(0), playRound(1), playRound(4), playRound(3), playRound(8)
//   → should print turns and detect X diagonal win



// =======================================================
// STEP 7 — Reset Function
// =======================================================

// function reset():
//   💭 Purpose: start a new game cleanly
//   set all board cells to null
//   currentPlayer = 'X'
//   gameOver = false
//   print “Reset”
//   render(board)

function reset() {
    board = Array(9).fill(null);
    currentPlayer = 'X';
    gameOver = false;
    console.log(`new game! ${currentPlayer}'s turn`);

}

// fix end of game announcements. when it's over, it should say game over, new game, and "x's turn."

// 💭 Ask yourself:
// - What variables do I need to reset?
// - Should I display a new blank board afterward?

// 🧪 Test ideas:
// - After win, call reset() → board clears, X starts



// =======================================================
// ✅ Build Order Checklist
// =======================================================
//
// 1️⃣ Setup data (board, player, gameOver)
// 2️⃣ render() — visualize the board
// 3️⃣ placeMark() — safely add moves
// 4️⃣ isWin() — detect 3-in-a-row
// 5️⃣ isFull() / isTie() — detect end conditions
// 6️⃣ playRound() — main game controller
// 7️⃣ reset() — new game
//
// 💡 Use console.log() frequently to verify your state.
// 💡 Don’t move on until your current step behaves as expected.
// 💡 This is about building understanding — not memorizing syntax.
