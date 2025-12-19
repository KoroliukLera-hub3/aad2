// scripts/generate-assets.js
const fs = require('fs');
const path = require('path');

// === КОНФИГУРАЦИЯ ===
const PUBLIC_DIR = path.join(process.cwd(), 'public', 'images');
const STYLE_SUFFIX = "cinematic lighting, photorealistic, 8k, highly detailed, dramatic atmosphere, shot on 35mm lens, depth of field, architectural digest style, --nologo";

// Карта ассетов: [Category] -> [Key] -> { prompt, width, height }
const ASSETS = {
  hero: {
    main: { p: "view from luxury airplane window looking out at snowy mountain peaks above clouds, golden hour sunrise, condensation on glass, premium travel mood", w: 1920, h: 1200 },
    video: { p: "cinematic aerial view of turquoise ocean waves crashing on white sand beach, maldives, drone shot, 8k, tropical paradise", w: 1920, h: 1080 },
    cta: { p: "silhouette of a commercial plane flying against a dramatic purple and orange sunset sky, vast horizon, sense of freedom and adventure", w: 1920, h: 1000 },
  },
  destinations: {
    paris: { p: "Paris street cafe at sunset, Eiffel tower in background, bokeh lights, autumn leaves, romantic atmosphere, cobblestone street, cozy", w: 800, h: 1200 },
    tokyo: { p: "futuristic Tokyo cyberpunk street at night, neon signs reflecting in rain puddles, blade runner vibe, bustling crowd, vivid colors", w: 800, h: 1200 },
    newYork: { p: "New York City Times Square aerial view at dusk, motion blur of yellow taxis, cinematic lighting, towering screens, volumetric fog", w: 800, h: 1200 },
    dubai: { p: "Dubai skyline futuristic architecture Burj Khalifa piercing through clouds, golden sunset, luxury lifestyle, desert oasis vibe", w: 800, h: 1200 },
    london: { p: "London Big Ben and Westminster Bridge in foggy morning, red double decker bus, moody cinematic lighting, classic british vibe", w: 800, h: 1200 },
    maldives: { p: "luxury overwater bungalow maldives, infinity pool, turquoise clear water, white sand, sunny day, tropical paradise resort", w: 800, h: 1200 },
    bali: { p: "Bali rice terraces ubud morning mist, palm trees, sun rays breaking through, serene nature, tropical jungle, peaceful", w: 800, h: 1200 },
    santorini: { p: "Santorini Greece white architecture blue domes overlooking sea at sunset, bougainvillea flowers, warm golden light, mediterranean", w: 800, h: 1200 },
  },
  blog: {
    travel: { p: "traveler looking at map in ancient ruins, backpacker, adventure mood, sun rays, indiana jones vibe, exploration", w: 800, h: 600 },
    luxury: { p: "first class airplane cabin interior, beige leather seats, glass of champagne, luxury travel, warm ambient lighting, 8k resolution", w: 800, h: 600 },
    adventure: { p: "hiker standing on mountain edge looking at vast valley, epic scale, adventure, foggy mountains, dramatic sky, inspirational", w: 800, h: 600 },
    budget: { p: "colorful street food market in asia, steam rising, vibrant colors, delicious food close up, night market, authentic culture", w: 800, h: 600 },
    family: { p: "happy family running on beach at sunset, laughing parents and kids, silhouette, warm lighting, emotional connection, vacation", w: 800, h: 600 },
    business: { p: "businessman in suit walking in modern airport terminal, glass walls, airplanes outside, confident, cinematic, corporate travel", w: 800, h: 600 },
  },
  avatars: {
    male1: { p: "professional headshot portrait of a handsome young man, beard, smile, studio lighting, blurred background, friendly", w: 200, h: 200 },
    female1: { p: "professional headshot portrait of a confident young woman, warm smile, natural makeup, soft lighting, business casual", w: 200, h: 200 },
    male2: { p: "portrait of a middle aged man business traveler, glasses, sophisticated, airport background blurred, suit", w: 200, h: 200 },
    female2: { p: "portrait of a creative woman traveler, hat, wind in hair, outdoor lighting, adventurous look, smiling", w: 200, h: 200 },
    male3: { p: "portrait of an older wise man, friendly smile, cinematic lighting, dark background, distinguished look", w: 200, h: 200 },
  },
  airlines: {
    emiratesLogo: { p: "minimalist airline logo design, golden arabic calligraphy style, red background, vector style", w: 200, h: 100 },
    lufthansaLogo: { p: "minimalist airline logo design, crane bird symbol, dark blue background, vector style", w: 200, h: 100 },
    singaporeLogo: { p: "minimalist airline logo design, golden bird, navy blue background, luxury feel", w: 200, h: 100 },
  },
  features: {
    bestPrice: { p: "stack of gold coins and airplane ticket, luxury concept, dark background, cinematic lighting, financial success", w: 400, h: 300 },
    support: { p: "friendly customer support agent with headset smiling, futuristic office background, bokeh, helpful service", w: 400, h: 300 },
    flexibility: { p: "yoga pose on mountain top, silhouette, sunset, concept of flexibility and freedom, peace", w: 400, h: 300 },
  },
  about: {
    team: { p: "diverse team of professionals brainstorming in modern glass office, laughing, pointing at whiteboard, bright natural light, startup vibe", w: 800, h: 1000 },
  },
};

// === УТИЛИТЫ ===

// Функция задержки
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Скачивание с повторными попытками
async function downloadImage(url, filepath, retries = 3) {
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    const buffer = await response.arrayBuffer();
    fs.writeFileSync(filepath, Buffer.from(buffer));
  } catch (error) {
    if (retries > 0) {
      console.log(`   ⚠️ Error downloading. Retrying in 2s... (${retries} left)`);
      await delay(2000);
      return downloadImage(url, filepath, retries - 1);
    } else {
      throw error;
    }
  }
}

// === MAIN ===

async function generateAll() {
  console.log("🚀 Starting asset generation with Pollinations.AI...");
  
  // Убедимся, что папка существует
  if (!fs.existsSync(PUBLIC_DIR)) {
    fs.mkdirSync(PUBLIC_DIR, { recursive: true });
  }

  let total = 0;
  let success = 0;
  let skipped = 0;
  let failed = 0;

  for (const [category, items] of Object.entries(ASSETS)) {
    console.log(`\n📂 Processing category: \x1b[36m${category}\x1b[0m`);
    
    for (const [name, config] of Object.entries(items)) {
      total++;
      const fileName = `${category}-${name}.jpg`;
      const filePath = path.join(PUBLIC_DIR, fileName);
      
      // Если файл есть, пропускаем (чтобы не тратить время)
      // Если хотите обновить картинки - удалите папку public/images вручную
      if (fs.existsSync(filePath)) {
        console.log(`  ⏭️  ${fileName} already exists.`);
        skipped++;
        continue;
      }

      const prompt = encodeURIComponent(`${config.p}, ${STYLE_SUFFIX}`);
      // Seed нужен, чтобы при повторном запуске (если удалите файл) картинка была другой
      const seed = Math.floor(Math.random() * 100000);
      const url = `https://image.pollinations.ai/prompt/${prompt}?width=${config.w}&height=${config.h}&nologo=true&seed=${seed}`;

      process.stdout.write(`  ⬇️  Downloading ${fileName}... `);
      
      try {
        await downloadImage(url, filePath);
        console.log("\x1b[32m✅ Done\x1b[0m");
        success++;
        // Небольшая пауза, чтобы быть вежливыми к API
        await delay(500); 
      } catch (error) {
        console.log(`\x1b[31m❌ Failed: ${error.message}\x1b[0m`);
        failed++;
      }
    }
  }
  
  console.log("\n==========================================");
  console.log(`✨ Process finished!`);
  console.log(`   Total: ${total}`);
  console.log(`   ✅ Generated: ${success}`);
  console.log(`   ⏭️  Skipped: ${skipped}`);
  console.log(`   ❌ Failed: ${failed}`);
  console.log(`📂 Images saved to: ${PUBLIC_DIR}`);
}

generateAll();