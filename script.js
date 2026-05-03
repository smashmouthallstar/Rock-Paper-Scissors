// script.js

// Create function to return rock paper or scissors as string for compute
function getComputerChoice() {
	const num = Math.random()
	if (num <= .33) {
		return "rock";
	} else if (num <= .66) {
		return "paper";
	} else {
		return "scissors";}
}

// Create function to return rock paper or scissors as string for human
function getHumanChoice() {
	const choice = prompt("What will you throw?");
	return choice.toLowerCase();
}

// Declare score variables
let humanScore = 0;
let computerScore = 0;
