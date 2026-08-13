const state = {
  gold: 500, food: 300, population: 1000, army: 50,
  owned: null, selected: null, researched: {}
};

const territories = [...document.querySelectorAll(".territory")];
const $ = id => document.getElementById(id);

function log(message){
  const div=document.createElement("div");
  div.className="log-entry";
  div.textContent=message;
  $("log").prepend(div);
}

function render(){
  $("gold").textContent=state.gold;
  $("food").textContent=state.food;
  $("population").textContent=state.population;
  $("army").textContent=state.army;
  $("armyPanel").textContent=state.army;

  territories.forEach(t=>{
    t.classList.toggle("owned", t.dataset.name===state.owned);
    t.classList.toggle("selected-territory", t.dataset.name===state.selected);
    t.classList.toggle("enemy", t.dataset.name!==state.owned && state.owned && t.dataset.name===state.selected);
  });

  $("selected").textContent=state.selected ? state.selected : "No territory selected";
  $("status").textContent=state.owned ? `Your nation controls ${state.owned}` : "Choose a territory to begin";
  $("claimBtn").disabled=!!state.owned || !state.selected;
}

territories.forEach(t=>{
  t.addEventListener("click", ()=>{
    state.selected=t.dataset.name;
    render();
  });
});

$("claimBtn").onclick=()=>{
  if(!state.selected || state.owned || state.gold<100) return;
  state.gold-=100;
  state.owned=state.selected;
  log(`You founded your nation in ${state.owned}.`);
  render();
};

$("recruitBtn").onclick=()=>{
  if(!state.owned) return log("Claim a territory first.");
  if(state.gold<50) return log("Not enough gold.");
  state.gold-=50; state.army+=10;
  log("10 soldiers recruited.");
  render();
};

$("attackBtn").onclick=()=>{
  if(!state.owned) return log("Claim a territory first.");
  if(!state.selected || state.selected===state.owned) return log("Select an enemy territory.");
  if(state.gold<100 || state.army<10) return log("You need 100 gold and at least 10 soldiers.");
  state.gold-=100;
  const power=Math.random();
  if(power>0.35){
    const conquered=state.selected;
    state.owned=conquered;
    state.army=Math.max(5,state.army-Math.floor(Math.random()*15+5));
    state.population+=250;
    state.food+=100;
    log(`Victory! ${conquered} has been conquered.`);
  }else{
    state.army=Math.max(0,state.army-Math.floor(Math.random()*20+10));
    log("The attack failed. Your army suffered losses.");
  }
  render();
};

document.querySelectorAll("[data-tech]").forEach(btn=>{
  btn.onclick=()=>{
    const tech=btn.dataset.tech;
    const costs={agriculture:100,iron:150,industry:250};
    const cost=costs[tech];
    if(state.researched[tech]) return log("Technology already researched.");
    if(state.gold<cost) return log("Not enough gold.");
    state.gold-=cost;
    state.researched[tech]=true;
    btn.textContent="Completed";
    btn.disabled=true;
    if(tech==="agriculture") state.food+=200;
    if(tech==="iron") state.army+=20;
    if(tech==="industry") state.gold+=150;
    log(`Technology researched: ${tech}.`);
    render();
  };
});

setInterval(()=>{
  if(state.owned){
    state.gold+=25;
    state.food+=15;
    state.population+=5;
    render();
  }
},5000);

log("Welcome to World Dominion.");
render();