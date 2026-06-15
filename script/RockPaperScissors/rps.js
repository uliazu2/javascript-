let humanScore = 0;
let computerScore = 0;
console.log("funfando");
function getComputerChoice(){
    let ComputerChoice = Math.floor(Math.random() * 3)
    if(ComputerChoice == 0){
        return "Rock";
    } else if(ComputerChoice == 1){
        return "Paper";
    } else{
        return "Scissors";
    }
}
function getHumanChoice(){
    let humanChoice = parseInt(prompt("0 - Rock, 1 - Paper, 2 - Scissors"))
    if(humanChoice == 0){
        return "Rock";
    } else if(humanChoice == 1){
        return "Paper";
    } else{
        return "Scissors";
    }
}
function playRound(humanChoice, computerChoice){
    if (humanChoice === computerChoice) {
        return "Draw";
    }
    if (
        (humanChoice === "Rock" && computerChoice === "Scissors") ||
        (humanChoice === "Paper" && computerChoice === "Rock") ||
        (humanChoice === "Scissors" && computerChoice === "Paper")
    ) {
        humanScore++; // Soma os pontos ANTES do return
        return "Human Wins";
    } else {
        computerScore++; 
        return "Computer Wins";
    }
}
const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();
let times = 0;
for (let rodada = 1; rodada <= 5; rodada++) {
    console.log("Rodada " + rodada);
    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();
    
    console.log(playRound(humanSelection, computerSelection));
}
console.log(playRound(humanSelection, computerSelection));
console.log("HumanScore: " + humanScore + " ComputerScore: " + computerScore)