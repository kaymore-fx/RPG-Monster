/** 
*RPD  ENGINE - HIGH ORDER FUNCTIONS MINI GAME
*/
//----1. THE FORGE (HOF:RETURNS A FUNCTION)
const createStance=(multiplier)=> {
    return (basepower)=> basepower*multiplier;
}

const berserkerStance = createStance(3); //Deals 30 damage points
const holyStance = createStance(-2) // Deals -20 Damage
const stealthStance = createStance(0.5) // Deals 5 damage

//----2 HERO STATE (HOF:CLOSURE / STATEMANAGEMENT)---
//THIS "REMEMBERS" the levels varaiable points inside its own private scope
const createHero = (name)=>{
     let level =1;
     return()=>{
        level++;
        return level
     }
}
const levelUp = createHero("Knignt");

//---3 THE DATA ----
let monsters = [
    {name: "Slime", hp:20},
    {name: "Goblin", hp:50},
    {name: "Thembisa Mermaid", hp:150}
]

//--4. THE UI UPDATER ----
//SIMPLE FUNCTION TO SYNC OUR JS DATA WITH THE HTML TAGES
const updateUI =(totalHP,message)=>{
    document.getElementById("monster-hp").innerText =`Total Enemy HP: ${totalHP}`;
    document.getElementById('game-message').innerText =message;
}

//Modify UI to perform turn to use our UI Update
const performTurn =(stanceCallback,messageText)=>{
    const basePower = 10;
    //. MAP: Transform the data
    monsters= monsters.map(m=>{
        const change =stanceCallback(basePower);
        return {...m, hp:Math.max(0, m.hp - change)}
    })
//2nd HOF REDUCE: CALCULATE THE STATE
const currentTOtalHP = monsters.reduce((sum, m)=> sum + m.hp,0);

//3. UI CALLBACK:Update the screen
if(currentTOtalHP<=0){
    updateUI(0, "🏆Victory! You sent the mermaid back to limpopo")
}
console.table(monsters)
}
//Finally lets wire the keyboard
window.addEventListener('keydown', (event)=>{
    const key =event.key.toLowerCase();
    console.log('key pressed:', key)
    if (key==='a'){
        performTurn(berserkerStance, "⚔️ You swung your blade");
    }
    else if(key=== 'h'){
        performTurn(holyStance,"✨ Healing powers of Gogo maweni taking effects")
    }
    else if(key=== 'l'){
        const newLevel = levelUp();
        updateUI(monsters.reduce((s,m)=> s+ m.hp, 0), `⭐️ Level Up! You are now Level ${newLevel}`);
    }
})

