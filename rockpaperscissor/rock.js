let userscore = 0;
let systemscore = 0;

const choices =document.querySelectorAll(".images");
const msg = document.querySelector("#msg");
const user = document.querySelector("#user");
const system = document.querySelector("#system");
const systemchoice = () => {
    const opt = ["rock" , "paper" , "scissor"];
   const val= Math.floor(Math.random()*3);
   return opt[val];
}

const drawgame = (sys) => {
 msg.innerText = `DRAW!  Bot chose ${sys}..Play Again.`
  msg.style.backgroundColor = "black";
}

const showWinner = (userWin , sys) => {
  if(userWin){
    msg.innerText = `YOU WIN! Bot chose ${sys}.`;
    msg.style.backgroundColor = "green";
    userscore++;
    user.innerText = userscore;
  }
  else{
    msg.innerText = `YOU LOSE! Bot chose ${sys}.`;
    msg.style.backgroundColor = "red";
    systemscore++;
    system.innerText = systemscore;
  }
}
const playgame = (userchoice) => {
  const sys = systemchoice();

   if(userchoice === sys){
    drawgame(sys);
   }
   else { 
    let userWin = true;
    if(userchoice ==="rock"){
        userWin = sys === "paper" ? false : true;
    }
    else if (userchoice === "paper"){
        userWin = sys === "scissor" ? false : true;
    }
    else{
        userWin = sys === "rock" ? false : true;
    }
    showWinner(userWin , sys);
   }
}
choices.forEach((choice) => {
    
    choice.addEventListener("click", () => {
        const userchoice = choice.getAttribute("id");
    playgame(userchoice);
    })
})