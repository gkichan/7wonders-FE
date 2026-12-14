(() => {
  const {
    getBestScore,
    getCategoryScores,
    getLastGames,
    getWinStats,
    getWonderStats,
  } = window.dashboardData;
  const categoryScores = getCategoryScores();
  const winStats = getWinStats();
  const wonderStats = getWonderStats();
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

  const categoryIcons = {
    Wonder: `
      <svg aria-hidden="true" class="category-row__icon" focusable="false" viewBox="15 5 64 60">
        <polygon points="46,7 77,49 49,63 17,50" fill="#F0C574" stroke="#525052" stroke-width="2.5" stroke-linejoin="round" />
      </svg>
    `,
    Coins: `
      <svg aria-hidden="true" class="category-row__icon" focusable="false" viewBox="0 0 100 70">
        <circle cx="47" cy="35" r="30" fill="#FABF46" stroke="#525052" stroke-width="2.5" />
      </svg>
    `,
    Military: `
      <svg aria-hidden="true" class="category-row__icon" focusable="false" viewBox="0 8 91 51">
        <path d="M 15,13 L 18,10 L 26,10 L 29,13 L 38,13 Q 41,13 41,16 L 42,28 L 40,30 L 41,54 Q 41,57 38,57 L 6,57 Q 3,57 3,54 L 4,30 L 2,28 L 3,16 Q 3,13 6,13 Z" fill="#DF4C55" stroke="#525052" stroke-width="2.3" stroke-linejoin="round" />
        <polygon points="60,13 77,13 89,25 89,45 77,57 60,57 47,45 47,25" fill="#DF4C55" stroke="#525052" stroke-width="2.3" stroke-linejoin="round" />
      </svg>
    `,
    "Blue Cards": `
      <svg aria-hidden="true" class="category-row__icon" focusable="false" viewBox="0 0 100 70">
        <defs>
          <radialGradient id="blueGrad" cx="50%" cy="50%" r="65%">
            <stop offset="0%" stop-color="#36A8D7" />
            <stop offset="100%" stop-color="#3388B0" />
          </radialGradient>
        </defs>
        <rect width="100" height="70" fill="url(#blueGrad)" />
        <rect x="40" y="15" width="13" height="39" fill="#C3DFF2" stroke="#5E6E78" stroke-width="2" />
      </svg>
    `,
    "Yellow Cards": `
      <svg aria-hidden="true" class="category-row__icon" focusable="false" viewBox="0 0 100 70">
        <defs>
          <radialGradient id="orangeGrad" cx="50%" cy="50%" r="65%">
            <stop offset="0%" stop-color="#F8BA46" />
            <stop offset="100%" stop-color="#E2A049" />
          </radialGradient>
        </defs>
        <rect width="100" height="70" fill="url(#orangeGrad)" />
        <circle cx="47" cy="35" r="15.5" fill="#FEE8C4" stroke="#7A6D5B" stroke-width="2" />
      </svg>
    `,
    Science: `
      <svg aria-hidden="true" class="category-row__icon" focusable="false" viewBox="0 0 100 70">
        <defs>
          <radialGradient id="greenGrad" cx="50%" cy="50%" r="65%">
            <stop offset="0%" stop-color="#6EB171" />
            <stop offset="100%" stop-color="#4D8E5C" />
          </radialGradient>
        </defs>
        <rect width="100" height="70" fill="url(#greenGrad)" />
        <polygon points="46,16 62,53 31,53" fill="#D1E4CD" stroke="#5B6E5C" stroke-width="2" stroke-linejoin="round" />
      </svg>
    `,
    "Purple Cards": `
      <svg aria-hidden="true" class="category-row__icon" focusable="false" viewBox="0 0 100 70">
        <defs>
          <radialGradient id="purpleGrad" cx="50%" cy="50%" r="65%">
            <stop offset="0%" stop-color="#8A82BB" />
            <stop offset="100%" stop-color="#7468AE" />
          </radialGradient>
        </defs>
        <rect width="100" height="70" fill="url(#purpleGrad)" />
        <polygon points="46,16 51,29 65,29 54,38 58,52 46,43 35,52 39,38 28,29 42,29" fill="#D2D0E7" stroke="#68647A" stroke-width="2" stroke-linejoin="round" />
      </svg>
    `,
  };

  function renderCategoryIcon(categoryName, className, idPrefix) {
    return categoryIcons[categoryName]
      .replace("category-row__icon", className)
      .replace(/\bid="([^"]+)"/g, `id="${idPrefix}-$1"`)
      .replace(/url\(#([^)]+)\)/g, `url(#${idPrefix}-$1)`);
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
            <span class="category-row__name">
              ${renderCategoryIcon(category.name, "category-row__icon", "category")}
              <span>${escapeHtml(category.name)}</span>
            </span>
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

  function renderWonderStats() {
    const wonderBars = wonderStats
      .map((wonder) => {
        const [name, side] = wonder.name.match(/^(.*) (Day|Night)$/).slice(1);

        return `
          <div
            aria-label="${escapeHtml(wonder.name)}: ${wonder.winPercent}% win rate, ${wonder.wins} ${wonder.wins === 1 ? "win" : "wins"} in ${wonder.gamesPlayed} games"
            class="wonder-bar-group"
            role="listitem"
          >
            <div class="wonder-bar-area">
              <span
                class="wonder-bar-area__value"
                style="bottom: calc(${wonder.winPercent}% + 8px)"
              >${wonder.winPercent}%</span>
              <span
                aria-hidden="true"
                class="wonder-bar"
                style="height: ${wonder.winPercent}%"
              >
                <span class="win-bar__flutes"></span>
              </span>
            </div>
            <span class="wonder-bar-group__name">
              <span>${escapeHtml(name)}</span>
              <svg
                aria-hidden="true"
                class="wonder-bar-group__side-icon"
                focusable="false"
                viewBox="0 0 200 200"
              >
                <use href="#wonder-${side.toLowerCase()}-icon"></use>
              </svg>
            </span>
            <span class="wonder-bar-group__wins">${wonder.wins} / ${wonder.gamesPlayed}</span>
          </div>
        `;
      })
      .join("");

    return `
      <section
        aria-labelledby="wonder-stats-title"
        class="panel wonder-panel"
      >
        <div class="panel__content">
          <div class="panel-heading">
            <h2 class="panel__title" id="wonder-stats-title">Win rate by wonder</h2>
          </div>
          <div class="wonder-chart-scroll">
            <div class="wonder-chart">
              <div aria-hidden="true" class="wonder-chart__grid">
                <span></span>
                <span></span>
                <span></span>
              </div>
              <div aria-label="Win rate by wonder board" class="wonder-chart__bars" role="list">
                ${wonderBars}
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderBestResult() {
    const wonderBoardMatch = bestScore.wonderBoard
      ? bestScore.wonderBoard.match(/^(.*) (Day|Night)$/)
      : null;
    const wonderBoard = wonderBoardMatch
      ? `
          <div class="best-score__wonder">
            <span class="best-score__wonder-name">${escapeHtml(wonderBoardMatch[1])}</span>
            <svg
              aria-hidden="true"
              class="best-score__wonder-icon"
              focusable="false"
              viewBox="0 0 200 200"
            >
              <use href="#wonder-${wonderBoardMatch[2].toLowerCase()}-icon"></use>
            </svg>
          </div>
        `
      : "";
    const scoreRows = bestScore.categories
      .map(
        (category) => `
          <div class="score-details__row">
            <dt>
              <span class="score-details__label">
                ${renderCategoryIcon(category.name, "score-details__icon", "best-score")}
                <span>${escapeHtml(category.name)}</span>
              </span>
            </dt>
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
            ${wonderBoard}
            <div class="best-score__total">
              <span class="best-score__number">${bestScore.total}</span>
            </div>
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
        ${renderBestResult()}
        ${renderWonderStats()}
        ${renderLastGames()}
      </div>
    </main>
  `;
})();
