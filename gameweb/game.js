const gridContainer = document.getElementById('grid');
const selectedWordDisplay = document.getElementById('selectedWord').querySelector('span');
const scoreDisplay = document.getElementById('score');
let selectedWord = [];
let score = 0;

// English alphabet for generating random letters
const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const gridSize = 5;

// Initialize the grid with random letters
let grid = [];

function generateGrid() {
    grid = [];
    gridContainer.innerHTML = '';
    for (let i = 0; i < gridSize * gridSize; i++) {
        const letter = alphabet[Math.floor(Math.random() * alphabet.length)];
        grid.push(letter);
        const cell = document.createElement('div');
        cell.textContent = letter;
        cell.dataset.index = i;
        cell.addEventListener('click', selectLetter);
        gridContainer.appendChild(cell);
    }
}

// Select letter for forming a word
function selectLetter(e) {
    const index = e.target.dataset.index;
    if (!e.target.classList.contains('selected')) {
        selectedWord.push({ letter: e.target.textContent, index });
        e.target.classList.add('selected');
        updateSelectedWord();
    }
}

// Update the displayed selected word
function updateSelectedWord() {
    selectedWordDisplay.textContent = selectedWord.map(item => item.letter).join('');
}

// Validate and submit word
document.getElementById('submitWord').addEventListener('click', () => {
    const word = selectedWord.map(item => item.letter).join('');
    if (isValidWord(word)) {
        score += word.length;
        scoreDisplay.textContent = `Score: ${score}`;
        removeSelectedLetters();
        dropNewLetters();
    }
    clearSelectedWord();
});

// Simple word validation (add your own word list)
function isValidWord(word) {
    // For now, we will accept any word longer than 2 letters.
    return word.length > 2;
}

// Remove selected letters and shift the grid down
function removeSelectedLetters() {
    selectedWord.forEach(item => {
        grid[item.index] = null; // Mark for removal
        const cell = gridContainer.querySelector(`div[data-index="${item.index}"]`);
        cell.classList.remove('selected');
        cell.textContent = '';
    });
}

// Drop new letters from above to fill the empty spots
function dropNewLetters() {
    for (let i = 0; i < gridSize; i++) {
        for (let j = gridSize - 1; j >= 0; j--) {
            const index = j * gridSize + i;
            if (!grid[index]) {
                grid[index] = alphabet[Math.floor(Math.random() * alphabet.length)];
                const cell = gridContainer.querySelector(`div[data-index="${index}"]`);
                cell.textContent = grid[index];
            }
        }
    }
}

// Clear the selected word and reset selection
function clearSelectedWord() {
    selectedWord = [];
    updateSelectedWord();
}

// Shuffle grid
document.getElementById('shuffleGrid').addEventListener('click', generateGrid);

// Initialize the game
generateGrid();
