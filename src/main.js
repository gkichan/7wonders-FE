(() => {
  const {
    getBestScore,
    getCategoryScores,
    getLastGames,
    getWinStats,
  } = window.dashboardData;
  const categoryScores = getCategoryScores();
  const winStats = getWinStats();
  const lastGames = getLastGames();
  const bestScore = getBestScore();
  const appRoot = document.getElementById("app");

  if (!appRoot) {
    throw new Error("Could not find the app root element.");
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (character) => {
      const entities = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      };

      return entities[character];
    });
  }

  function formatPercent(value) {
    return `${value.toFixed(1)}%`;
  }

  function formatWins(value) {
    return `${value} ${value === 1 ? "win" : "wins"}`;
  }

  function renderCategoryBreakdown() {
    const categoryRows = categoryScores
      .map((category) => {
        const bars = category.playerBars
          .map(
            (player) => `
              <span class="score-track">
                <span
                  class="score-track__fill"
                  style="background-color: ${escapeHtml(player.color)}; width: ${player.percentage}%"
                ></span>
              </span>
            `,
          )
          .join("");

        return `
          <div class="category-row">
            <span class="category-row__name">${escapeHtml(category.name)}</span>
            <div aria-hidden="true" class="category-row__bars">${bars}</div>
            <span class="category-row__value">
              <strong>${formatPercent(category.sharePercent)}</strong>
              <small>${category.points} pts</small>
            </span>
          </div>
        `;
      })
      .join("");

    return `
      <section
        aria-labelledby="category-title"
        class="panel category-panel"
        data-node-id="18:19"
      >
        <div class="panel__content">
          <h2 class="panel__title" id="category-title">
            Points by category
          </h2>
          <div class="category-list">${categoryRows}</div>
        </div>
      </section>
    `;
  }

  function renderWinShare() {
    const playerBars = winStats.players
      .map(
        (player) => `
          <div class="win-bar-group">
            <div class="win-bar-area">
              <span
                class="win-bar-area__value"
                style="bottom: calc(${player.barHeightPercent}% + 10px); color: ${escapeHtml(player.color)}"
              >${player.winPercent}%</span>
              <span
                aria-hidden="true"
                class="win-bar"
                style="background-color: ${escapeHtml(player.color)}; height: ${player.barHeightPercent}%"
              >
                <span class="win-bar__flutes"></span>
              </span>
            </div>
            <span class="win-bar-group__name">${escapeHtml(player.name)}</span>
            <span class="win-bar-group__wins">${formatWins(player.wins)}</span>
          </div>
        `,
      )
      .join("");

    return `
      <section
        aria-labelledby="wins-title"
        class="panel wins-panel"
        data-node-id="18:129"
      >
        <div class="panel__content">
          <div class="panel-heading">
            <h2 class="panel__title" id="wins-title">Win rate</h2>
            <span class="match-count">${winStats.totalMatches} matches</span>
          </div>
          <div class="win-chart">
            <div aria-hidden="true" class="chart-axis">
              <span>100%</span>
              <span>50%</span>
              <span>0%</span>
            </div>
            <div class="chart-main">
              <div aria-hidden="true" class="chart-grid">
                <span></span>
                <span></span>
                <span></span>
              </div>
              <div class="chart-bars">${playerBars}</div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderBestResult() {
    const bestScoreStyle = bestScore.playerColor
      ? `style="color: ${escapeHtml(bestScore.playerColor)}"`
      : "";
    const scoreRows = bestScore.categories
      .map(
        (category) => `
          <div class="score-details__row">
            <dt>${escapeHtml(category.name)}</dt>
            <dd>${category.points}</dd>
          </div>
        `,
      )
      .join("");

    return `
      <section
        aria-labelledby="best-score-title"
        class="panel best-panel"
        data-node-id="18:181"
      >
        <div class="panel__content">
          <h2 class="panel__title" id="best-score-title">
            Best score
          </h2>
          <div class="best-score">
            <span class="best-score__number" ${bestScoreStyle}>${bestScore.total}</span>
            <span class="best-score__caption">POINTS</span>
          </div>
          <div class="best-score__divider"></div>
          <dl class="score-details">${scoreRows}</dl>
        </div>
      </section>
    `;
  }

  function renderLastGames() {
    const playerHeaders = lastGames.players
      .map((player) => `<th scope="col">${escapeHtml(player.name)}</th>`)
      .join("");
    const gameRows = lastGames.games
      .map(
        (game) => `
          <tr>
            ${game.scores
              .map(
                (score) => `
                  <td aria-label="${score.isWinner ? "Winner, " : ""}${score.points} points">
                    <span class="last-games__score${score.isWinner ? " last-games__score--winner" : ""}">
                      ${score.points}
                    </span>
                  </td>
                `,
              )
              .join("")}
          </tr>
        `,
      )
      .join("");

    return `
      <section
        aria-labelledby="last-games-title"
        class="panel last-games-panel"
      >
        <div class="panel__content">
          <h2 class="panel__title" id="last-games-title">Last 3 games</h2>
          <table
            aria-label="Scores from the last three games"
            class="last-games-table"
          >
            <thead>
              <tr>${playerHeaders}</tr>
            </thead>
            <tbody>${gameRows}</tbody>
          </table>
        </div>
      </section>
    `;
  }

  appRoot.innerHTML = `
    <main class="dashboard-page" data-node-id="18:2">
      <header class="page-header">
        <h1 class="page-title">7 WONDERS</h1>
        <div aria-hidden="true" class="page-header__rule"></div>
      </header>
      <div class="dashboard-grid">
        ${renderCategoryBreakdown()}
        ${renderWinShare()}
        <div class="summary-column">
          ${renderBestResult()}
          ${renderLastGames()}
        </div>
      </div>
    </main>
  `;
})();
