const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

const xScoreEl = document.getElementById("xScore");
const oScoreEl = document.getElementById("oScore");
const drawScoreEl = document.getElementById("drawScore");

const scorePopup = document.getElementById("scorePopup");

let board = ["","","","","","","","",""];
let currentPlayer = "X";
let gameActive = false;
let mode = "";

let xScore = 0;
let oScore = 0;
let drawScore = 0;

const winPatterns = [
[0,1,2],[3,4,5],[6,7,8],
[0,3,6],[1,4,7],[2,5,8],
[0,4,8],[2,4,6]
];

cells.forEach(cell=>{
    cell.addEventListener("click",handleClick);
});

function setMode(m){
    mode = m;
    restartGame();
    statusText.textContent = "Game Started!";
}

function handleClick(){
    const i = this.dataset.index;

    if(board[i] !== "" || !gameActive) return;

    makeMove(i,currentPlayer);

    if(mode === "computer" && currentPlayer === "O"){
        setTimeout(computerMove,500);
    }
}

function makeMove(i,p){
    board[i] = p;
    cells[i].textContent = p;
    cells[i].classList.add(p.toLowerCase());

    if(checkWin()) return;

    currentPlayer = currentPlayer === "X" ? "O" : "X";
}

function computerMove(){
    let empty = [];
    board.forEach((v,i)=>{ if(v==="") empty.push(i); });

    let r = empty[Math.floor(Math.random()*empty.length)];
    makeMove(r,"O");
}

function checkWin(){

    for(let p of winPatterns){
        let [a,b,c] = p;

        if(board[a] && board[a]===board[b] && board[a]===board[c]){

            if(board[a]==="X") xScore++;
            else oScore++;

            xScoreEl.textContent = xScore;
            oScoreEl.textContent = oScore;

            statusText.textContent = board[a]+" Wins 🏆";
            gameActive = false;
            return true;
        }
    }

    if(!board.includes("")){
        drawScore++;
        drawScoreEl.textContent = drawScore;
        statusText.textContent = "Draw 🤝";
        gameActive = false;
        return true;
    }

    return false;
}

function restartGame(){
    board = ["","","","","","","","",""];
    currentPlayer = "X";
    gameActive = true;

    cells.forEach(c=>{
        c.textContent="";
        c.classList.remove("x","o");
    });

    statusText.textContent = "Your Turn";
}

function quitGame(){
    gameActive = false;
    board = ["","","","","","","","",""];
    cells.forEach(c=>{
        c.textContent="";
        c.classList.remove("x","o");
    });
    statusText.textContent = "Game Stopped";
}

/* SCORE POPUP */
function toggleScore(){
    scorePopup.style.display =
    scorePopup.style.display === "flex" ? "none" : "flex";
}
function makeMove(i,p){
    board[i] = p;
    cells[i].textContent = p;
    cells[i].classList.add(p.toLowerCase());

    cells[i].animate(
        [
            {transform:"scale(0.5)",opacity:0},
            {transform:"scale(1)",opacity:1}
        ],
        {
            duration:250
        }
    );

    if(checkWin()) return;

    currentPlayer = currentPlayer === "X" ? "O" : "X";

    statusText.textContent =
    currentPlayer + "'s Turn";
}