// DOM Elements
const playerScoreSpan = document.getElementById('player-score');
const computerScoreSpan = document.getElementById('computer-score');
const playerChoiceDisplay = document.getElementById('player-choice');
const computerChoiceDisplay = document.getElementById('computer-choice');
const gameResultDisplay = document.getElementById('game-result');
const choiceButtons = document.querySelectorAll('.choice-button');

// Game Variables
let playerScore = 0;
let computerScore = 0;

// Function to get computer's choice
function getComputerChoice() {
    const choices = ['Rock', 'Paper', 'Scissors'];
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}

// Function to determine the winner
function determineWinner(playerChoice, computerChoice) {
    if (playerChoice === computerChoice) {
        return "It's a draw!";
    } else if (
        (playerChoice === 'Rock' && computerChoice === 'Scissors') ||
        (playerChoice === 'Paper' && computerChoice === 'Rock') ||
        (playerChoice === 'Scissors' && computerChoice === 'Paper')
    ) {
        playerScore++;
        return "You win!";
    } else {
        computerScore++;
        return "You lose!";
    }
}

// Function to play a round
function playRound(playerChoice) {
    const computerChoice = getComputerChoice();

    playerChoiceDisplay.textContent = playerChoice;
    computerChoiceDisplay.textContent = computerChoice;

    const result = determineWinner(playerChoice, computerChoice);
    gameResultDisplay.textContent = result;

    playerScoreSpan.textContent = playerScore;
    computerScoreSpan.textContent = computerScore;
}

// Event Listeners for choice buttons
choiceButtons.forEach(button => {
    button.addEventListener('click', () => {
        playRound(button.id.charAt(0).toUpperCase() + button.id.slice(1));
    });
});


