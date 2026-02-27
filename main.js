import OpenGameSDK from '@playdotfun/game-sdk';

const ogp = new OpenGameSDK({
  ui: {
    usePointsWidget: true
  }
});

await ogp.init({
  gameId: "YOUR_GAME_ID"
});

const btn = document.getElementById("btn");

btn.addEventListener("click", async () => {
  await ogp.addPoints(10);
  console.log("Added 10 points");
});