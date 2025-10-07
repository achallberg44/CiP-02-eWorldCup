import { allPlayers } from "../data/allPlayers.js";

export function validateInput(n, d) {
  if (d < 1 || d > n - 1) {
    alert(`Rounds has to be between 1 and ${n - 1}`);
    return;
  }

  if (n < 2 || n > allPlayers.length || n % 2 !== 0) {
    alert("Number of players has to be an even number");
    return;
  }
}

export function clearResults() {
  const results = document.getElementById("results");
  const resultH2 = document.getElementById("resultH2");
  resultH2.textContent = "";
  results.textContent = "";
}
