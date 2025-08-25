// --- Estado do jogo ---
const diceGame = (() => {
  // Placar
  let player1Wins = 0;
  let player2Wins = 0;
  let ties = 0;

  // Rola um dado (1 a 6)
  function rollDice() {
    return Math.floor(Math.random() * (6)) + 1;
  }

  // Decide o vencedor da rodada: "player1", "player2" ou "tie"
  function decideWinner(p1Roll, p2Roll) {
    if (p1Roll > p2Roll) {
      return "player1"
    } else if (p1Roll < p2Roll) {
      return "player2"
    } else {
      return "tie"
    }
  }

  // Atualiza o placar
  function updateScoreboard(winner) {
    switch (winner) {
      case "player1":
        player1Wins++
        break
      case "player2":
        player2Wins++
        break
      case "tie":
        ties++
        break
      default:
        break
    }
  }

  // Reinicia o placar
  function resetGame() {
    player1Wins = 0;
    player2Wins = 0;
    ties = 0;
  }

  // Retorna o placar atual (para testes e interface)
  function getScore() {
    return { player1Wins, player2Wins, ties };
  }

  // Expor funções públicas
  return {
    rollDice,
    decideWinner,
    updateScoreboard,
    resetGame,
    getScore
  };
})();

// --- Manipulação da interface ---

const player1RollEl = document.getElementById("player1-roll");
const player2RollEl = document.getElementById("player2-roll");
const roundResultEl = document.getElementById("round-result");
const player1WinsEl = document.getElementById("player1-wins");
const player2WinsEl = document.getElementById("player2-wins");
const tiesEl = document.getElementById("ties");
const playBtn = document.getElementById("play-btn");
const resetBtn = document.getElementById("reset-btn");
const statusEl = document.getElementById("status");

function updateScoreboardUI() {
  const score = diceGame.getScore();
  player1WinsEl.textContent = score.player1Wins;
  player2WinsEl.textContent = score.player2Wins;
  tiesEl.textContent = score.ties;
}

function playRound() {
  const p1Roll = diceGame.rollDice();
  const p2Roll = diceGame.rollDice();

  player1RollEl.textContent = p1Roll;
  player2RollEl.textContent = p2Roll;

  const winner = diceGame.decideWinner(p1Roll, p2Roll);

  diceGame.updateScoreboard(winner);

  if (winner === "player1") {
    roundResultEl.textContent = "Jogador 1 ganhou esta rodada!";
  } else if (winner === "player2") {
    roundResultEl.textContent = "Jogador 2 ganhou esta rodada!";
  } else {
    roundResultEl.textContent = "Esta rodada terminou empatada!";
  }

  updateScoreboardUI();

  statusEl.textContent = "Clique em 'Jogar' para próxima rodada.";
}

function resetGameUI() {
  diceGame.resetGame();
  player1RollEl.textContent = "-";
  player2RollEl.textContent = "-";
  roundResultEl.textContent = "";
  statusEl.textContent = "Placar resetado! Clique em 'Jogar' para começar.";
  updateScoreboardUI();
}

playBtn.addEventListener("click", playRound);
resetBtn.addEventListener("click", resetGameUI);

resetGameUI();


// --- Testes no console usando console.assert() ---

console.log("Iniciando testes do jogo de dados...");

// Testa rollDice() - valores válidos
for (let i = 0; i < 1000; i++) {
  const roll = diceGame.rollDice();
  console.assert(roll <= 6, "Os valores dos dados sao superiores ao maximo de 6");
  console.assert(roll >= 1, "Os valores dos dados sao inferiores ao minimo de 1");
}

// Testa decideWinner()

// player1 > player2
console.assert(diceGame.decideWinner(6,1) === "player1", "Resultado esperado (vitoria jog1) nao obtido");

// player2 > player1
console.assert(diceGame.decideWinner(1,6) === "player2", "Resultado esperado (vitoria jog2) nao obtido");

// player2 = player1
console.assert(diceGame.decideWinner(1,1) === "tie", "Resultado esperado (empate) nao obtido");


// Testa updateScoreboard()
diceGame.resetGame();

let oldScore = diceGame.getScore();

diceGame.updateScoreboard("player1");
diceGame.updateScoreboard("player2");
diceGame.updateScoreboard("tie");

let score = diceGame.getScore();

console.assert(score.player1Wins > oldScore.player1Wins, "Numero de vitorias jog1 nao foi incrementado corretamente");
console.assert(score.player2Wins > oldScore.player2Wins, "Numero de vitorias jog2 nao foi incrementado corretamente");
console.assert(score.ties > oldScore.ties, "Numero de empates nao foi incrementado corretamente");

// Testa resetGame()
diceGame.resetGame();
score = diceGame.getScore();

console.assert(score.player1Wins === 0, "Numero de vitorias jog1 nao foi resetado corretamente");
console.assert(score.player2Wins === 0, "Numero de vitorias jog2 nao foi resetado corretamente");
console.assert(score.ties === 0, "Numero de empates nao foi resetado corretamente");

// Finalize com mensagem de sucesso (após completar os testes)
console.log("Testes finalizados com sucesso");
