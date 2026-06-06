const cells = document.querySelectorAll(".cell");

const statusText = document.getElementById("status");

let currentPlayer = "X";

let board = ["","","","","","","","",""];

let gameActive = true;

let aiMode = false;

let xScore = 0;
let oScore = 0;

const winPatterns = [

[0,1,2],
[3,4,5],
[6,7,8],

[0,3,6],
[1,4,7],
[2,5,8],

[0,4,8],
[2,4,6]

];

document.getElementById("pvp")
.addEventListener("click",()=>{

aiMode=false;

resetBoard();

});

document.getElementById("ai")
.addEventListener("click",()=>{

aiMode=true;

resetBoard();

});

cells.forEach(cell=>{

cell.addEventListener("click",handleClick);

});

function handleClick(){

const index = this.dataset.index;

if(board[index]!=="" || !gameActive)
return;

makeMove(index,currentPlayer);

if(aiMode && currentPlayer==="O" && gameActive){

setTimeout(aiMove,500);

}
}

function makeMove(index,player){

board[index]=player;

cells[index].textContent=player;

checkWinner();

if(gameActive){

currentPlayer=
player==="X" ? "O" : "X";

statusText.textContent=
`Player ${currentPlayer} Turn`;
}
}

function aiMove(){

let empty=
board
.map((v,i)=>v===""?i:null)
.filter(v=>v!==null);

if(empty.length===0) return;

let random=
empty[Math.floor(Math.random()*empty.length)];

makeMove(random,"O");
}

function checkWinner(){

for(let pattern of winPatterns){

const[a,b,c]=pattern;

if(
board[a] &&
board[a]===board[b] &&
board[b]===board[c]
){

gameActive=false;

statusText.textContent=
`${board[a]} Wins!`;

if(board[a]==="X"){
xScore++;
document.getElementById("xScore").textContent=xScore;
}else{
oScore++;
document.getElementById("oScore").textContent=oScore;
}

return;
}
}

if(!board.includes("")){

gameActive=false;

statusText.textContent="Draw!";
}
}

function resetBoard(){

board=["","","","","","","","",""];

currentPlayer="X";

gameActive=true;

cells.forEach(cell=>cell.textContent="");

statusText.textContent="Player X Turn";
}

document
.getElementById("restartBtn")
.addEventListener("click",resetBoard);

document
.getElementById("themeBtn")
.addEventListener("click",()=>{

document.body.classList.toggle("dark");

});