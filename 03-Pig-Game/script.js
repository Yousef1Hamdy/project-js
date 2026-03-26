'use strict';
// buttons
const btn_roll = document.querySelector(".btn--roll");
const btn_hold = document.querySelector(".btn--hold");
const btn_new = document.querySelector(".btn--new");

// image roll
const img_roll = document.querySelector(".dice");
// play 1
const player_0 = document.querySelector("#name--0");
let score_0 = document.querySelector("#score--0");
let current_0 = document.querySelector("#current--0");
// play2
const player_1 = document.querySelector("#name--1");
let score_1 = document.querySelector("#score--1");
let current_1 = document.querySelector("#current--1");

// active player
let activePlayer = 0;

let current_score = 0;
// sing element
score_0.textContent = 0;
score_1.textContent = 0;

let Scores = [0 , 0] ;



// dice roll
img_roll.classList.add("hidden");
const dice_roll = () => {
    // get the random dice
    let random_num = Math.trunc(Math.random()* 6) + 1;

    // display img
    img_roll.classList.remove("hidden");
    img_roll.src = `dice-${random_num}.png`;

    //  check the random number
    if (random_num !== 1){
        current_score += random_num;
        document.querySelector(`#current--${activePlayer}`).textContent = current_score;
    }else{
        // switch to next player
        current_score = 0;
        document.querySelector(`#current--${activePlayer}`).textContent = current_score;
        document.querySelector(`.player--${activePlayer}`).classList.remove('player--active');
        activePlayer === 0 ? activePlayer = 1 : activePlayer = 0;
        document.querySelector(`.player--${activePlayer}`).classList.add('player--active');
    }
    
}
// Hold
const hold = () => {
    // switch to next player
    Scores[activePlayer] += current_score ;
    document.querySelector(`#score--${activePlayer}`).textContent =Scores[activePlayer] ;
    if (Scores[activePlayer] < 100 ){
        current_score = 0;
        document.querySelector(`.player--${activePlayer}`).classList.remove('player--active');
        document.querySelector(`#current--${activePlayer}`).textContent = current_score;
        activePlayer === 0 ? activePlayer = 1 : activePlayer = 0;
        document.querySelector(`.player--${activePlayer}`).classList.add('player--active');

    }else{
        win();
    }
}
// win
const win = () => {
    let maxScore = Math.max(Scores[0] , Scores[1]);
    if ( maxScore >= 100 ){
        document.querySelector(`.player--${activePlayer}`).classList.add('player--winner');
    }
}
// new game
const newGame = () => {
    Scores = [0 , 0];
    document.querySelector(`.player--${activePlayer}`).classList.remove('player--winner');
    activePlayer = 0;
    document.querySelector(`#score--0`).textContent = Scores[0];
    document.querySelector(`#score--1`).textContent = Scores[1];
    document.querySelector(`.player--1`).classList.remove('player--active');
    document.querySelector(`.player--0`).classList.add('player--active');
    document.querySelector(`#current--0`).textContent = 0;
    document.querySelector(`#current--1`).textContent = 0;
    document.querySelector(`.dice`).classList.add('hidden');
}

// dice
btn_roll.addEventListener('click' , dice_roll);
// Hold
btn_hold.addEventListener('click' , hold);
// new game
btn_new.addEventListener('click' , newGame);