import { allPlayers } from "../data/allPlayers.js";

export function whoMeets() {
  let n = parseInt(document.getElementById("whoMeets").value);
  let i = parseInt(document.getElementById("whoMeetsi").value);
  let d = parseInt(document.getElementById("whoMeetsD").value);
  let result4 = document.getElementById("results4");

  let players = allPlayers.slice(0, n);

  const fixed = players[0];
  let others = players.slice(1);

  const steps = d - 1;
  const rotated = others.slice(steps).concat(others.slice(0, steps));

  const matches = [];
  matches.push([fixed, rotated[0]]);

  //Skapa matcherna
  for (let j = 1; j < n / 2; j++) {
    matches.push([rotated[j], rotated[rotated.length - j]]);
  }

  //Hitta vald spelare i arrayen
  const selectedPlayer = players[i];
  let opponent = null;

  //Kontrollera vilken opponent vald spelare möter i vald runda
  for (let match of matches) {
    if (match[0].id === selectedPlayer.id) {
      opponent = match[1];
      break;
    } else if (match[1].id === selectedPlayer.id) {
      opponent = match[0];
      break;
    }
  }

  result4.innerHTML = `${selectedPlayer.name} <strong>vs</strong> ${opponent.name}`;
}

window.whoMeets = whoMeets;
