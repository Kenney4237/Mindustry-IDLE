var gameState = null;
var code = null;
const title = document.querySelector(".menu");
const game = document.querySelector(".game");
ores = {
    copper: 0,
    lead: 0,};

ownedDrills = {
    Mech: 0,
    Pneumatic: 0,
    Laser: 0,
    AirBlast: 0,
};


unlockedState={
    copper: true,
    lead: false,
    drillBuyables: false,
};

function Start(options){
    if(options === 'new'){
        gameState = true;
    }
    if(options === 'load'){
        gameState = false;
        code = window.prompt("Enter Save Code:")
    }
    title.classList.add("hidden");
    game.classList.remove("hidden");
    document.body.classList.remove("load");
    document.body.classList.add("start");
}

// Options: Export, Import

function Save(option, code){

}

function unlock(){
    if (ores.copper >= 100){
        unlockedState.lead = true;
    }
    if (ores.copper >=12){
        unlockedState.drillBuyables = true;
    }
}

function unlockUI(){
    if (unlockedState.drillBuyables == true){
        document.querySelector(".Drills").classList.remove("hidden");
    }
    if (unlockedState.lead == true){
        document.querySelector(".leadMine").classList.remove("hidden");
        document.getElementById("lead").classList.remove("hidden");
    }
}

function buyDrill(drill){
    if (drill == 'Mech' && ores.copper >= 12){
        ores.copper -= 12;
        ownedDrills.Mech += 1;
    }    
}

function switchTab(tab){
    if (tab == 'Core'){
        document.querySelector(".Core").classList.remove("hidden");
        document.querySelector(".resources").classList.add("hidden");
        document.querySelector(".mining").classList.add("hidden");
    }
    if (tab == 'Mining'){
        document.querySelector(".mining").classList.remove("hidden");
        document.querySelector(".resources").classList.remove("hidden");
        document.querySelector(".Core").classList.add("hidden");
    }
}

function UserMine(ore){
    if(ore == 'copper'){
        ores.copper += 1;
    }
    if(ore == 'lead'){
        ores.lead += 1;
    }

}

function DrillMine(){
    ores.copper += ownedDrills.Mech * 0.48;
}

setInterval(function() {
    document.getElementById("copper").textContent = "Copper: " + Math.floor(ores.copper);
    document.getElementById("lead").textContent = "Lead: " + Math.floor(ores.lead);
    unlock();
    unlockUI();
    console.log(ores.copper);
    }, 100);

setInterval(function() {
    DrillMine();
}, 1000);