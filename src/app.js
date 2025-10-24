import "bootstrap";
import "./style.css";

//import "./assets/img/rigo-baby.jpg";
//import "./assets/img/4geeks.ico";

window.onload = function() {
  let suits = ["♠", "♥", "♦", "♣"];
  let numberCards = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];

  function generateRandom(array) {
    return Math.floor(Math.random() * array.length)
  }

  function newCard() {
    let suit= generateRandom(suits);
    let numberCard = generateRandom(numberCards);

    suit = suits[suit];
    numberCard = numberCards[numberCard];

    let colorSuit = (suit === "♥" || suit === "♦") ? "text-danger" : "text-dark";

    document.getElementById("head").className = `display-4 ${colorSuit}`;
    document.getElementById("footer").className = `display-4 ${colorSuit}`;

    document.getElementById("head","footer").innerHTML = suit;
    document.getElementById("footer").innerHTML = suit;

    document.getElementById("container").innerHTML = numberCard;

    //return console.log(suit, numberCard);
    
  }

newCard();
  console.log("Hello Rigo from the console!");
};
