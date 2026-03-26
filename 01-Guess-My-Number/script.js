'use strict';
let again = document.querySelector(".again");
let guess = document.querySelector(".guess");
let message = document.querySelector(".message");
let score = document.querySelector(".score");
let checkNum = document.querySelector(".check");
let highscore = document.querySelector(".highscore");
let scores = 20;
let hightScore = 0;

// sing highscore
highscore.textContent = hightScore;
// console.log( Math.ceil(Math.random()*20));
score.innerHTML = scores;
// console.log(numberGess);
let newGame = () => {
    scores = 20;
    score.textContent = scores;
    numberGess = Math.ceil(Math.random() * 20);
    document.querySelector("body").style.backgroundColor = "#222";
    guess.value = "";
    message.textContent = "Start guessing...";
}

again.addEventListener("click", newGame);

let numberGess = Math.ceil(Math.random() * 20);
console.log(numberGess);

document.querySelector(".number").innerHTML = "?";

const check = () => {
    let userGuess = Number(guess.value);
    if (userGuess !== "" || userGuess !== 0) {
        if (scores > 0) {
            if (userGuess === numberGess) {
                document.querySelector("body").style.backgroundColor = "green";
                message.innerHTML = '🎉 Correct number ';
                if (scores > hightScore) {
                    highscore.textContent = scores;
                }
            } else if (userGuess > numberGess) {
                scores--;
                message.textContent = "📈 hight guess";
                // guess.value = "";
            } else if (userGuess < numberGess) {
                scores--;
                // guess.value = "";
                message.textContent = "📉 low guess";
            }
            score.innerHTML = scores;

        } else {
            message.innerHTML = '🚫 you lost';
        }
    } else {
        message.innerHTML = '⛔ no number';
    }
}

checkNum.addEventListener("click", check);
