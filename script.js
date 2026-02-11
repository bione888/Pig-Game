"use strict";

const fullScore = document.querySelector(".fullScore");
const currentScores = document.querySelector(".currentScore");
const currentScoreText1 = document.querySelector("#currentScore1");
const currentScoreText2 = document.querySelector("#currentScore2");
const rollDice = document.querySelector("#dice");
const hold = document.querySelector("#hold");
const player1 = document.querySelector(".left");
const player2 = document.querySelector(".right");
const fixedScoreText1 = document.querySelector("#fixedScoreText1");
const fixedScoreText2 = document.querySelector("#fixedScoreText2");
const newGame = document.querySelector("#newGame");
const dices = document.querySelectorAll(".dices");
console.log(dices);

let currentScore1 = 0;
let fixedScore1 = 0;
let currentScore2 = 0;
let fixedScore2 = 0;

function restart() {
  // restarting the game
  currentScore1 = 0;
  fixedScore1 = 0;
  currentScoreText1.innerHTML = 0;
  fixedScoreText1.innerHTML = 0;

  currentScore2 = 0;
  fixedScore2 = 0;
  currentScoreText2.innerHTML = 0;
  fixedScoreText2.innerHTML = 0;
}

function checkWin() {
  //checking if someone already won
  if (fixedScore1 >= 100) {
    fixedScoreText1.innerHTML = 100;
    setTimeout(() => {
      alert("Player 1 WON!!!");
      restart();
    }, 500);
  } else if (fixedScore2 >= 100) {
    fixedScoreText2.innerHTML = 100;
    setTimeout(() => {
      alert("Player 2 WON!!!");
      restart();
    }, 500);
  }
}

function holder() {
  //when the player holds the current value
  if (player1.classList.contains("current")) {
    fixedScore1 += currentScore1;
    currentScore1 = 0;
    currentScoreText1.innerHTML = 0;
    fixedScoreText1.innerHTML = fixedScore1;
    changePlayer();
    checkWin();
  } else if (player2.classList.contains("current")) {
    fixedScore2 += currentScore2;
    currentScore2 = 0;
    currentScoreText2.innerHTML = 0;
    fixedScoreText2.innerHTML = fixedScore2;
    changePlayer();
    checkWin();
  }
}

function changePlayer() {
  // when the player has to change
  setTimeout(() => {
    dices.forEach((dice) => {
      if (!dice.classList.contains("hidden")) {
        dice.classList.add("hidden");
      }
    });
  }, 200);
  if (player1.classList.contains("current")) {
    player1.classList.remove("current");
    player2.classList.add("current");
  } else {
    player1.classList.add("current");
    player2.classList.remove("current");
  }
}

function roller() {
  // when tge player rolls the dice
  dices.forEach((dice) => {
    if (!dice.classList.contains("hidden")) {
      dice.classList.add("hidden");
    }
  });
  const diceNumber = Math.trunc(Math.random() * 6) + 1;
  if (player1.classList.contains("current")) {
    if (diceNumber === 1) {
      dices[0].classList.remove("hidden");
      currentScore1 = 0;
      currentScoreText1.innerHTML = 0;
      changePlayer();
    } else if (diceNumber !== 1) {
      dices[diceNumber - 1].classList.remove("hidden");
      currentScore1 += diceNumber;
      currentScoreText1.innerHTML = currentScore1;
    }
  } else if (player2.classList.contains("current")) {
    if (diceNumber === 1) {
      dices[0].classList.remove("hidden");
      currentScore2 = 0;
      currentScoreText2.innerHTML = 0;
      changePlayer();
    } else if (diceNumber !== 1) {
      dices[diceNumber - 1].classList.remove("hidden");
      currentScore2 += diceNumber;
      currentScoreText2.innerHTML = currentScore2;
    }
  }
}

rollDice.addEventListener("click", roller);
hold.addEventListener("click", holder);
newGame.addEventListener("click", restart);
