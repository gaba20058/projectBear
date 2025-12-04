const FISH_TYPES = ['карп', 'щука', 'окунь', 'лещ', 'сом', 'налим'];

function getRandomDelay() {
  return Math.floor(Math.random() * 4000) + 1000;
}

function shouldCatch() {
  return Math.random() < 0.7;
}

function getRandomFishType() {
  const index = Math.floor(Math.random() * FISH_TYPES.length);
  return FISH_TYPES[index];
}

export default function spawnFish(count) {
  const fishPromises = [];

  for (let i = 0; i < count; i++) {
    const fishPromise = new Promise((resolve, reject) => {
      const delay = getRandomDelay();
      const fishType = getRandomFishType();

      setTimeout(() => {
        if (shouldCatch()) {
          resolve(`Поймал ${fishType}!`);
        } else {
          reject(`${fishType} уплыл...`);
        }
      }, delay);
    });

    fishPromises.push(fishPromise);
  }

  return fishPromises;
}

export { getRandomDelay, shouldCatch, getRandomFishType };