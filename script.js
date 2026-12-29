function getComputerChoice() {
  let random = Math.floor(Math.random() * 100) + 1;
  if (random <= 100 / 3) {
    console.log("rock");
    return "rock";
  } else if (random > 100 / 3 && random <= (100 / 3) * 2) {
    console.log("scissors");
    return "scissors";
  } else {
    console.log("paper");
    return "paper";
  }
}

function getHumanChoice() {
  let value = prompt("Choose one: rock, paper, or scissors");
  let realValue = value.toLowerCase();
  if (realValue === "rock") {
    console.log("rock");
    return "rock";
  } else if (realValue === "scissors") {
    console.log("scissors");
    return "scissors";
  } else {
    console.log("paper");
    return "paper";
  }
}

function playGame() {
  let humanScore = 0;
  let computerScore = 0;

  function playRound(humanChoice, computerChoice) {
    if (humanChoice !== computerChoice) {
      if (humanChoice === "rock" && computerChoice === "paper") {
        computerScore++;
        console.log("You lose! Paper beats Rock");
      } else if (humanChoice === "paper" && computerChoice === "rock") {
        humanScore++;
        console.log("You win! Paper beats Rocks");
      } else if (humanChoice === "scissors" && computerChoice === "paper") {
        humanScore++;
        console.log("You win! Scissors beats Paper");
      } else if (humanChoice === "paper" && computerChoice === "scissors") {
        computerScore++;
        console.log("You lose! Scissors beats Paper");
      } else if (humanChoice === "rock" && computerChoice === "scissors") {
        humanScore++;
        console.log("You win! Rock beats Scissors");
      } else {
        computerScore++;
        console.log("You lose! Rock beats Scissors");
      }
    } else {
      console.log("Tie");
    }
  }

  for (let i = 0; i < 5; i++) {
    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();

    playRound(humanSelection, computerSelection);
  }

  if (humanScore > computerScore) {
    console.log(`Winner, Your Score: ${humanScore} Opponents Score: ${computerScore}`);
  } else if (humanScore === computerScore) {
    console.log(`Tie, Your Score: ${humanScore} Opponents Score: ${computerScore}`);
  } else {
     console.log(`Loser, Your Score: ${humanScore} Opponents Score: ${computerScore}`);
  }
}

playGame();
