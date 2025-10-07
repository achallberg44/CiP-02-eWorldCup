export function roundsLeft() {
  let n = document.getElementById("roundsLeft").value;
  let D = document.getElementById("roundsLeftD").value;
  let result3 = document.getElementById("results3");

  let pairs = (n * (n - 1)) / 2; //antal par
  let pairsPerRounds = D * (n / 2); //antal par som spelar mot varandra efter valt antal rundor
  let pairsLeft = pairs - pairsPerRounds; //antal unika par kvar

  result3.textContent = `Återstående par: ${pairsLeft}`;
}

window.roundsLeft = roundsLeft;
