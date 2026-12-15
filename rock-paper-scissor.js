const choices = ["rock", "paper", "scissor"];

function getRandomInt(max) {
  return Math.floor(Math.random() * max);
}

function getComputerChoice() {
  const randomNumber = getRandomInt(3);
  return choices[randomNumber];
}

function getHumanChoice() {
  let humanChoice = prompt("rock / paper / scissor");

  if (humanChoice !== null) {
    humanChoice = humanChoice.toLowerCase();
  }

  while (humanChoice !== null && !choices.includes(humanChoice)) {
    console.log("Invalid choice. Try again.");

    humanChoice = prompt("rock / paper / scissor");

    if (humanChoice !== null) {
      humanChoice = humanChoice.toLowerCase();
    }
  }
  return humanChoice;
}

function playRound(humanChoice, computerChoice) {
  console.log("You chose:", humanChoice);
  console.log("Computer chose:", computerChoice);

  if (
    (humanChoice === "rock" && computerChoice === "scissor") ||
    (humanChoice === "paper" && computerChoice === "rock") ||
    (humanChoice === "scissor" && computerChoice === "paper")
  ) {
    console.log("You Win");
    return "human";
  } else if (
    (computerChoice === "rock" && humanChoice === "scissor") ||
    (computerChoice === "paper" && humanChoice === "rock") ||
    (computerChoice === "scissor" && humanChoice === "paper")
  ) {
    console.log("Computer Win");
    return "computer";
  } else if (humanChoice === computerChoice) {
    console.log("tie");
    return "tie";
  }
}

function playGame() {
  let humanScore = 0;
  let computerScore = 0;

  for (let i = 1; i <= 5; i++) {
    const humanSelection = getHumanChoice();

    if (humanSelection === null) {
      console.log("Came Cancelled");
      return;
    }

    const computerSelection = getComputerChoice();

    const result = playRound(humanSelection, computerSelection);

    if (result === "human") {
      humanScore++;
    } else if (result === "computer") {
      computerScore++;
    }

    console.log("-----------");
    console.log("Score Round :", i);
    console.log("Human :", humanScore);
    console.log("Computer :", computerScore);
  }
  console.log("**************");
  console.log("Game finished");
  console.log("Human :", humanScore);
  console.log("Computer :", computerScore);

  if (humanScore > computerScore) {
    console.log("Human wins the game");
  } else if (computerScore > humanScore) {
    console.log("Computer wins the game");
  } else {
    console.log("Tie");
  }
}

function startGame() {
  let ansChoice = "yes";

  while (ansChoice === "yes") {
    playGame();

    ansChoice = prompt("Would you like to play again? yes / no");

    if (ansChoice !== null) {
      ansChoice = ansChoice.toLowerCase();
    }

    while (ansChoice !== "yes" && ansChoice !== "no" && ansChoice !== null) {
      ansChoice = prompt("Would you like to play again? yes / no");

      if (ansChoice !== null) {
        ansChoice = ansChoice.toLowerCase();
      }
    }
  }

  console.log("Thanks for playing!");
}

startGame();
