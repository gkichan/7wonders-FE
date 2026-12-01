(() => {
  const Category = {
    Wonder: "Wonder",
    Coins: "Coins",
    Military: "Military",
    BlueCards: "Blue Cards",
    YellowCards: "Yellow Cards",
    Science: "Science",
    PurpleCards: "Purple Cards",
  };

  function getPlayers() {
    return [
      { id: "eugene", name: "Eugene", color: "#ad3c36" },
      { id: "viktor", name: "Viktor", color: "#326d9c" },
      { id: "karina", name: "Karina", color: "#39744d" },
      { id: "kostia", name: "Kostia", color: "#414447" },
    ];
  }

  function getCategoryScores() {
    return [
      {
        name: Category.Wonder,
        sharePercent: 21.4,
        points: 110,
        playerBarWidths: [72.1, 68.2, 81.3, 63.2],
      },
      {
        name: Category.Coins,
        sharePercent: 17.9,
        points: 92,
        playerBarWidths: [63.1, 55.1, 48.8, 71.8],
      },
      {
        name: Category.Military,
        sharePercent: 16.3,
        points: 84,
        playerBarWidths: [54.1, 70.9, 48.8, 43.1],
      },
      {
        name: Category.BlueCards,
        sharePercent: 14.6,
        points: 75,
        playerBarWidths: [49.5, 47.2, 40.7, 57.5],
      },
      {
        name: Category.YellowCards,
        sharePercent: 12.6,
        points: 65,
        playerBarWidths: [40.5, 39.4, 54.2, 34.5],
      },
      {
        name: Category.Science,
        sharePercent: 10.1,
        points: 52,
        playerBarWidths: [31.5, 31.5, 27.1, 46],
      },
      {
        name: Category.PurpleCards,
        sharePercent: 7,
        points: 36,
        playerBarWidths: [22.5, 21, 32.5, 17.2],
      },
    ];
  }

  function getWinStats() {
    const players = getPlayers();

    return {
      totalMatches: 50,
      players: [
        { ...players[0], winPercent: 33, barHeightPercent: 36, wins: 6 },
        { ...players[1], winPercent: 33, barHeightPercent: 36, wins: 6 },
        { ...players[2], winPercent: 33, barHeightPercent: 36, wins: 6 },
        { ...players[3], winPercent: 33, barHeightPercent: 36, wins: 6 },
      ],
    };
  }

  function getBestScore() {
    return {
      total: 148,
      categories: [
        { name: Category.Wonder, points: 32 },
        { name: Category.Coins, points: 28 },
        { name: Category.Military, points: 24 },
        { name: Category.BlueCards, points: 22 },
        { name: Category.YellowCards, points: 18 },
        { name: Category.Science, points: 14 },
        { name: Category.PurpleCards, points: 10 },
      ],
    };
  }

  window.dashboardData = {
    getPlayers,
    getCategoryScores,
    getWinStats,
    getBestScore,
  };
})();
