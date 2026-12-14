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
      { id: "eugene", name: "Eugene", color: "#DF8B79" },
      { id: "viktor", name: "Viktor", color: "#629bc3" },
      { id: "karina", name: "Karina", color: "#91BA91" },
      { id: "kostia", name: "Kostia", color: "#a4abad" },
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
    const players = getWinStats().players;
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
      const playerPoints = players.map((player) =>
        games.reduce((total, game) => {
          const playerResult = game.find(
            (result) => result.playerName === player.name,
          );
          return total + getCategoryPoints(playerResult, category.field);
        }, 0),
      );
      const positivePlayerPoints = playerPoints.map((value) => Math.max(value, 0));
      const positivePoints = positivePlayerPoints.reduce(
        (total, value) => total + value,
        0,
      );
      return {
        name: category.name,
        sharePercent:
          totalPoints === 0 ? 0 : roundToOneDecimal((points / totalPoints) * 100),
        points,
        playerBars: positivePlayerPoints.map((value, index) => ({
          id: players[index].id,
          name: players[index].name,
          color: players[index].color,
          percentage: positivePoints === 0 ? 0 : (value / positivePoints) * 100,
        })),
      };
    }).sort((first, second) => second.points - first.points);
  }

  function getGameResults(game, players) {
    return game
      .map((playerResult) => ({
        player: players.find(
          (candidate) => candidate.name === playerResult.playerName,
        ),
        score: getTotalScore(playerResult),
        coins: getCategoryPoints(playerResult, "coins"),
      }))
      .filter((result) => result.player);
  }

  function getGameWinners(gameResults) {
    if (gameResults.length === 0) {
      return [];
    }

    const winningScore = Math.max(...gameResults.map((result) => result.score));
    const topScorers = gameResults.filter(
      (result) => result.score === winningScore,
    );
    const winningCoins = Math.max(...topScorers.map((result) => result.coins));
    return topScorers.filter((result) => result.coins === winningCoins);
  }

  function getWinStats() {
    const players = getPlayers();
    const winsByPlayer = new Map(players.map((player) => [player.id, 0]));

    games.forEach((game) => {
      const winners = getGameWinners(getGameResults(game, players));
      if (winners.length === 0) {
        return;
      }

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
      }).sort((first, second) => second.winPercent - first.winPercent),
    };
  }

  function getWonderStats() {
    const players = getPlayers();
    const statsByWonder = new Map(
      window.dashboardWonderBoards.map((name) => [
        name,
        { name, wins: 0, gamesPlayed: 0 },
      ]),
    );

    games.forEach((game) => {
      const gameResults = getGameResults(game, players);
      const winners = new Set(
        getGameWinners(gameResults).map(({ player }) => player.id),
      );

      game.forEach((playerResult) => {
        const stats = statsByWonder.get(playerResult.wonderBoard);
        const player = players.find(
          (candidate) => candidate.name === playerResult.playerName,
        );

        if (!stats || !player) {
          return;
        }

        stats.gamesPlayed += 1;
        if (winners.has(player.id)) {
          stats.wins += 1;
        }
      });
    });

    return Array.from(statsByWonder.values())
      .map((stats) => ({
        ...stats,
        winPercent:
          stats.gamesPlayed === 0
            ? 0
            : roundToOneDecimal((stats.wins / stats.gamesPlayed) * 100),
      }))
      .filter((stats) => stats.gamesPlayed > 0)
      .sort((first, second) => second.winPercent - first.winPercent);
  }

  function getLastGames() {
    const players = getWinStats().players;
    const recentGames = games.slice(-3).reverse().map((game) => {
      const gameResults = getGameResults(game, players);
      const winners = new Set(
        getGameWinners(gameResults).map(({ player }) => player.id),
      );
      const scoreByPlayer = new Map(
        gameResults.map(({ player, score }) => [player.id, score]),
      );

      return {
        scores: players.map((player) => ({
          points: scoreByPlayer.get(player.id) || 0,
          isWinner: winners.has(player.id),
        })),
      };
    });

    return { players, games: recentGames };
  }

  function getBestScore() {
    const results = games.flat();
    const bestResult = results.reduce((best, playerResult) => {
      if (!best || getTotalScore(playerResult) > getTotalScore(best)) {
        return playerResult;
      }
      return best;
    }, null);
    const bestPlayer = bestResult
      ? getPlayers().find((player) => player.name === bestResult.playerName)
      : null;

    return {
      total: getTotalScore(bestResult),
      playerName: bestResult ? bestResult.playerName : null,
      playerColor: bestPlayer ? bestPlayer.color : null,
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
    getWonderStats,
    getLastGames,
    getBestScore,
  };
})();
