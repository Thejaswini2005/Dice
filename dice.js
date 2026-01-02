document.querySelector(".p1").addEventListener("click",rollDice);

document.querySelector(".p2").addEventListener("click",rollDice);


function rollDice(){
    var ranNum1=Math.floor(Math.random()*6)+1;
var diceimg1=ranNum1;

document.querySelector(".p1").src="images/dice"+diceimg1+".png";


var ranNum2=Math.floor(Math.random()*6)+1;
var diceimg2=ranNum2;

document.querySelector(".p2").src="images/dice"+diceimg2+".png";

if(diceimg1>diceimg2){
    document.querySelector(".heading").textContent="🏆Player 1 Wins!";
}else if(diceimg1<diceimg2){
    document.querySelector(".heading").textContent="Player 2 Wins!🏆";
}else{
    document.querySelector(".heading").textContent=" 🤝Draw!";
}

}

