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

games.push(  createGame([
    ['Kostia', 5, 11, 1, 0, 0, 7, 0],
    ['Viktor', 8, 1, 2, 23, 0, 0, 0],
    ['Karina', 0, 1, 4, 9, 0, 18, 0],
    ['Eugene', 10, 5, 17, 8, 13, 0, 0],
  ]),
  createGame([
    ['Kostia', 3, 5, 16, 4, 3, 9, 0],
    ['Viktor', 13, 5, -5, 21, 5, 0, 7],
    ['Karina', 10, 4, 18, 4, 7, 4, 7],
    ['Eugene', 0, 1, -6, 15, 4, 23, 0],
  ]),
  createGame([
    ['Kostia', 10, 5, 16, 17, 6, 0, 0],
    ['Viktor', 10, 3, -2, 13, 3, 1, 6],
    ['Karina', 10, 2, 16, 10, 0, 1, 7],
    ['Eugene', 7, 8, -6, 6, 6, 7, 9],
  ]),
  createGame([
    ['Kostia', 10, 6, 2, 12, 0, 1, 0],
    ['Viktor', 7, 3, -4, 25, 0, 7, 6],
    ['Karina', 3, 2, 7, 0, 0, 23, 0],
    ['Eugene', 7, 9, 17, 19, 4, 0, 0],
  ]),
  createGame([
    ['Kostia', 10, 5, 18, 9, 11, 0, 0],
    ['Viktor', 3, 4, -5, 13, 0, 16, 0],
    ['Karina', 15, 0, 17, 12, 4, 0, 19],
    ['Eugene', 0, 6, -6, 13, 4, 27, 0],
  ]),
  createGame([
    ['Kostia', 3, 6, 5, 9, 0, 1, 16],
    ['Viktor', 10, 4, 9, 19, 9, 0, 0],
    ['Karina', 10, 4, -6, 0, 0, 41, 7],
    ['Eugene', 15, 0, 14, 3, 0, 0, 18],
  ]),
  createGame([
    ['Kostia', 3, 5, 11, 0, 0, 0, 14],
    ['Viktor', 15, 0, 17, 12, 0, 0, 7],
    ['Karina', 3, 13, 2, 0, 0, 17, 0],
    ['Eugene', 10, 0, -3, 38, 0, 2, 0],
  ]),
  createGame([
    ['Kostia', 15, 5, 13, 6, 5, 0, 0],
    ['Viktor', 10, 1, 2, 12, 3, 0, 13],
    ['Karina', 10, 4, 3, 4, 0, 8, 0],
    ['Eugene', 10, 0, 5, 19, 0, 7, 0],
  ]),
  createGame([
    ['Kostia', 8, 2, 16, 0, 6, 4, 8],
    ['Viktor', 10, 3, -5, 23, 3, 1, 6],
    ['Karina', 8, 6, 18, 10, 3, 16, 0],
    ['Eugene', 7, 6, -5, 16, 0, 4, 16],
  ]),
  createGame([
    ['Kostia', 10, 6, -3, 19, 8, 0, 0],
    ['Viktor', 10, 0, 10, 9, 0, 9, 4],
    ['Karina', 3, 10, 0, 0, 0, 16, 0],
    ['Eugene', 7, 7, 11, 11, 5, 1, 8],
  ]),
  createGame([
    ['Kostia', 10, 1, 10, 17, 0, 0, 14],
    ['Viktor', 10, 5, 2, 20, 1, 4, 0],
    ['Karina', 10, 3, 1, 0, 6, 17, 0],
    ['Eugene', 3, 5, 9, 10, 3, 4, 9],
  ]),
  createGame([
    ['Kostia', 20, 3, 0, 6, 0, 0, 0],
    ['Viktor', 10, 2, 11, 6, 0, 4, 16],
    ['Karina', 3, 5, -5, 4, 0, 26, 8],
    ['Eugene', 10, 2, 18, 14, 0, 0, 4],
  ]),
  createGame([
    ['Kostia', 10, 8, 6, 14, 8, 0, 0],
    ['Viktor', 0, 4, 3, 8, 6, 4, 6],
    ['Karina', 10, 4, 0, 3, 0, 16, 0],
    ['Eugene', 3, 1, 3, 19, 0, 9, 9],
  ]),
  createGame([
    ['Kostia', 10, 14, -3, 0, 11, 0, 7],
    ['Viktor', 15, 1, 16, 10, 3, 0, 5],
    ['Karina', 7, 2, -3, 0, 0, 25, 6],
    ['Eugene', 7, 7, 10, 24, 0, 1, 0],
  ]),
  createGame([
    ['Kostia', 10, 9, 10, 5, 0, 0, 20],
    ['Viktor', 20, 1, 0, 14, 0, 0, 16],
    ['Karina', 7, 5, 18, 10, 0, 0, 4],
    ['Eugene', 3, 3, -5, 37, 4, 10, 0],
  ]),
  createGame([
    ['Kostia', 10, 11, 18, 6, 6, 0, 16],
    ['Viktor', 15, 1, 1, 12, 0, 0, 12],
    ['Karina', 7, 4, 0, 10, 0, 17, 0],
    ['Eugene', 10, 6, 1, 13, 7, 8, 0],
  ]),
  createGame([
    ['Kostia', 10, 9, -6, 14, 6, 0, 17],
    ['Viktor', 10, 1, 17, 8, 0, 1, 6],
    ['Karina', 20, 7, -3, 4, 4, 0, 0],
    ['Eugene', 7, 2, 12, 22, 0, 7, 0],
  ]),
  // createGame([
  //   ['Kostia', '', 10, 11, 7, 3, 7, 0, 0],
  //   ['Viktor', '', 10, 3, 15, 15, 5, 0, 9],
  //   ['Karina', '', 15, 4, 8, 11, 0, 0, 0],
  //   ['Eugene', '', 10, 1, -6, 14, 0, 7, 0],
  // ]),
  // createGame([
  //   ['Kostia', '', 3, 3, 1, 18, 4, 8, 0],
  //   ['Viktor', '', 7, 3, 8, 13, 4, 0, 12],
  //   ['Karina', '', 20, 7, 15, 4, 0, 0, 8],
  //   ['Eugene', '', 10, 4, 0, 27, 2, 7, 0],
  // ]),
);

// wonders, coins, military, blue, yellow, science, purple,

window.dashboardGames = games;