const score=JSON.parse(localStorage.getItem('score')) || { wins: 0, losses: 0, ties: 0 };


       let isAutoPlaying=false;
       let intervalId;
       function autoPlay(){
        if(!isAutoPlaying){
          intervalId=setInterval(function(){
          const computerMove=pickComputerMove();
          compareMoveWithComputer(computerMove);
        },1000);
        isAutoPlaying=true;
        }
        else{
          clearInterval(intervalId);
          isAutoPlaying=false;
        }
        
      }

      function pickComputerMove() {
        let computerResult = "";
        const randomNumber = Math.random();
        if (randomNumber >= 0 && randomNumber < 1 / 3) {
          computerResult = "rock";
        } else if (randomNumber >= 1 / 3 && randomNumber < 2 / 3) {
          computerResult = "paper";
        } else {
          computerResult = "scissors";
        }
        return computerResult;
      }


      //adding eventListeners
      document.querySelector('.js-rock-button')
       .addEventListener('click',()=>{
        compareMoveWithComputer('rock');
       })

      document.querySelector('.js-paper-button')
       .addEventListener('click',()=>{
          compareMoveWithComputer('paper');
        })

      document.querySelector('.js-scissors-button')
       .addEventListener('click',()=>{
        compareMoveWithComputer('scissors');
       })   

       document.body.addEventListener('keydown',(event)=>{
        if(event.key==='r'){
          compareMoveWithComputer('rock');
        }
        else if(event.key==='p'){
          compareMoveWithComputer('paper');
        }
        else if(event.key==='s'){
          compareMoveWithComputer('scissors');
        }
       })


     

      function compareMoveWithComputer(OurMove) {
        
        let computerResult = pickComputerMove();
        let result = '';


        if (OurMove === "rock") {
          if (computerResult === "rock") {
            result = "Tie.";
          } else if (computerResult === "paper") {
            result = "You Loss.";
          } else {
            result = "You Win.";
          }
        }


       else if (OurMove === "paper") {
          if (computerResult === "rock") {
            result = "You Win.";
          } else if (computerResult === "paper") {
            result = "Tie.";
          } else {
            result = "You Loss.";
          }
        }


        else {
          if (computerResult === "rock") {
            result = "You Loss.";
          } else if (computerResult === "paper") {
            result = "You Win.";
          } else {
            result = "Tie.";
          }
        }
          if(result==='You Win.'){
            score.wins +=1;
          }
          else if(result==='You Loss.'){
            score.losses +=1;
          }
          else{
            score.ties +=1;
          }

          localStorage.setItem('score',JSON.stringify(score));
           document.querySelector('.js-result')
            .innerHTML=` ${result}`;
           document.querySelector('.js-moves')
            .innerHTML=`You <img src="./rock-paper-scissor-images/${OurMove}-emoji.png" alt="">
       <img src="./rock-paper-scissor-images/${computerResult}-emoji.png" alt=""> Computer`;
           
          document.querySelector('.js-score')
            .innerHTML= `Wins: ${score.wins}, Losses: ${score.losses}, Ties: ${score.ties}.`;
    
          
      }
      