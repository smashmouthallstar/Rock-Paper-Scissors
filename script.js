// script.js

// TO DO: See if anon or arrow function will be more appropriate here below.

// Create function to return rock paper or scissors as string for computer
function getComputerChoice() {
	const num = Math.random()
	if (num <= .33) {
		return "rock";
	} else if (num <= .66) {
		return "paper";
	} else {
		return "scissors";
	}
}

// Create function to return rock paper or scissors as string for human
function getHumanChoice(choice) { 
	return choice
}

// Declare score variables
let humanScore = 0;
let computerScore = 0;

// Write logic for single round

	// TO DO: See if a switch statement or helper functions will be more appropriate here below.

function playRound (computerChoice = getComputerChoice(), humanChoice = getHumanChoice()) {
	let winner;

	// TO DO: Convert next 3 sections into a function to return the winner for clarity.

	
	// Computer plays rock conditions
	
	if (computerChoice == "rock" && humanChoice == "paper") { 
		winner = "human";
		console.log("Paper beats rock, you win!");
	} else if (computerChoice == "rock" && humanChoice == "scissors") {
		winner = "computer";
		console.log("Rock beats scissors, you lose :(");
	}

	// Computer plays paper conditions

	if (computerChoice == "paper" && humanChoice == "scissors") {
		winner = "human";
		gameMessage.textContent = ("Scissors beats paper, you win!");
	} else if (computerChoice == "paper" && humanChoice == "rock") {
		winner = "computer";
		console.log("Paper beats rock, you lose :(");
	}
	
	// Computer plays scissors conditions
	
	if (computerChoice == "scissors" && humanChoice == "rock") {
		winner = "human";
		console.log("Rock beats scissors, you win!");
	} else if (computerChoice == "scissors" && humanChoice == "paper") {
		winner = "computer";
		console.log("Scissors beats paper, you lose :(");
	}

	// Increment winner score
	if (winner == "human") {
		humanScore += 1;
		console.log(`Human score is ${humanScore} and computer score is ${computerScore}`);
	} else if (winner == "computer") {
		computerScore += 1;
		console.log(`Human score is ${humanScore} and computer score is ${computerScore}`);
	} else {
	console.log("This round was a tie!") // Tie message
	console.log(`Human score is ${humanScore} and computer score is ${computerScore}`);
	}
}

// RPS UI

const rock = document.createElement("button");
rock.textContent = "Rock";
const paper = document.createElement("button");
paper.textContent = "Paper";
const scissors = document.createElement("button");
scissors.textContent = "Scissors";
const div = document.createElement("div");
div.textContent = "What will you throw?";

rock.addEventListener("click", () => {
	playRound(getComputerChoice(),"rock");
});
paper.addEventListener("click", () => {
	playRound(getComputerChoice(),"paper");
});
scissors.addEventListener("click", () => {
	playRound(getComputerChoice(),"scissors");
});

const body = document.querySelector("body");

body.appendChild(rock);
body.appendChild(paper);
body.appendChild(scissors);
body.appendChild(div);
