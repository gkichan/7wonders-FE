# 7 Wonders statistics dashboard

A static dashboard built with browser-native JavaScript, HTML, and CSS. It has
no Node.js, package manager, framework, or build step. Edit the game results in
`src/data.js`; dashboard statistics are calculated in `src/dashboard-data.js`.

## Run locally

Open `index.html` directly in a browser. The page makes no external requests.

Each player row in `src/data.js` stores the player name and score categories.
New rows can add an optional ninth value for the wonder board, such as
`WonderBoard.Babylon.Day` or `WonderBoard.Babylon.Night`. Existing eight-value
rows remain valid; wonder-board statistics are not included yet.

