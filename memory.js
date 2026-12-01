//🍕🧇🍜🍧🍥☕🍎🥔🥥🧋🍩🌯
const images = ["images/apple.jpeg", "images/bubbletea.jpeg", "images/burrito.jpeg",
    "images/coconut.jpeg", "images/coffee.jpeg", "images/donut.jpeg", 
    "images/icecream.jpeg", "images/noodles.jpeg", "images/pizza.jpg", "images/potato.jpeg",
    "images/sushi.jpg", "images/waffle.jpeg"
];

const startButton = document.getElementById("start");
const gameBoard = document.getElementById("gameBoard");
const pairSelect = document.getElementById("pairs");
const difficulty = document.getElementById("difficulty");

let firstCard=null;
let secondCard=null;
let closeBoard = false;

let matches = 0;
let score = 0;
const scoreDisp = document.getElementById("score");

let remainTime=0;
let timer;
const timeDisp = document.getElementById("timer");

function resetGame(){
    score=0;
    scoreDisp.textContent =score;
    matches=0;
    firstCard=null;
    secondCard=null;
    closeBoard=false;
}

function timeStart(pairCount){
    if(pairCount==8){
        remainTime=120;
    }
    else if(pairCount==10){
        remainTime=150;
    }
    else{
        remainTime=180;
    }
    timeDisp.textContent = remainTime;
    clearInterval(timer);
    timer = setInterval(function(){
        remainTime--;
        if (remainTime>=0){
            timeDisp.textContent=remainTime;
        }
        if(remainTime<0){
            score--;
            scoreDisp.textContent=score;
            timeDisp.textContent= "Overtime: "+ Math.abs(remainTime);
        }
    }, 1000);
}

function hideCards(memoTime){
    setTimeout(function() {
        const allCards = document.getElementsByClassName("card");
        for (let i=0; i<allCards.length; i++) {
            allCards[i].innerHTML = allCards[i].back;
        }
    }, memoTime*1000);
}

function flipCards(card, pairCount){
    if (closeBoard){return;}
    if (card.innerHTML.includes("img")){return;}
    let img = document.createElement("img");
    img.src= card.value;
    card.innerHTML="";
    card.appendChild(img);
    if (firstCard==null){
        firstCard=card;
    }
    else{
        secondCard=card;
        checkMatch(pairCount);
    }
}

function checkMatch(pairCount){
    if (firstCard.value == secondCard.value){
        matchCards(pairCount);
    }
    else{
        hideWrong();
    }
}

function matchCards(pairCount){
    matches++;
    score+=10;
    scoreDisp.textContent=score;
    firstCard=null ;
    secondCard = null;
    if (matches==pairCount){
        clearInterval(timer);
        updateLeaderboard(score);
        alert("CONGRATULATIONS! YOU MATCHED ALL CARDS!!!");
    }
}

function hideWrong(){
    score-=5;
    scoreDisp.textContent=score;
    closeBoard=true;
    setTimeout(function(){
        firstCard.innerHTML=firstCard.back;
        secondCard.innerHTML=secondCard.back;
        firstCard = null;
        secondCard=null;
        closeBoard=false;
    }, 1000);
}

startButton.onclick = function() {
    const pairCount = Number(pairSelect.value);
    const memoTime = Number(difficulty.value);
    resetGame();
    timeStart(pairCount);
    let cards = images.slice(0, pairCount);
    cards = cards.concat(cards);
    cards.sort(function() {
        return Math.random() - 0.5;
    });
    gameBoard.innerHTML = "";


    for (let i=0; i<cards.length; i++) {
        const card = document.createElement("button");
        card.className = "card";
        card.id = "card" +i;
        card.value = cards[i];
        let img= document.createElement("img");
        img.src = cards[i];
        card.appendChild(img);
        card.back = i+1;
        card.onclick = function(){
            flipCards(card, pairCount);
        }
        gameBoard.appendChild(card);
    }
    hideCards(memoTime);

}

//leaderboard stats
function updateLeaderboard(score){
    let leaderboard = JSON.parse(localStorage.getItem("leaderboard")) || [];
    let player = prompt("Please enter your name: ");
    leaderboard.push({name: player, score:score});
    leaderboard.sort(function(x,y){
        return y.score - x.score;
    });
    leaderboard = leaderboard.slice(0,5);
    localStorage.setItem("leaderboard", JSON.stringify(leaderboard));
    displayLeaderboard();
}
function displayLeaderboard() {
    const board= document.getElementById("leaderboard");
    board.innerHTML = "";
    let leaderboard = JSON.parse(localStorage.getItem("leaderboard")) || [];
    
    for (let i=0; i<leaderboard.length; i++){
        let item=document.createElement("li");
        item.textContent = leaderboard[i].name+ " - "+ leaderboard[i].score;
        board.appendChild(item);
    }
}
displayLeaderboard();