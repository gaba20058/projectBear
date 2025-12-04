import spawnFish from './fish.js';

export const DIFFICULTY = {
  EASY: { name: 'лёгкий', fish: 3 },
  MEDIUM: { name: 'средний', fish: 5 },
  HARD: { name: 'сложный', fish: 10 },
};

export async function catchFish(count) {
  const fishes = spawnFish(count);

  const results = await Promise.allSettled(fishes);

  let caught = 0;
  let escaped = 0;

  results.forEach((result) => {
    if (result.status === 'fulfilled') {
      caught++;
    } else {
      escaped++;
    }
  });

  return { caught, escaped };
}

export async function startFishing(count) {
  console.log('🐻 Медведь начинает рыбалку...');
  console.log(`🎣 Запущено ${count} попыток ловли рыбы\n`);

  const result = await catchFish(count);

  console.log(`\n${'='.repeat(40)}`);
  console.log(`🐻 Итого: поймано ${result.caught}, уплыло ${result.escaped}`);
  console.log('='.repeat(40));

  return result;
}

export async function watchFishing(count) {
  console.log('🐻 Медведь начинает рыбалку с наблюдением...');
  console.log(`🎣 Запущено ${count} попыток ловли рыбы\n`);

  const fishes = spawnFish(count);
  let caught = 0;
  let escaped = 0;

  const results = await Promise.allSettled(fishes.map(async (fishPromise, index) => {
    try {
      const result = await fishPromise;
      console.log(`✅ ${result}`);
      return { success: true };
    } catch (error) {
      console.log(`❌ ${error}`);
      return { success: false };
    }
  }));

  results.forEach((result) => {
    if (result.status === 'fulfilled') {
      if (result.value.success) {
        caught++;
      } else {
        escaped++;
      }
    }
  });

  console.log('\n🐻 Итоги рыбалки в реальном времени:');
  console.log('='.repeat(40));
  console.log(`🐻 Итого: поймано ${caught}, уплыло ${escaped}`);
  console.log('='.repeat(40));

  return { caught, escaped };
}

export function chooseDifficulty() {
  const args = process.argv.slice(2);

  if (args.length > 0) {
    const level = args[0].toUpperCase();
    if (DIFFICULTY[level]) {
      return DIFFICULTY[level];
    }
  }

  console.log('Используется средний уровень сложности (5 рыб)');
  console.log('Для выбора уровня запустите: node index.js [easy|medium|hard]');
  return DIFFICULTY.MEDIUM;
}