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

const playGame = (() => {
  const buttonDisplay = document.createElement("div");
  const rockButton = document.createElement("button");
  const paperButton = document.createElement("button");
  const scissorsButton = document.createElement("button");
  const displayDiv = document.createElement("div");
  buttonDisplay.classList.add("button-display");
  displayDiv.classList.add("display");
  const body = document.querySelector("body");

  body.appendChild(buttonDisplay);
  buttonDisplay.appendChild(rockButton);
  buttonDisplay.appendChild(paperButton);
  buttonDisplay.appendChild(scissorsButton);
  body.appendChild(displayDiv);

  rockButton.textContent = "ROCK";
  paperButton.textContent = "PAPER";
  scissorsButton.textContent = "SCISSORS";

  let humanScore = 0;
  let computerScore = 0;
  let winnerAnnouncement = null;

  const humanScoreH3 = document.createElement("h3");
  const computerScoreH3 = document.createElement("h3");
  const winnerAnnouncementH3 = document.createElement("h3");
  winnerAnnouncementH3.style.color = "white";
  displayDiv.appendChild(humanScoreH3);
  displayDiv.appendChild(computerScoreH3);
  displayDiv.appendChild(winnerAnnouncementH3);

  humanScoreH3.classList.add("human-score");
  computerScoreH3.classList.add("computer-score");

  const announceWin = () => {
    if(humanScore > computerScore) 
      {
        return "YOU WIN GAME!";
      }
    else if(humanScore < computerScore) 
      {
        return "YOU LOOSE GAME!";
      }
    else 
      {
        return "YOU TIE GAME!";
      }
  };

  const playRound = (humanChoice, computerChoice) => {
      
    humanChoice = humanChoice.toLowerCase();
    if (humanChoice == "rock") {
      if (computerChoice == "rock") {
        winnerAnnouncement = ("TIE");
        humanScore += 1;
        computerScore += 1;
      } else if (computerChoice == "paper") {
        winnerAnnouncement = ("YOU LOOSE! PAPER BEATS ROCK");
        computerScore += 1;
      } else if (computerChoice == "scissors") {
        winnerAnnouncement = ("YOU WIN! ROCK BEATS SCISSORS");
        humanScore += 1;
      }
    } else if (humanChoice == "paper") {
      if (computerChoice == "rock") {
        winnerAnnouncement = ("YOU WIN! PAPER BEATS ROCK");
        humanScore += 1;
      } else if (computerChoice == "paper") {
        winnerAnnouncement = ("TIE!");
        computerScore += 1;
        humanScore += 1;
      } else if (computerChoice == "scissors") {
        winnerAnnouncement = ("YOU LOOSE! SCISSORS BEATS PAPER");
        computerScore += 1;
      }
    } else {
      // humanChoice == scissors
      if (computerChoice == "rock") {
        winnerAnnouncement = ("YOU LOOSE! ROCK BEATS SCISSORS");
        computerScore += 1;
      } else if (computerChoice == "paper") {
        winnerAnnouncement = ("YOU WIN! SCISSORS BEATS PAPER");
        humanScore += 1;
      } else if (computerChoice == "scissors") {
        winnerAnnouncement = ("TIE!");
        computerScore += 1;
        humanScore += 1;
      }
    }
    humanScoreH3.textContent = `Human Score: ${humanScore}`;
    computerScoreH3.textContent = `Computer Score: ${computerScore}`;
    if(humanScore == 5 || computerScore == 5){
      winnerAnnouncementH3.style.color = "gold";
      winnerAnnouncement = announceWin();
      winnerAnnouncementH3.textContent =  winnerAnnouncement;
    }
    else{
      winnerAnnouncementH3.style.color = "white";
      winnerAnnouncementH3.textContent =  winnerAnnouncement;
    }
    
  };
    if(humanScore == 5 || computerScore == 5){
      rockButton.removeEventListener("click", () => 
      {
        playRound("rock", getComputerChoice());
      });
    paperButton.removeEventListener("click", () => 
      {
        playRound("paper", getComputerChoice());
      });
    scissorsButton.removeEventListener("click", () => 
      {
        playRound("scissors", getComputerChoice());
      });
    }
    
    rockButton.addEventListener("click", () => 
      {
        (humanScore == 5 || computerScore == 5) ? rockButton.removeEventListener("click", () => playRound("rock", getComputerChoice)) : playRound("rock", getComputerChoice());
      });
    paperButton.addEventListener("click", () => 
      {
        (humanScore == 5 || computerScore == 5) ? paperButton.removeEventListener("click", () => playRound("paper", getComputerChoice)) : playRound("paper", getComputerChoice());
      });
    scissorsButton.addEventListener("click", () => 
      {
         (humanScore == 5 || computerScore == 5) ? scissorsButton.removeEventListener("click", () => playRound("scissors", getComputerChoice)) : playRound("scissors", getComputerChoice());
      });

})();

