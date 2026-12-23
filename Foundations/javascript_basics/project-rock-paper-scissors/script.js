/*
* Author: Yasin Zahir

* Date: Dec. 11, 2026

* Program: Rock, Paper, Scissors
*/

// Create a new function named getComputerChoice

const getComputerChoice = () => {
  let randNum = Math.floor(Math.random() * 3) + 1;
  if (randNum === 1) return "rock";
  else if (randNum === 2) return "paper";
  return "scissors";
};

//Create a new function named getHumanChoice.
// Write the code so that getHumanChoice will return one of the valid choices depending on what the user inputs.



/*
Your game will keep track of the players score. You will write variables to keep track of the players score.

Create two new variables named humanScore and computerScore in the global scope.
Initialize those variables with the value of 0.
*/

/*
Your game will be played round by round. You will write a function that takes the human and computer player choices as arguments, plays a single round, increments the round winner’s score and logs a winner announcement.

Create a new function named playRound.
Define two parameters for playRound: humanChoice and computerChoice. Use these two parameters to take the human and computer choices as arguments.
Make your function’s humanChoice parameter case-insensitive so that players can input “rock”, “ROCK”, “RocK”, or other variations.
Write the code for your playRound function to console.log a string value representing the round winner, such as: “You lose! Paper beats Rock”.
Increment the humanScore or computerScore variable based on the round winner.
*/

/*
Your game will play 5 rounds. You will write a function named playGame that calls playRound to play 5 rounds, keeps track of the scores and declares a winner at the end.

Create a new function named playGame.
Move your playRound function and score variables so that they’re declared inside of the new playGame function
Play 5 rounds by calling playRound 5 times.

*/

const playGame = () => {
  const rockButton = document.createElement("button");
  const paperButton = document.createElement("button");
  const scissorsButton = document.createElement("button");
  const body = document.querySelector("body");

  body.appendChild(rockButton);
  body.appendChild(paperButton);
  body.appendChild(scissorsButton);

  rockButton.textContent = "ROCK";
  paperButton.textContent = "PAPER";
  scissorsButton.textContent = "SCISSORS";

  let humanScore = 0;
  let computerScore = 0;


  const playRound = (humanChoice, computerChoice) => {
        if(humanScore + computerScore == 5){
      if(humanScore > computerScore) alert("YOU WIN GAME!")
      else if(humanScore < computerScore) alert("YOU LOOSE GAME!")
      else alert("YOU TIE GAME!");
  }
    humanChoice = humanChoice.toLowerCase();
    if (humanChoice == "rock") {
      if (computerChoice == "rock") {
        alert("TIE");
        humanScore += 1;
        computerScore += 1;
      } else if (computerChoice == "paper") {
        alert("YOU LOOSE! PAPER BEATS ROCK");
        computerScore += 1;
      } else if (computerChoice == "scissors") {
        alert("YOU WIN! ROCK BEATS SCISSORS");
        humanScore += 1;
      }
    } else if (humanChoice == "paper") {
      if (computerChoice == "rock") {
        alert("YOU WIN! PAPER BEATS ROCK");
        humanScore += 1;
      } else if (computerChoice == "paper") {
        alert("TIE!");
        computerScore += 1;
        humanScore += 1;
      } else if (computerChoice == "scissors") {
        alert("YOU LOOSE! SCISSORS BEATS PAPER");
        computerScore += 1;
      }
    } else {
      // humanChoice == scissors
      if (computerChoice == "rock") {
        alert("YOU LOOSE! ROCK BEATS SCISSORS");
        computerScore += 1;
      } else if (computerChoice == "paper") {
        alert("YOU WIN! SCISSORS BEATS PAPER");
        humanScore += 1;
      } else if (computerChoice == "scissors") {
        alert("TIE!");
        computerScore += 1;
        humanScore += 1;
      }
    }
  };

  /*
  for (let i = 0; i < 5; i++) {
    playRound(getHumanChoice(), getComputerChoice());
    console.log(`HUMAN SCORE: ${humanScore}`);
    console.log(`COMPUTER SCORE: ${computerScore}`);
  }
  */

    rockButton.addEventListener("click", () => playRound("rock", getComputerChoice()));
    paperButton.addEventListener("click", () => playRound("paper", getComputerChoice()));
    scissorsButton.addEventListener("click", () => playRound("scissors", getComputerChoice()));


};

playGame();
