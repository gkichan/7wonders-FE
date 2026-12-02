const games = [];

function createGame(rows) {
  return rows.map(
    ([
      playerName,
      wonders,
      coins,
      military,
      blueCards,
      yellowCards,
      science,
      purpleCards,
    ]) => ({
      playerName,
      wonders,
      coins,
      military,
      blueCards,
      yellowCards,
      science,
      purpleCards,
    }),
  );
}

games.push(
  createGame([
    ['Karina', 10, 15, 22, 14, 10, 15, 8],
    ['Viktor', 16, 12, 20, 18, 12, 6, 10],
    ['Eugene', 8, 18, 24, 15, 8, 10, 12],
    ['Kostia', 12, 10, 18, 16, 15, 10, 9],
  ]),
);

// wonders, coins, military, blue, yellow, science, purple,

window.dashboardGames = games;