"use strict";
let secretNum = Math.trunc(Math.random() * 20) + 1;
let score = 20;
let highscore = 0;
const displayMessage = function (message) {
  document.querySelector(".message").textContent = message;
};
document.querySelector(".score").textContent = score;
document.querySelector(".check").addEventListener("click", function () {
  const num = Number(document.querySelector(".guess").value);
  console.log(num);
  //when there is no input
  if (!num) {
    displayMessage("no number !!");
    // document.querySelector('.message').textContent = 'no number !!';
  } else if (num !== secretNum) {
    if (score > 1) {
      displayMessage(num > secretNum ? "too high !" : "too low !");
      // document.querySelector('.message').textContent =
      //   num > secretNum ? 'too high !' : 'too low !';
      score--;
      document.querySelector(".score").textContent = score;
    } else {
      displayMessage("You lost the game !");
      // document.querySelector('.message').textContent = 'You lost the game !';
      document.querySelector(".score").textContent = 0;
    }
  } else if (num === secretNum) {
    displayMessage("Corrrect Number !");
    // document.querySelector('.message').textContent = 'Corrrect Number !';
    document.querySelector(".number").textContent = secretNum;

    document.querySelector("body").style.backgroundColor = "#60b347";
    document.querySelector(".number").style.width = "30rem";
    if (score > highscore) {
      highscore = score;
      document.querySelector(".highscore").textContent = highscore;
    }
  }
  //  else if (num > secretNum) {
  //   // when num is too high
  //   if (score > 1) {
  //     document.querySelector('.message').textContent = 'Too high !';
  //     score--;
  //     document.querySelector('.score').textContent = score;
  //   } else {
  //     document.querySelector('.message').textContent = 'You lost the game !';
  //     document.querySelector('.score').textContent = 0;
  //   }
  // } //when player wins
  //when num is too low
  // else {
  //   if (score > 1) {
  //     document.querySelector('.message').textContent = 'Too low !';
  //     score--;
  //     document.querySelector('.score').textContent = score;
  //   } else {
  //     document.querySelector('.message').textContent = 'You lost the game !';
  //     document.querySelector('.score').textContent = 0;
  //   }
  // }
});
document.querySelector(".again").addEventListener("click", function () {
  score = 20;
  secretNum = Math.trunc(Math.random() * 20) + 1;
  displayMessage("Start guessing...");
  // document.querySelector('.message').textContent = 'Start guessing...';

  document.querySelector(".score").textContent = score;
  document.querySelector(".number").textContent = "?";
  document.querySelector(".guess").value = "";

  document.querySelector("body").style.backgroundColor = "#222";
  document.querySelector(".number").style.width = "15rem";
});
