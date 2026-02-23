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
    humanselection = document.getElementById("humanselection");
    computerselection = document.getElementById("computerselection");
    outcome = document.getElementById("outcome");
    if (humanChoice == "rock" && computerChoice == "rock") {
        humanselection.textContent = "rock";
        computerselection.textContent = "rock";
        outcome.textContent = "It's a tie.";
        round += 1;
    }
    if (humanChoice == "rock" && computerChoice == "paper") {
        humanselection.textContent = "rock";
        computerselection.textContent = "paper";
        outcome.textContent = "You lose.";
        computerScore +=1;
        round += 1;
    }
    if (humanChoice == "rock" && computerChoice == "scissors") {
        humanselection.textContent = "rock";
        computerselection.textContent = "scissors";
        outcome.textContent = "You win.";
        humanScore += 1;
        round += 1;
    }
    if (humanChoice == "paper" && computerChoice == "rock") {
        humanselection.textContent = "paper";
        computerselection.textContent = "rock";
        outcome.textContent = "You win.";
        humanScore += 1;
        round += 1;
    }
    if (humanChoice == "paper" && computerChoice == "paper") {
        humanselection.textContent = "paper";
        computerselection.textContent = "paper";
        outcome.textContent = "It's a tie.";
        round += 1;
    }
    if (humanChoice == "paper" && computerChoice == "scissors") {
        humanselection.textContent = "paper";
        computerselection.textContent = "scissors";
        outcome.textContent = "You lose.";
        computerScore += 1;
        round += 1;
    }
    if (humanChoice == "scissors" && computerChoice == "rock") {
        humanselection.textContent = "scissors";
        computerselection.textContent = "rock";
        outcome.textContent = "You lose.";
        computerScore += 1;
        round += 1;
    }
    if (humanChoice == "scissors" && computerChoice == "paper") {
        humanselection.textContent = "scissors";
        computerselection.textContent = "paper";
        outcome.textContent = "You win.";
        humanScore += 1;
        round += 1;
    }
    if (humanChoice == "scissors" && computerChoice == "scissors") {
        humanselection.textContent = "scissors";
        computerselection.textContent = "scissors";
        outcome.textContent = "It's a tie.";
        round += 1;
    }
}
function playGame() {
    const playerbuttons = document.getElementById("buttons");
    const playerScore = document.getElementById("humanscore");
    const AIScore = document.getElementById("computerscore");
    playerbuttons.addEventListener("click", (e) => {
        const humanSelection = e.target.id;
        const computerSelection = getComputerChoice();
        playRound(humanSelection, computerSelection);
        playerScore.textContent = humanScore
        AIScore.textContent = computerScore
        if (humanScore == 5) {
            alert("You win!");
        }
        if (computerScore == 5) {
            alert("Sorry, you lose!");
        }
        
    });
}
let round = 0;
let humanScore = 0;
let computerScore = 0;
playGame();
