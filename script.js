// ===========================
// 1. Greeting Function (Kept from your original code)
// ===========================

function displayGreeting() {
    // Targets the <p id="greeting"></p> element
    const greetingText = document.getElementById("greeting");

    const hour = new Date().getHours();
    let message = "";

    if (hour < 12) {
        message = "Good morning! Ready to play?";
    } else if (hour < 18) {
        message = "Good afternoon! Time for a fun quick game?";
    } else {
        message = "Good evening! Let's guess some hot numbers.";
    }

    // Check if the element exists before setting text
    if (greetingText) {
        greetingText.textContent = message;
    }
}

// Run the greeting function immediately
displayGreeting();


// ===========================
// 2. Number Guessing Game Logic (New Code)
// ===========================

// Game variables
const MIN_NUM = 1;
const MAX_NUM = 50;
let secretNumber = Math.floor(Math.random() * (MAX_NUM - MIN_NUM + 1)) + MIN_NUM;
let attempts = 0;

// DOM Elements
const guessInput = document.getElementById('guessInput');
const guessBtn = document.getElementById('guessBtn');
const feedback = document.getElementById('feedback');
const attemptCountSpan = document.getElementById('attemptCount');
const resetBtn = document.getElementById('resetBtn');


// Function to handle the user's guess
function checkGuess() {
    const userGuess = parseInt(guessInput.value);

    // Basic input validation
    if (isNaN(userGuess) || userGuess < MIN_NUM || userGuess > MAX_NUM) {
        feedback.textContent = `Please enter a number between ${MIN_NUM} and ${MAX_NUM}.`;
        feedback.style.color = 'orange';
        return;
    }

    attempts++;
    attemptCountSpan.textContent = attempts;

    // Check the guess
    if (userGuess === secretNumber) {
        feedback.textContent = `🎉 Congratulations! You guessed the number ${secretNumber} in ${attempts} attempts!`;
        feedback.style.color = 'green';
        guessBtn.disabled = true; // Disable button on win
    } else if (userGuess < secretNumber) {
        feedback.textContent = "Too low! Try a higher number.";
        feedback.style.color = 'red';
    } else {
        feedback.textContent = "Too high! Try a lower number.";
        feedback.style.color = 'red';
    }

    guessInput.value = ''; // Clear the input field
}

// Function to reset the game
function resetGame() {
    // Generate a new secret number
    secretNumber = Math.floor(Math.random() * (MAX_NUM - MIN_NUM + 1)) + MIN_NUM;
    attempts = 0;

    // Reset DOM elements
    attemptCountSpan.textContent = attempts;
    feedback.textContent = '';
    guessInput.value = '';
    guessBtn.disabled = false; // Re-enable button

    // You can add a small message here if you like
    // feedback.textContent = "Game reset! Start guessing again.";
}


// Event Listeners
guessBtn.addEventListener('click', checkGuess);
resetBtn.addEventListener('click', resetGame);

// Allow guessing by pressing Enter in the input field
guessInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        checkGuess();
    }
});


/*
// ===========================
// 3. Removed Irrelevant Code
// ===========================
// The following code was removed because the HTML does not contain these elements:
// 
// // Removed: Add hover effect message for skills ('.skill' elements)
// const skills = document.querySelectorAll(".skill"); 
// // Removed: Simple alert when clicking email button or link ('#contactEmail' element)
// const contactEmail = document.getElementById("contactEmail"); 
*/