// 默认图片库 - 商业主题的高质量图片
export const defaultImages = [
  'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=600&fit=crop',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&h=600&fit=crop',
  'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&h=600&fit=crop',
  'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=1200&h=600&fit=crop',
  'https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=1200&h=600&fit=crop',
  'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1200&h=600&fit=crop',
  'https://images.unsplash.com/photo-1551288049-beeb-4e5b9abb2bd3?w=1200&h=600&fit=crop',
  'https://images.unsplash.com/photo-1497366216548-375770543f03?w=1200&h=600&fit=crop',
  'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&h=600&fit=crop&q=80',
  'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200&h=600&fit=crop',
];

// 随机获取一张默认图片
export function getRandomDefaultImage(): string {
  const randomIndex = Math.floor(Math.random() * defaultImages.length);
  return defaultImages[randomIndex];
}
