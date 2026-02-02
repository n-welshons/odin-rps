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
    console.log(choice);
}
function getHumanChoice () {
    let choice = prompt("Make your move, type \"rock\" \"paper\" or \"scissors\".");
}
getHumanChoice ();
getComputerChoice ();