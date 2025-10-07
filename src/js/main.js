import { roundRobin } from "./roundrobin.js";
import { allPlayers } from "../data/allPlayers.js";
import { validateInput, clearResults } from "./validates.js";
import { countRounds } from "./countRounds.js";
import { roundsLeft } from "./roundsLeft.js";
import { whoMeets } from "./whoMeets.js";

let form = document.getElementById("form");
form.addEventListener("submit", function (event) {
  event.preventDefault();

  clearResults();

  const n = parseInt(document.getElementById("n").value);
  const d = parseInt(document.getElementById("d").value);

  try {
    validateInput(n, d);
    let players = allPlayers.slice(0, n);
    roundRobin(n, d, players);
  } catch (error) {
    alert(error.message);
  }
});

document.getElementById("btnMaxRounds").addEventListener("click", countRounds);
document.getElementById("btnRoundsLeft").addEventListener("click", roundsLeft);
document.getElementById("btnWhoMeets").addEventListener("click", whoMeets);
