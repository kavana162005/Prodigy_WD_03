const cells = document.querySelectorAll('.cell');
const playerXBox = document.getElementById('playerX');
const playerOBox = document.getElementById('playerO');
const resultOverlay = document.getElementById('resultOverlay');
const winnerText = document.getElementById('winnerText');

let currentPlayer = "X";
let gameState = ["", "", "", "", "", "", "", "", ""];
let gameActive = true;

// 8 possible winning patterns
const winPatterns = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Horizontal
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Vertical
    [0, 4, 8], [2, 4, 6]             // Diagonal
];

function handleCellClick(e) {
    const clickedCell = e.target;
    const index = clickedCell.getAttribute('data-index');

    // Ignore if cell is filled or game is over
    if (gameState[index] !== "" || !gameActive) return;

    // Update logical state and visual grid
    gameState[index] = currentPlayer;
    clickedCell.innerText = currentPlayer;
    clickedCell.classList.add(currentPlayer.toLowerCase());

    if (checkWin()) {
        showResult(`PLAYER ${currentPlayer} WINS!`);
    } else if (isDraw()) {
        showResult("IT'S A DRAW!");
    } else {
        swapPlayer();
    }
}

function swapPlayer() {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    playerXBox.classList.toggle('active');
    playerOBox.classList.toggle('active');
}

function checkWin() {
    // Check if any winPattern matches current game state
    return winPatterns.some(pattern => {
        return pattern.every(index => {
            return gameState[index] === currentPlayer;
        });
    });
}

function isDraw() {
    return !gameState.includes("");
}

function showResult(msg) {
    gameActive = false;
    winnerText.innerText = msg;
    resultOverlay.classList.add('show');
}

function resetGame() {
    // Reset all variables
    gameState = ["", "", "", "", "", "", "", "", ""];
    gameActive = true;
    currentPlayer = "X";
    
    // Reset UI
    resultOverlay.classList.remove('show');
    playerXBox.classList.add('active');
    playerOBox.classList.remove('active');
    
    cells.forEach(cell => {
        cell.innerText = "";
        cell.classList.remove('x', 'o');
    });
}

// Attach listeners to every cell
cells.forEach(cell => cell.addEventListener('click', handleCellClick));