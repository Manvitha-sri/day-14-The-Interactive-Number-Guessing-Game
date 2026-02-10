const secretNumber = Math.floor(Math.random() * 100) + 1;

// Game variables
let attempts = 0;
const maxAttempts = 5;
let isGameWon = false;

console.log("🎮 Welcome to the Number Guessing Game!");
console.log("Guess a number between 1 and 100");
console.log("You have 5 attempts");

// Game loop
while (attempts < maxAttempts && !isGameWon) {
  let userInput = prompt(
    `Attempt ${attempts + 1}: Enter your guess (1 - 100)`
  );

  // Convert string to number
  let userGuess = Number(userInput);

  // Validate input
  if (isNaN(userGuess) || userGuess < 1 || userGuess > 100) {
    alert("❌ Invalid input! Please enter a number between 1 and 100.");
    continue;
  }

  attempts++;

  // Game logic
  if (userGuess === secretNumber) {
    alert(`🎉 Congratulations! You guessed the number in ${attempts} attempts.`);
    isGameWon = true;
  } else if (userGuess > secretNumber) {
    alert("📉 Too High!");
  } else {
    alert("📈 Too Low!");
  }
}

// Game over condition
if (!isGameWon) {
  alert(`😢 Game Over! The correct number was ${secretNumber}.`);
}

console.log("Game Finished");
