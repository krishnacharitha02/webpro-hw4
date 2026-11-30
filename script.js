let num = Math.floor(Math.random() * 100) + 1;
let guessesLeft = 10;
const guessInput = document.getElementById('guess');
const submitButton = document.getElementById('submitGuess');
const resultDisplay = document.getElementById('message');
const guessesLeftDisplay = document.getElementById('guessesLeft');
const clock = document.getElementById("clock");
const time = document.getElementById("time");
const correct = document.getElementById("correct");
const wrong = document.getElementById("wrong");

function newTurn(){ //reseting and starting new game
    num = Math.floor(Math.random()*100)+1;
    guessesLeft=10;
    guessesLeftDisplay.textContent = guessesLeft;
    guessInput.value="";
}

function updateTime() {
    const now = new Date();
    clock.textContent = now.toLocaleTimeString();
    time.textContent = now.toLocaleDateString()
}

submitButton.onclick = function() {
    const userGuess = Number(guessInput.value);
    if (userGuess <1 || userGuess >100){
        resultDisplay.textContent = "Plase choose a number between 1 and 100.";
        return;
    }
    guessesLeft--;
    guessesLeftDisplay.textContent = guessesLeft;

    if (userGuess == num) {
        correct.play();
        resultDisplay.textContent = "Correct! You guessed the right number!!! Starting new game...";
        setTimeout(newTurn, 2000);
    }
    else if (userGuess<num){
        wrong.play();
        resultDisplay.textContent = "LOW! Try a higher number";
    }
    else {
        wrong.play();
        resultDisplay.textContent = "HIGH! Try a smaller number";
    }
    
    if (guessesLeft==0 && userGuess !=num){
        wrong.play();
        resultDisplay.textContent = "GAME OVER! The number was: " + num + ". Starting new game...";
        setTimeout(newTurn, 2000);
    }
    guessInput.value="";
}

updateTime();
setInterval(updateTime, 1000);