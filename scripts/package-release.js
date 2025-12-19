const fs = require('fs');
const path = require('path');

// Настройки
const PROJECT_ROOT = process.cwd();
const BUILD_DIR = path.join(PROJECT_ROOT, '.next');
const STANDALONE_DIR = path.join(BUILD_DIR, 'standalone');
const STATIC_DIR = path.join(BUILD_DIR, 'static');
const PUBLIC_DIR = path.join(PROJECT_ROOT, 'public');
const OUTPUT_DIR = path.join(PROJECT_ROOT, 'release');

async function packageApp() {
  console.log('📦 Начинаем упаковку...');

  // 1. Проверка наличия server.js в исходной сборке
  const sourceServerJs = path.join(STANDALONE_DIR, 'server.js');
  if (!fs.existsSync(sourceServerJs)) {
    console.error('❌ КРИТИЧЕСКАЯ ОШИБКА: Файл server.js не найден в .next/standalone!');
    console.error('   Вероятно, pnpm build не выполнился с опцией output: "standalone".');
    console.error('   Пожалуйста, удалите папку .next и запустите pnpm build заново.');
    process.exit(1);
  }

  // 2. Очистка
  if (fs.existsSync(OUTPUT_DIR)) {
    fs.rmSync(OUTPUT_DIR, { recursive: true, force: true });
  }
  fs.mkdirSync(OUTPUT_DIR);

  try {
    // 3. Копирование базы standalone
    console.log('📄 Копирование серверных файлов...');
    fs.cpSync(STANDALONE_DIR, OUTPUT_DIR, { recursive: true });

    // 4. Копирование статики
    console.log('🎨 Копирование статики (.next/static)...');
    const targetStatic = path.join(OUTPUT_DIR, '.next', 'static');
    fs.mkdirSync(path.dirname(targetStatic), { recursive: true });
    fs.cpSync(STATIC_DIR, targetStatic, { recursive: true });

    // 5. Копирование public
    console.log('🖼️  Копирование public...');
    const targetPublic = path.join(OUTPUT_DIR, 'public');
    fs.cpSync(PUBLIC_DIR, targetPublic, { recursive: true });

    // 6. Проверка результата
    if (!fs.existsSync(path.join(OUTPUT_DIR, 'server.js'))) {
      throw new Error('Файл server.js не скопировался в папку release!');
    }

    console.log('\n✅ Успешно! Файл server.js на месте.');
    console.log(`👉 Чтобы проверить: cd release; node server.js`);

  } catch (error) {
    console.error('❌ Ошибка:', error);
    process.exit(1);
  }
}

packageApp();