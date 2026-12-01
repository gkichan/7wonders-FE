const games = [
    [
      {
        playerName: 'Karina',
        coins: 10,
        wonders: 15, 
        blueCards: 30,
        yellowCards: 20,
        military: 5,
        science: 10,
        purpleCards: 15,
      },
      {
        playerName: 'Viktor',
        coins: 15,
        wonders: 10,
        blueCards: 25,
        yellowCards: 15,
        military: 10,
        purpleCards: 10,
      },
      {
        playerName: 'Eugene',
        coins: 5,
        wonders: 20,
        blueCards: 15,
        yellowCards: 25,
        military: 15,
        purpleCards: 15,
      },
      {
        playerName: 'Kostia',
        coins: 20,
        wonders: 5,
        blueCards: 20,
        yellowCards: 10,
        military: 5,
        science: 10,
        purpleCards: 20,
      }
    ],
    [
      {
        playerName: 'Karina',
        coins: 10,
        wonders: 15, 
        blueCards: 30,
        yellowCards: 20,
        military: 5,
        science: 10,
        purpleCards: 5,
      },
      {
        playerName: 'Viktor',
        coins: 15,
        wonders: 10,
        blueCards: 25,
        yellowCards: 15,
        military: 10,
        purpleCards: 10,
        science: 5,
      },
      {
        playerName: 'Eugene',
        coins: 5,
        wonders: 20,
        blueCards: 15,
        yellowCards: 25,
        military: 15,
        purpleCards: 15,
        science: 5,
      },
      {
        playerName: 'Kostia',
        coins: 20,
        wonders: 5,
        blueCards: 20,
        yellowCards: 10,
        military: 5,
        science: 10,
        purpleCards: 20,
      }
    ],
];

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
  createGame([
    ['Karina', 8, 12, 18, 20, 10, 14, 12],
    ['Viktor', 10, 20, 16, 12, 15, 8, 10],
    ['Eugene', 15, 16, 20, 14, 5, 10, 8],
    ['Kostia', 12, 15, 19, 16, 10, 12, 9],
  ]),
  createGame([
    ['Karina', 12, 14, 20, 12, 12, 10, 8],
    ['Viktor', 8, 16, 18, 20, 15, 10, 10],
    ['Eugene', 10, 10, 24, 14, 10, 12, 10],
    ['Kostia', 15, 12, 16, 18, 8, 15, 10],
  ]),
  createGame([
    ['Karina', 10, 18, 16, 18, 10, 12, 10],
    ['Viktor', 12, 12, 20, 10, 10, 18, 12],
    ['Eugene', 15, 10, 20, 15, 10, 12, 8],
    ['Kostia', 18, 16, 18, 14, 15, 10, 12],
  ]),
  createGame([
    ['Karina', 15, 10, 24, 18, 8, 12, 8],
    ['Viktor', 10, 15, 20, 15, 10, 10, 12],
    ['Eugene', 8, 20, 18, 20, 12, 12, 10],
    ['Kostia', 12, 10, 16, 18, 18, 10, 8],
  ]),
  createGame([
    ['Karina', 10, 16, 20, 15, 10, 15, 10],
    ['Viktor', 15, 12, 18, 20, 10, 10, 8],
    ['Eugene', 12, 12, 22, 18, 5, 14, 10],
    ['Kostia', 8, 18, 15, 15, 15, 10, 12],
  ]),
  createGame([
    ['Karina', 10, 10, 16, 18, 15, 12, 10],
    ['Viktor', 12, 15, 22, 14, 12, 12, 10],
    ['Eugene', 4, 12, 20, 15, 10, 15, 8],
    ['Kostia', 16, 10, 18, 18, 8, 10, 10],
  ]),
  createGame([
    ['Karina', 18, 12, 22, 18, 10, 10, 8],
    ['Viktor', 10, 10, 20, 16, 18, 12, 20],
    ['Eugene', 12, 16, 10, 15, 12, 12, 8],
    ['Kostia', 14, 15, 14, 12, 15, 10, 19],
  ]),
  createGame([
    ['Karina', 10, 20, 15, 14, 12, 18, 8],
    ['Viktor', 14, 10, 25, 18, 8, 10, 10],
    ['Eugene', 2, 15, 10, 20, 10, 10, 8],
    ['Kostia', 18, 19, 16, 15, 15, 18, 19],
  ]),
  createGame([
    ['Karina', 12, 15, 20, 16, 10, 12, 10],
    ['Viktor', 10, 18, 15, 20, 12, 12, 18],
    ['Eugene', 6, 12, 22, 12, 8, 15, 10],
    ['Kostia', 10, 19, 18, 15, 15, 10, 19],
  ]),
);

window.dashboardGames = games;