"use strict";
let score0El =document.querySelector("#score--0");
let score1El =document.getElementById("score--1");
let current0El=document.getElementById("current--0");
let current1El =document.getElementById("current--1");
// both are same but for id neeche wala fast hai aur use # ki jarurat nahi hai
const diceEl=document.querySelector(".dice");
const btnNew =document.querySelector(".btn--new");
const btnRoll =document.querySelector(".btn--roll");
const btnHold =document.querySelector(".btn--hold");
const player0El=document.querySelector(".player--0");
const player1El =document.querySelector(".player--1");
// start conditions
score0El.textContent=0;
score1El.textContent=0;
let scorePlayer0=0;   //main score of player 1
let scorePlayer1=0;   //main score of player 2
let playing=true;
diceEl.classList.add("hidden");

                  //secodn player score will be added in 1 index
let currentScore=0;
let activePlayer=0; //for first player
// rolloing dice functionality
btnRoll.addEventListener("click",function(){

//we are creating playing variable because if someonewin than hold and roll button will not work and we have to start new game

if(playing===true){


// 1. generate a random dice roll
  const dice=Math.floor(Math.random()*6)+1;
  console.log(dice);
// 2. Display dice
  diceEl.classList.remove("hidden");
  diceEl.src="images/dice-"+dice+".png";
// 3. check for rolled 1: if true, switch to next player
if(dice!==1){
// add dice to current score
currentScore+=dice;
document.getElementById(`current--${activePlayer}`).textContent=currentScore;
}else{
// switch to next player
currentScore=0;
document.getElementById(`current--${activePlayer}`).textContent=currentScore;
activePlayer = activePlayer === 0 ? 1 : 0 ;
// isgame me kya hota hai ki jo player active hai matlab jiski bari hai uspe dark background hoga go apan ne  kya kiya ek player-active class bnadi usme dark background wali propery dal di aur jisplayer ki bari haiuske vo class laga di aur dusre se hata di
player0El.classList.toggle("player--active"); //toggle will remove the class if it was there or add if it wasnt there
player1El.classList.toggle("player--active"); //toggle will remove the class if it was there or add if it wasnt there

}

}
});


// implementing hold button
btnHold.addEventListener("click",function(){


  if(playing===true){


if(player0El.classList.contains("player--active")){
  scorePlayer0+=currentScore;
  currentScore=0;
  current0El.textContent=currentScore;
score0El.textContent=scorePlayer0;
 player1El.classList.add("player--active");
  player0El.classList.remove("player--active");
  activePlayer=1;
  //checking if player `1 wins
  if(scorePlayer0>=20){
player0El.classList.add("player--winner");
  diceEl.classList.add("hidden");

  playing=false;

  }
}else if(player1El.classList.contains("player--active")){
scorePlayer1+=currentScore;
  currentScore=0;
  current1El.textContent=currentScore;
score1El.textContent=scorePlayer1;
activePlayer=0;
 player0El.classList.add("player--active");
  player1El.classList.remove("player--active");
}
// checking if player 2 wins
 if(scorePlayer1>=20){
player1El.classList.add("player--winner");
  diceEl.classList.add("hidden");
  
  playing=false;

  }


}


});
// implementing new button

btnNew.addEventListener("click",function(){
  scorePlayer0=0;
  scorePlayer1=0;
  currentScore=0;
  activePlayer=0;
  playing =true;
  if(!player0El.classList.contains("player--active")){
     player0El.classList.add("player--active");
     player1El.classList.remove("player--active");
  }
  score0El.textContent=0;
  score1El.textContent=0;
  current0El.textContent=0;
  current1El.textContent=0;
  if(player0El.classList.contains("player--winner")){
      player0El.classList.remove("player--winner");
  }
   if(player1El.classList.contains("player--winner")){
      player1El.classList.remove("player--winner");
  }
  if(diceEl.classList.contains("hidden")){
  diceEl.classList.remove("hidden");

  }
});



