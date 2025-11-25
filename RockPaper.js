const choices = document.querySelectorAll(".choice")
let userScore = 0;
let compScore = 0;
const msg = document.querySelector("#msg");
const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

const gencompchoice = () => {
    const options = ["rock" , "paper" , "scissors"];
    const ranIdx = Math.floor(Math.random()*3 );
    return options[ranIdx];
}; 

const drawGame = () => {
    console.log("game is draw");
    msg.innerText = "Game is Draw";
    msg.style.backgroundColor = "blue";
}; 
 
  const showWinner = (userWin , userchoice , compchoice) => {
      if(userWin) {
        userScore++;
        userScorePara.innerText = userScore;
        console.log("you Win!");
        msg.innerText = "you Win";
        msg.style.backgroundColor = "green";
      }
      else {
        compScore++;
        compScorePara.innerText = compScore;
        console.log("you lose!");
        msg.innerText = "you lose.";
        msg.style.backgroundColor = "red";
      }
  };

const playGame = (userchoice)=> {
  
  const compchoice = gencompchoice();


  if(userchoice == compchoice) {
     drawGame();
  }
  else {
   let userWin = true;
    if(userchoice === "rock") {
        userWin = compchoice === "paper"?false:true;
    }
    else if(userchoice === "paper") {
        userWin = compchoice === "scissors"?false:true;
    }
    else {
        userWin = compchoice === "rock"?false:true;
    }
    showWinner(userWin);
  }
};

choices.forEach((choice)=> {
    choice.addEventListener("click",()=>{
        const userchoice = choice.getAttribute("id");
      console.log("choice is clicked" , userchoice);
      playGame(userchoice);
    });
});