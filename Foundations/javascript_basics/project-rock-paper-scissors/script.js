/*******************************
* Author: Yasin Zahir
* Date: Dec. 11, 2026
* Program: Rock, Paper, Scissors
********************************/



const getComputerChoice = () => {
  let randNum = Math.floor(Math.random() * 3) + 1;
  if (randNum === 1) return "rock";
  else if (randNum === 2) return "paper";
  return "scissors";
};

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
    const playRoundClick = (element) => playRound(element, getComputerChoice());
      
      rockButton.addEventListener("click", () =>
      {
        if (humanScore < 5 && computerScore < 5) {
          playRoundClick("rock");
         }
      });
    paperButton.addEventListener("click", () => 
      {
        if (humanScore < 5 && computerScore < 5) {
          playRoundClick("paper");
        }
      });
    scissorsButton.addEventListener("click", () => 
      {
         if (humanScore < 5 && computerScore < 5) {
            playRoundClick("scissors");
          }
      });

})();

