const dice = document.getElementById("d20");
const reset = document.getElementById("reset");
const incStr = document.getElementById("incStr");
const incDex = document.getElementById("incDex");
const incInt = document.getElementById("incInt");
const incVit = document.getElementById("incVit");

var enHp = document.getElementById("enHp");
var diceLog = document.getElementById("diceLog");
var plHp = document.getElementById("plHp");
var plStr = document.getElementById("str");
var plDex = document.getElementById("dex");
var plInt = document.getElementById("int");
var plVit = document.getElementById("vit");

var comEntry;

var enemyAC = 10;
var enemyHP = 15;
var playerHP = 30;
var playerAC = 12;

var playerSTR = 10;
var playerDEX = 10;
var playerINT = 10;
var playerVIT = 10;


plStr.innerText = playerSTR;
plDex.innerText = playerDEX;
plInt.innerText = playerINT;
plVit.innerText = playerVIT;

enHp.innerText = enemyHP;
plHp.innerText = playerHP;

function rollDice(min,max){
    return Math.floor(Math.random()*(max-min + 1) + min);
}

function attackRoll(min, max){
    return Math.floor(Math.random()*(max-min + 1) + min);
}

dice.onclick = function() {
    var hitRoll = rollDice (1,20);

    diceLog.innerText = "You rolled: " + hitRoll;
    
    if (hitRoll >= enemyAC){
        console.log("You hit!");
        playerAttack();
        enemyDead();
        enemyAttack();
        playerDead();

        
    }else{
        comEntry = document.createElement("p");
        comEntry.innerText = "You miss!" ;
        document.getElementById("comLog").prepend(comEntry);
        enemyAttack();
        playerDead();
    }
    
}

function playerAttack(){

    var attackRoll = rollDice(1, 6);
    enemyHP = enemyHP - attackRoll;
    enHp.innerText = enemyHP;

    comEntry = document.createElement("p");
    comEntry.innerText = "You hit the enemy for: " + attackRoll + " damage";
    document.getElementById("comLog").prepend(comEntry);
}

function enemyAttack(){
    hitRoll = rollDice(1,20);
    if(hitRoll >= playerAC){
        attackRoll = rollDice(1,6);
        playerHP = playerHP - attackRoll;

        comEntry= document.createElement("p");
        comEntry.innerText = "The enemy hits you for: " + attackRoll + " damage";
        document.getElementById("comLog").prepend(comEntry);
        
        plHp.innerText = playerHP;
    }else{
        comEntry = document.createElement("p");
        comEntry.innerText = "The enemy rolls: " + hitRoll + " and misses you";
        document.getElementById("comLog").prepend(comEntry);
    }
}

function enemyDead(){
    if (enemyHP <= 0){
        enHp.innerText = "Enemy Defeated"
        dice.disabled = true;
        dice.style.opacity=0;
    }
    
}

function playerDead(){
    if(playerHP <= 0){
        plHp.innerText = "You Died.."
        dice.disabled = true;
        dice.style.opacity = 0;
    }
}

incStr.onclick = function(){
    playerSTR = playerSTR + 1;
    plStr.innerText = playerSTR;        
}

incDex.onclick = function(){
    playerDEX = playerDEX + 1;
    plDex.innerText = playerDEX;        
}

incInt.onclick = function(){
    playerINT = playerINT + 1;
    plInt.innerText = playerINT;        
}

incVit.onclick = function(){
    playerVIT = playerVIT + 1;
    plVit.innerText = playerVIT;        
}

reset.onclick = function(){
    enemyHP = 15;
    playerHP = 30;

    playerSTR = 10;
    playerDEX = 10;
    playerINT = 10;
    playerVIT = 10;

    enHp.innerText = enemyHP;
    plHp.innerText = playerHP;

    plStr.innerText = playerSTR;
    plDex.innerText = playerDEX;
    plInt.innerText = playerINT;
    plVit.innerText = playerVIT;

    dice.disabled = false;
    dice.style.opacity = 1;

    
    
    console.log("You reset the fight");

    
}


