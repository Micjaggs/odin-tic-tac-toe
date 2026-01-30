
// Plyaer factory
const Player = (name, marker) => ({name, marker});


// Gameboard module
const gameBoard = (() => {
    const board = Array(9).fill("")

    const isValidIndex = (index) => {
      return Number.isInteger(index) && index >= 0 && index < 9;
    }

    const reset = () => {
      board.fill("")
    }

    const getBoard = () => board.slice();

    const getCell = (index) => {
      if (!isValidIndex(index)) return null;
      return board[index];
    }

    const setCell = (index, marker) => {
      if(!isValidIndex(index)) return false;
      if(marker !== 'X' && marker !== "O") return false;
      if(!isEmptyCell(index)) return false;

      board[index] = marker;
      
      return true;
    }

    const isEmptyCell = (index) => {
      if (!isValidIndex(index)) return false;
      return board[index] === "";
    }

    return {
      reset,
      getBoard,
      getCell,
      setCell,
      isEmptyCell
    }
})();

//Game controller module
const gameController = (() => {
    let players = [];
    let currentPlayerIndex = 0;
    let gameOver = false;

    const WIN_LINES = [
         [0, 1, 2],
         [3, 4, 5],
         [6, 7, 8],
         [0, 3, 6],
         [1, 4, 7],
         [2, 5, 8],
         [0, 4, 8],
         [2, 4, 6],
    ]

    const startNewGame = (p1Name, p2Name) => {
        players = [Player(p1Name, "X"), Player(p2Name, "O")];
        currentPlayerIndex = 0;
        gameOver = false;
        gameBoard.reset()
    }

    const getCurrentPlayer = () => players[currentPlayerIndex];

    const isGameOver = () => gameOver;

    const checkWinner = () => {
         const board = gameBoard.getBoard()

         for (const [a, b, c] of WIN_LINES) {
            const p1 = board[a];
            if (p1 !== "" && p1 === board[b] && p1 === board[c]) return p1;
         }
         return null
      };

      const checkTie = () => {
         let board = gameBoard.getBoard();
         return board.every(cell => cell !== "")
      }

      const switchTurn = () => {
         currentPlayerIndex = (currentPlayerIndex + 1) % players.length;
      }

    const playTurn = (index) => {
      if (gameOver) return { ok: false, reason: "Game is already over" };

      if (players.length === 0) return { ok: false, reason: "Game has not started" };

      let player = getCurrentPlayer();

      const placed = gameBoard.setCell(index, player.marker);

      if (!placed) return { ok: false, reason: "invalid move"}

      const winner = checkWinner();

      if (winner) {
         gameOver = true;
         return { ok: true, winner, tie: false };
      }
      
      const tie = checkTie();

      if (tie) {
         gameOver = true;
         return { ok: true, winner: null, tie: true };
      }

      switchTurn();
      return { ok: true, winner: null, tie: false }
    }

    return {
      startNewGame,
      playTurn,
      isGameOver,
      getCurrentPlayer
    }

})();

// Console UI module - still testing, want to start building out html and DOM controller.

const consoleUI = (() => {
   let scriptedMoves = [0, 4, 1, 3, 2];
   let movePointer = 0

   const getScriptedMove = () => {
      if (movePointer >= scriptedMoves.length) return null;
      return scriptedMoves[movePointer++]
   }

   const renderBoard = (boardArray) => {
      const display = boardArray.map((cell, index) => {
         if (cell === "") return index;
         return cell;
      })
      console.log(`${display[0]} | ${display[1]} | ${display[2]}`);
      console.log("--+---+--");
      console.log(`${display[3]} | ${display[4]} | ${display[5]}`);
      console.log("--+---+--");
      console.log(`${display[6]} | ${display[7]} | ${display[8]}`);
   }

   const getMoveInput = (currentPlayer) => {
      const move = getScriptedMove();
      console.log(`${currentPlayer.name} (${currentPlayer.marker}) chooses ${move}`);
      return move

   }

   const run = () => {
      gameController.startNewGame("jeff", "pete")
      while (!gameController.isGameOver()) {
      renderBoard(gameBoard.getBoard());
      const currentPlayer = gameController.getCurrentPlayer();
      const move = getMoveInput(currentPlayer);

       if (move === null) {
         console.log('No scripted moves, stopping');
         break;
      }
      const result = gameController.playTurn(move);
      
     

      if (!result.ok) {
         console.log(`invalid move ${result.reason}`);
         continue;
      }

      if (result.winner) {
         renderBoard(gameBoard.getBoard());
         console.log(`${result.winner} wins!`);
         break;
      }

      if (result.tie) {
         renderBoard(gameBoard.getBoard());
         console.log(`It's a tie`);
         break;
      }

  }
 
};

return { run };

})();

consoleUI.run()
