import OpenGameSDK from '@playdotfun/game-sdk';

// create SDK instance with default UI widget enabled
const ogp = new OpenGameSDK({
  ui: {
    usePointsWidget: true
  }
});

// initialize with your game ID (replace placeholder with real value)
await ogp.init({
  gameId: "YOUR_GAME_ID"
});

// optional: log some events for debugging
ogp.on('OnReady', () => console.log('SDK ready'));
ogp.on('LoginSuccess', () => console.log('player logged in'));
ogp.on('SavePointsSuccess', () => console.log('points saved'));

const btn = document.getElementById("btn");

btn.addEventListener("click", async () => {
  // add points during gameplay
  await ogp.addPoints(10);
  console.log("Added 10 points");
});

// example function to end a round and commit points
export async function finishRound() {
  try {
    await ogp.endGame();
    console.log('Round ended, points flushed');
  } catch (err) {
    console.error('Failed to end game:', err);
  }
}

// convenience login call if manual login is needed
export function login() {
  ogp.login();
}
