export function printResults({ caught, escaped }) {
  console.log(`\n${'='.repeat(40)}`);
  console.log(`🐻 Итого: поймано ${caught}, уплыло ${escaped}`);
  console.log('='.repeat(40));

  if (caught === 0) {
    console.log('😢 Медведь остался голодным...');
  } else if (caught <= 2) {
    console.log('🤏 Мало, но хоть что-то поймал!');
  } else if (caught <= 5) {
    console.log('👍 Неплохой улов!');
  } else {
    console.log('🎉 Отличная рыбалка! Медведь сыт!');
  }
}

export function printCatch(message) {
  console.log(`✅ ${message}`);
}

export function printEscape(message) {
  console.log(`❌ ${message}`);
}

export function printWelcome() {
  console.log('='.repeat(50));
  console.log('🐻 ДОБРО ПОЖАЛОВАТЬ В ИГРУ "ГОЛОДНЫЙ МЕДВЕДЬ"!');
  console.log('='.repeat(50));
  console.log('Медведь голоден и отправляется на рыбалку...');
}