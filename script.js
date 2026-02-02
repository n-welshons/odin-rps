function getComputerChoice () {
    let choice = Math.random();
    if (choice >= 0 && choice <= 0.3) {
        choice = "rock";
    }
    else if (choice > 0.3 && choice <= 0.6) {
        choice = "paper";
    }
    else {
        choice = "scissors";
    }
    return choice;
}
function getHumanChoice () {
    let choice = prompt("Make your move, type \"rock\" \"paper\" or \"scissors\".");
    choice = choice.toLowerCase();
    console.log("you chose " +choice +".");
    return choice;
}
function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase();
    if (humanChoice == "rock" && computerChoice == "rock") {
        console.log("computer chose rock, it's a tie");
        round += 1;
    }
    if (humanChoice == "rock" && computerChoice == "paper") {
        console.log("computer chose paper, you lose");
        computerScore += 1;
        round += 1;
    }
    if (humanChoice == "rock" && computerChoice == "scissors") {
        console.log("computer chose scissors, you win");
        humanScore += 1;
        round += 1;
    }
    if (humanChoice == "paper" && computerChoice == "rock") {
        console.log("computer chose rock, you win");
        humanScore += 1;
        round += 1;
    }
    if (humanChoice == "paper" && computerChoice == "paper") {
        console.log("computer chose paper, it's a tie");
        round += 1;
    }
    if (humanChoice == "paper" && computerChoice == "scissors") {
        console.log("computer chose scissors, you lose");
        computerScore += 1;
        round += 1;
    }
    if (humanChoice == "scissors" && computerChoice == "rock") {
        console.log("computer chose rock, you lose");
        computerScore += 1;
        round += 1;
    }
    if (humanChoice == "scissors" && computerChoice == "paper") {
        console.log("computer chose paper, you win");
        humanScore += 1;
        round += 1;
    }
    if (humanChoice == "scissors" && computerChoice == "scissors") {
        console.log("computer chose rock, it's a tie");
        round += 1;
    }
}
let round = 0;
let humanScore = 0;
let computerScore = 0;
const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();
playRound(humanSelection, computerSelection);
