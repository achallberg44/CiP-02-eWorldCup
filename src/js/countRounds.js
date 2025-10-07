export function countRounds() {
  let maxRounds = document.getElementById("maxRounds").value;
  let result2 = document.getElementById("results2");

  let rounds = maxRounds - 1;
  console.log("resultat " + rounds);
  result2.textContent = `Max antal rundor är: ${rounds}`;
}

window.countRounds = countRounds;

// export function countRounds(int maxRound) {
//   let result2 = document.getElementById("results2");

//   let rounds = maxRound - 1;
//   result2.textContent = `Max antal rundor är: ${rounds}`;
//   return rounds;
// }

// window.countRounds = countRounds;
