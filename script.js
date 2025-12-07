let currentPlayer = 'X';
let gameBoard = ['', '', '', '', '', '', '', '', ''];
let gameActive = true;

const winningConditions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

const cells = document.querySelectorAll('.cell');
const statusText = document.getElementById('status');
const resetButton = document.getElementById('reset');
const newGameButton = document.getElementById('new-game');

cells.forEach(cell => {
    cell.addEventListener('click', handleCellClick);
});

resetButton.addEventListener('click', resetGame);
newGameButton.addEventListener('click', startNewGame);

function handleCellClick(e) {
    const cellIndex = e.target.id;

    if (gameBoard[cellIndex] !== '' || !gameActive) return;

    gameBoard[cellIndex] = currentPlayer;
    e.target.textContent = currentPlayer;

    checkWinner();
    switchPlayer();
}

function switchPlayer() {
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    statusText.textContent = `Player ${currentPlayer}'s turn`;
}

function checkWinner() {
    for (let condition of winningConditions) {
        let [a, b, c] = condition;
        if (gameBoard[a] === gameBoard[b] && gameBoard[b] === gameBoard[c] && gameBoard[a] !== '') {
            gameActive = false;
            statusText.textContent = `Player ${gameBoard[a]} wins!`;
            highlightWinner(condition);
            return;
        }
    }

    if (!gameBoard.includes('')) {
        gameActive = false;
        statusText.textContent = 'It\'s a draw!';
    }
}

function highlightWinner(condition) {
    condition.forEach(index => {
        cells[index].style.background = 'linear-gradient(145deg, #f00, #800)';
        cells[index].style.color = '#fff';
    });
}

function resetGame() {
    gameBoard = ['', '', '', '', '', '', '', '', ''];
    gameActive = true;
    currentPlayer = 'X';
    cells.forEach(cell => {
        cell.textContent = '';
        cell.style.background = 'linear-gradient(145deg, #00f, #000)';
        cell.style.color = '#0ff';
    });
    statusText.textContent = `Player ${currentPlayer}'s turn`;
}

function startNewGame() {
    resetGame();
    statusText.textContent = 'New Game Started!';
    setTimeout(() => {
        statusText.textContent = `Player ${currentPlayer}'s turn`;
    }, 1500);
}