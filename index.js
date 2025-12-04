import { startFishing, watchFishing, chooseDifficulty } from './src/game.js';

async function main() {
  const difficulty = chooseDifficulty();
  console.log(`\nУровень сложности: ${difficulty.name}`);
  console.log(`Количество рыб: ${difficulty.fish}\n`);

  console.log('🎮 Запуск стандартной игры...');
  await startFishing(difficulty.fish);

  console.log(`\n${'='.repeat(50)}`);

  console.log('\n🎮 Запуск игры с наблюдением в реальном времени...');
  await watchFishing(difficulty.fish);

  console.log(`\n${'='.repeat(50)}`);
  console.log('🎯 Игра завершена! Спасибо за игру!');
  console.log('='.repeat(50));
}

main().catch(console.error);