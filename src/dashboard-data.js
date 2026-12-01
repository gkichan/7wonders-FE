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

  const categories = [
    { name: Category.Wonder, field: "wonders" },
    { name: Category.Coins, field: "coins" },
    { name: Category.Military, field: "military" },
    { name: Category.BlueCards, field: "blueCards" },
    { name: Category.YellowCards, field: "yellowCards" },
    { name: Category.Science, field: "science" },
    { name: Category.PurpleCards, field: "purpleCards" },
  ];

  const games = window.dashboardGames;

  if (!Array.isArray(games)) {
    throw new Error("Game data is unavailable. Check that src/data.js loads first.");
  }

  function getPlayers() {
    return [
      { id: "eugene", name: "Eugene", color: "#ad3c36" },
      { id: "viktor", name: "Viktor", color: "#326d9c" },
      { id: "karina", name: "Karina", color: "#39744d" },
      { id: "kostia", name: "Kostia", color: "#414447" },
    ];
  }

  function getCategoryPoints(playerResult, field) {
    const points = playerResult && playerResult[field];
    return Number.isFinite(points) ? points : 0;
  }

  function getTotalScore(playerResult) {
    return categories.reduce(
      (total, category) => total + getCategoryPoints(playerResult, category.field),
      0,
    );
  }

  function roundToOneDecimal(value) {
    return Math.round((value + Number.EPSILON) * 10) / 10;
  }

  function getCategoryScores() {
    const players = getPlayers();
    const totalPoints = games.reduce(
      (total, game) =>
        total +
        game.reduce(
          (gameTotal, playerResult) => gameTotal + getTotalScore(playerResult),
          0,
        ),
      0,
    );

    return categories.map((category) => {
      const points = games.reduce(
        (total, game) =>
          total +
          game.reduce(
            (gameTotal, playerResult) =>
              gameTotal + getCategoryPoints(playerResult, category.field),
            0,
          ),
        0,
      );
      const playerBarWidths = players.map((player) =>
        games.reduce((total, game) => {
          const playerResult = game.find(
            (result) => result.playerName === player.name,
          );
          return total + getCategoryPoints(playerResult, category.field);
        }, 0),
      );
      const maxPlayerPoints = Math.max(0, ...playerBarWidths);

      return {
        name: category.name,
        sharePercent:
          totalPoints === 0 ? 0 : roundToOneDecimal((points / totalPoints) * 100),
        points,
        playerBarWidths: playerBarWidths.map((playerPoints) =>
          maxPlayerPoints === 0
            ? 0
            : roundToOneDecimal((playerPoints / maxPlayerPoints) * 100),
        ),
      };
    });
  }

  function getWinStats() {
    const players = getPlayers();
    const winsByPlayer = new Map(players.map((player) => [player.id, 0]));

    games.forEach((game) => {
      const gameResults = game
        .map((playerResult) => ({
          player: players.find(
            (candidate) => candidate.name === playerResult.playerName,
          ),
          score: getTotalScore(playerResult),
        }))
        .filter((result) => result.player);

      if (gameResults.length === 0) {
        return;
      }

      const winningScore = Math.max(...gameResults.map((result) => result.score));
      const winners = gameResults.filter((result) => result.score === winningScore);
      const winShare = 1 / winners.length;

      winners.forEach(({ player }) => {
        winsByPlayer.set(
          player.id,
          winsByPlayer.get(player.id) + winShare,
        );
      });
    });

    return {
      totalMatches: games.length,
      players: players.map((player) => {
        const totalWins = winsByPlayer.get(player.id);
        const wins = roundToOneDecimal(totalWins);
        const winPercent =
          games.length === 0
            ? 0
            : roundToOneDecimal((totalWins / games.length) * 100);

        return {
          ...player,
          wins,
          winPercent,
          barHeightPercent: winPercent,
        };
      }),
    };
  }

  function getBestScore() {
    const results = games.flat();
    const bestResult = results.reduce((best, playerResult) => {
      if (!best || getTotalScore(playerResult) > getTotalScore(best)) {
        return playerResult;
      }
      return best;
    }, null);

    return {
      total: getTotalScore(bestResult),
      categories: categories.map((category) => ({
        name: category.name,
        points: getCategoryPoints(bestResult, category.field),
      })),
    };
  }

  window.dashboardData = {
    getPlayers,
    getCategoryScores,
    getWinStats,
    getBestScore,
  };
})();
