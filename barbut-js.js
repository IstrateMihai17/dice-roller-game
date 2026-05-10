let html=`` ;
let codAcumulat=`` ;
let player ;
let computer; 
const result=document.querySelector('.pictures') ; 
function compDice(){
    const compNumber=Math.floor(Math.random()*6+1) ;
    if(compNumber===1){
        html=`<img class="dice-image" src="dice-one.png">`; 
        computer=1 ;
    }else if(compNumber===2){
        html=`<img class="dice-image" src="dice-two.png">`;
        computer=2 ; 
    }else if(compNumber===3){
        html=`<img class="dice-image" src="dice-three.png">`;
        computer=3 ; 
    }else if(compNumber===4){
        html=`<img class="dice-image" src="dice-four.png">`;
        computer=4 ; 
    }else if(compNumber===5){
        html=`<img class="dice-image" src="dice-five.png">`;
        computer=5 ; 
    }else if(compNumber===6){
        html=`<img class="dice-image" src="dice-six.png">`;
        computer=6 ; 
    }
    codAcumulat+=html ; 
    html=`` ;
}
function playerDice(){
    const playerNumber=Math.floor(Math.random()*6+1) ;  
    if(playerNumber===1){
        html=`<img class="dice-image" src="dice-one.png">`;
        player=1; 
    }else if(playerNumber===2){
        html=`<img class="dice-image" src="dice-two.png">`;
        player=2; 
    }else if(playerNumber===3){
        html=`<img class="dice-image" src="dice-three.png">`;
        player=3; 
    }else if(playerNumber===4){
        html=`<img class="dice-image" src="dice-four.png">`;
        player=4; 
    }else if(playerNumber===5){
        html=`<img class="dice-image" src="dice-five.png">`;
        player=5; 
    }else if(playerNumber===6){
        html=`<img class="dice-image" src="dice-six.png">`; 
        player=6;
    }
    codAcumulat+=html ;
    html=`` ;
    console.log(codAcumulat);
    result.innerHTML=codAcumulat;
    codAcumulat=``;
}
const rollTheDice=document.getElementById("roll-js") ;
rollTheDice.addEventListener('click' , ()=>{
    compDice() ;
    playerDice();
    const resultDisplay=document.getElementById("display-js") ; 
    if(computer===player){
        resultDisplay.innerText='Tie' ; 
    }else if(computer>player){
        resultDisplay.innerText='Computer wins' ;
    }else {
        resultDisplay.innerText='Player wins';
    }
}); 