import { result } from "./result.js";

export function roundRobin(n, d, players) {
  //Fixerar en spelare och slicear så att de andra kan roteras
  const fixed = players[0];
  let others = players.slice(1);

  //Antal steg för vald runda, rotationen av listan och ihopsättning av den nya listan
  const steps = d - 1;
  const rotated = others.slice(steps).concat(others.slice(0, steps));

  //Rotera för att skapa korrekta matchningarna, pusha in i array matches
  const matches = [];
  matches.push([fixed, rotated[0]]);
  for (let i = 1; i < n / 2; i++) {
    matches.push([rotated[i], rotated[rotated.length - i]]);
  }
  result(d, matches);
}
