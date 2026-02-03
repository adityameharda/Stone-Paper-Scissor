let userscore = 0;
let compscore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScorePara = document.querySelector("#your-score");
const compScorePara = document.querySelector("#comp-score");

//generate computer choice randomly
const gencompchoice = () => {
    const options = ["rock","paper","scissor"] ;
   const randIdx =  Math.floor(Math.random()*3);
   return options[randIdx];
    //rock,paper,scissor
};

//handle draw case
const drawgame = () => {
    msg.innerText = " Game Was Draw! Play Again";
    msg.style.backgroundColor = "#081b31";
    const clickedImg = document.querySelector(".choice:hover img");
    if(clickedImg){
        clickedImg.classList.add("flash-draw");
        setTimeout(() => clickedImg.classList.remove("flash-draw"), 300);
    }
};

//show result and update scores
const showWinner = (userwin,userchoice,compchoice) => {
    const clickedImg = document.getElementById(userchoice).querySelector("img");
    
    if(userwin){
        userscore++;
        userScorePara.innerText = userscore;
        msg.innerText = `You Win! Your ${userchoice} Beats ${compchoice}`;
        msg.style.backgroundColor = "green";

        // add green flash
        clickedImg.classList.add("flash-win");
        setTimeout(() => clickedImg.classList.remove("flash-win"), 300);
    }else{
        compscore++ ;
        compScorePara.innerText = compscore ;
        msg.innerText = `You Loose! ${compchoice} Beats Your ${userchoice}`;
        msg.style.backgroundColor = "red";

        // add red flash
        clickedImg.classList.add("flash-lose");
        setTimeout(() => clickedImg.classList.remove("flash-lose"), 300);
    }
};
//main game logic

const playgame = (userchoice) => {
console.log("user choice = ",userchoice) ;

//generate computer choice
const compchoice = gencompchoice();
console.log("comp choice = ",compchoice); 

if(userchoice === compchoice){
    drawgame();
}else{
    let userwin = false ;
    if(userchoice === "rock" && compchoice === "scissor"){
        userwin =  true ;
    }else if(userchoice === "paper" && compchoice === "rock"){
        userwin = true ;
    }else if(userchoice === "scissor" && compchoice === "paper"){
       userwin = true ;
    }
    showWinner(userwin,userchoice,compchoice);
}
};

// Event listners for all 3 choices
choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userchoice = choice.getAttribute("id").trim().toLowerCase();
        playgame(userchoice) ;
    });
});