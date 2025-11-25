const boardElement = document.getElementById('board');
const cells = document.querySelectorAll('.cell');
const statusElement = document.getElementById('status');
const restartBtn = document.getElementById('restartBtn');

let board = ['', '', '', '', '', '', '', '', ''];
let currentPlayer = 'X'; // Human is 'X', Computer is 'O'
let gameActive = true;

const WINNING_COMBINATIONS = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
    [0, 4, 8], [2, 4, 6]             // Diagonals
];

// Initialize Game
function initGame() {
    cells.forEach(cell => {
        cell.addEventListener('click', handleCellClick);
        cell.classList.remove('x', 'o', 'win');
        cell.textContent = '';
    });
    restartBtn.addEventListener('click', restartGame);
    updateStatus(`Player ${currentPlayer}'s Turn`);
}

function handleCellClick(e) {
    const clickedCell = e.target;
    const clickedCellIndex = parseInt(clickedCell.getAttribute('data-index'));

    if (board[clickedCellIndex] !== '' || !gameActive || currentPlayer === 'O') {
        return;
    }

    handlePlayerMove(clickedCellIndex, 'X');
    
    if (gameActive) {
        setTimeout(computerMove, 500); // Small delay for realism
    }
}

function handlePlayerMove(index, player) {
    board[index] = player;
    const cell = cells[index];
    cell.textContent = player;
    cell.classList.add(player.toLowerCase());

    if (checkWin(board, player)) {
        endGame(false, player);
    } else if (isDraw(board)) {
        endGame(true);
    } else {
        currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
        updateStatus(currentPlayer === 'X' ? "Player X's Turn" : "Computer's Thinking...");
    }
}

function computerMove() {
    if (!gameActive) return;

    // Simple AI for now (Random) -> Upgrade to Minimax later
    // let availableIndices = board.map((val, idx) => val === '' ? idx : null).filter(val => val !== null);
    // let randomIndex = availableIndices[Math.floor(Math.random() * availableIndices.length)];
    
    // Minimax AI
    let bestScore = -Infinity;
    let move;
    
    for (let i = 0; i < 9; i++) {
        if (board[i] === '') {
            board[i] = 'O';
            let score = minimax(board, 0, false);
            board[i] = '';
            if (score > bestScore) {
                bestScore = score;
                move = i;
            }
        }
    }

    handlePlayerMove(move, 'O');
}

const scores = {
    O: 10,
    X: -10,
    tie: 0
};

function minimax(board, depth, isMaximizing) {
    let result = checkWinnerForMinimax();
    if (result !== null) {
        return scores[result];
    }

    if (isMaximizing) {
        let bestScore = -Infinity;
        for (let i = 0; i < 9; i++) {
            if (board[i] === '') {
                board[i] = 'O';
                let score = minimax(board, depth + 1, false);
                board[i] = '';
                bestScore = Math.max(score, bestScore);
            }
        }
        return bestScore;
    } else {
        let bestScore = Infinity;
        for (let i = 0; i < 9; i++) {
            if (board[i] === '') {
                board[i] = 'X';
                let score = minimax(board, depth + 1, true);
                board[i] = '';
                bestScore = Math.min(score, bestScore);
            }
        }
        return bestScore;
    }
}

function checkWinnerForMinimax() {
    for (let i = 0; i < WINNING_COMBINATIONS.length; i++) {
        const [a, b, c] = WINNING_COMBINATIONS[i];
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            return board[a];
        }
    }
    if (!board.includes('')) {
        return 'tie';
    }
    return null;
}


function checkWin(currentBoard, player) {
    return WINNING_COMBINATIONS.some(combination => {
        return combination.every(index => {
            return currentBoard[index] === player;
        });
    });
}

function isDraw(currentBoard) {
    return !currentBoard.includes('');
}

function endGame(draw, winner = null) {
    gameActive = false;
    if (draw) {
        updateStatus("It's a Draw!");
    } else {
        updateStatus(`Player ${winner} Wins!`);
        highlightWinningCells(winner);
    }
}

function highlightWinningCells(winner) {
    WINNING_COMBINATIONS.forEach(combination => {
        const [a, b, c] = combination;
        if (board[a] === winner && board[b] === winner && board[c] === winner) {
            cells[a].classList.add('win');
            cells[b].classList.add('win');
            cells[c].classList.add('win');
        }
    });
}

function updateStatus(message) {
    statusElement.textContent = message;
}

function restartGame() {
    board = ['', '', '', '', '', '', '', '', ''];
    currentPlayer = 'X';
    gameActive = true;
    cells.forEach(cell => {
        cell.classList.remove('x', 'o', 'win');
        cell.textContent = '';
    });
    updateStatus(`Player ${currentPlayer}'s Turn`);
}

initGame();
