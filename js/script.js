
// TICKET 1:Create function that randomly returns "rock", "paper", or "scissors"
function getComputerChoice() {
    let randomNumber = Math.floor(Math.random() * (3 - 1 + 1)) + 1;
    
    switch (randomNumber) {
        case 1:
            return "rock";
            break;
        case 2:
            return "paper";
            break;
        case 3:
            return "scissors";
            break;
    }
}

// ✓ TEST TICKET 1
// console.log(computerChoice);

// TICKET 2: Write function that prompts user to choose "rock", "paper", or "scissors" and returns their choice
function getHumanChoice() {
    return prompt(`Please choose:\n"rock"\n"paper"\n"scissors"`);
}

// ✓ TEST TICKET 2
// console.log(humanChoice);

// TICKET 3: declare humanScore and computerScore variables (set to 0)
let humanScore = 0;
let computerScore = 0;

// ✓ TEST TICKET 3
// console.log(`Human score is: ${humanScore}`);
// console.log(`Computer score is: ${computerScore}`);

// TICKET 4: Make a function that:
// 1. Takes the human and computer choices as arguments
// 2. Plays a round
// 3. Increments the winner's score 
// 4. Logs a winner announcement

function playRound(humanChoice, computerChoice) {
    let resultMessage;
    humanChoice = humanChoice.toLowerCase();
    // console.log(humanChoice);
    computerChoice = computerChoice.toLowerCase();
    // console.log(computerChoice);

    if (humanChoice === computerChoice) {
        resultMessage = `Tie! ${humanChoice} matches ${computerChoice}.`
    } else {
        if (humanChoice == "rock") {
            if (computerChoice == "paper") {
                resultMessage = `You lose! ${computerChoice} beats ${humanChoice}.`
                computerScore += 7;
            } else if (computerChoice == "scissors") {
                resultMessage = `You win! ${humanChoice} beats ${computerChoice}.`
                humanScore += 7;
            }
        } else if (humanChoice == "paper") {
            if (computerChoice == "scissors") {
                resultMessage = `You lose! ${computerChoice} beats ${humanChoice}.`
                computerScore += 7;
            } else if (computerChoice == "rock") {
                resultMessage = `You win! ${humanChoice} beats ${computerChoice}.`
                humanScore += 7;
            }
        } else if (humanChoice == "scissors") {
            if (computerChoice == "rock") {
                resultMessage = `You lose! ${computerChoice} beats ${humanChoice}.`
                computerScore += 7;
            } else if (computerChoice == "paper") {
                resultMessage = `You win! ${humanChoice} beats ${computerChoice}.`
                humanScore += 7;
            }
        }  
    }
    
    console.log(resultMessage);
    console.log(`The score is now:\n>> You: ${humanScore}\n>> Computer: ${computerScore}`);
}

// ✓ TEST TICKET 4
// console.log(`Human choice was: ${humanChoice}`);
// console.log(`Computer choice was: ${computerChoice}`);
// console.log(`The score is now:\n${humanScore}\n${computerScore}`);

// TICKET 5: Create function that plays 5 rounds
// 1. Get new user and computer choices each time
// 2. Keep track of score.
let roundsPlayed = 0;

function playGame() {
    for (let i = 1; i <= 5; i++) {
    // console.log(i);
    let humanChoice = getHumanChoice();
    let computerChoice = getComputerChoice();
    playRound(humanChoice, computerChoice);
    roundsPlayed++;
    }
}

playGame();

// ✓ TEST TICKET 5
// console.log(`Rounds played: ${roundsPlayed}`);
// console.log(`The final score:\n${humanScore}\n${computerScore}`);