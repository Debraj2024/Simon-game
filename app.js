let gameSeq=[];
let userSeq=[];
let levelNo = document.querySelector("h3");
let h4 = document.querySelector("h4");
let gameStart = false;
let level=0;
let HighScore = 0;
let boxes = ["red","yellow","green","blue"];

document.addEventListener("keypress",function(){
    if(gameStart==false){
        console.log("game started");
        gameStart=true;
        levelup();
    }
});

function GameFlash(randBox){
    randBox.classList.add("Gflash");
    setTimeout(function(){
        randBox.classList.remove("Gflash");
    },250);
};

function UserFlash(box){
    box.classList.add("Uflash");
    setTimeout(function(){
        box.classList.remove("Uflash");
    },250);
};


function levelup(){
    userSeq = [];
    level++;
    if(level>HighScore){
        HighScore=level;
        h4.innerHTML = `Highest score: <b>${HighScore}</b>`;
    };
    levelNo.innerText = `Level ${level}`;

    let randIdx = Math.floor(Math.random()*4);
    let randColor = boxes[randIdx];
    let randBox = document.querySelector(`.${randColor}`);
    gameSeq.push(randColor);
    console.log(gameSeq);
    GameFlash(randBox);
}

function checkAns(idx){
    if(gameSeq[idx]===userSeq[idx]){
        if(gameSeq.length==userSeq.length){
            setTimeout(levelup,1000);
        }
    }else{
        levelNo.innerHTML = `Game Over! Your score is <b>${level}</b> <br> please press any key to start again`;
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor = "white";
        },100);
        restart();
    }
}

function boxPress(){
    let box = this;
    UserFlash(box);
    let userColor = box.getAttribute("id");
    userSeq.push(userColor);
    checkAns(userSeq.length-1);
}
let allboxes = document.querySelectorAll(".box");
for(let box of allboxes){
    box.addEventListener("click",boxPress);
}
function restart(){
    gameStart = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}