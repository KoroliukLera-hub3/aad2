import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// ... существующий код ...

export function getGenImage(prompt: string, width = 1200, height = 800) {
  // Добавляем "магические" слова для улучшения качества каждого запроса
  const enhancedPrompt = `${prompt}, cinematic lighting, photorealistic, 8k, highly detailed, dramatic atmosphere, shot on 35mm lens, depth of field, architectural digest style, --nologo`;
  
  const encodedPrompt = encodeURIComponent(enhancedPrompt);
  return `https://image.pollinations.ai/prompt/${encodedPrompt}?width=${width}&height=${height}&nologo=true&seed=${Math.floor(Math.random() * 1000)}`;
}
