import eventHeartImage from "@/assets/images/event-heart.jpg";

/**
 * Проверяет, существует ли изображение по указанному пути
 * 
 * @param imagePath - путь к изображению
 * @returns Promise, который резолвится в true, если изображение существует, иначе false
 */
function checkImageExists(imagePath: string): Promise<boolean> {
  return new Promise((resolve) => {
    const img = new Image();
    
    // Устанавливаем таймаут для случаев, когда изображение не загружается
    const timeout = setTimeout(() => {
      resolve(false);
    }, 5000); // 5 секунд таймаут
    
    img.onload = () => {
      clearTimeout(timeout);
      resolve(true);
    };
    
    img.onerror = () => {
      clearTimeout(timeout);
      resolve(false);
    };
    
    img.src = imagePath;
  });
}

/**
 * Проверяет валидность пути к изображению и его существование.
 * Возвращает либо оригинальный путь, либо путь к изображению по умолчанию.
 * 
 * @param imagePath - путь к изображению (может быть строкой, null, undefined или пустой строкой)
 * @returns Promise с валидным путем к изображению
 */
export async function getImageUrl(imagePath: string | null | undefined): Promise<string> {
  // Проверка на null или undefined
  if (imagePath == null) {
    return eventHeartImage;
  }

  // Проверка, что это строка
  if (typeof imagePath !== "string") {
    console.warn(`[getImageUrl] Некорректный тип пути к изображению: ${typeof imagePath}`);
    return eventHeartImage;
  }

  // Проверка на пустую строку или строку только с пробелами
  const trimmedPath = imagePath.trim();
  if (trimmedPath === "") {
    return eventHeartImage;
  }

  // Проверяем существование изображения
  const exists = await checkImageExists(trimmedPath);
  
  if (!exists) {
    console.warn(`[getImageUrl] Изображение не найдено по пути: ${trimmedPath}`);
    return eventHeartImage;
  }

  return trimmedPath;
}

/**
 * Синхронная версия функции для случаев, когда нужна быстрая проверка без загрузки.
 * Проверяет только базовую валидность пути, но не существование файла.
 * Для проверки существования используйте асинхронную версию getImageUrl.
 * 
 * @param imagePath - путь к изображению
 * @returns валидный путь к изображению или дефолтное изображение
 */
export function getImageUrlSync(imagePath: string | null | undefined): string {
  // Проверка на null или undefined
  if (imagePath == null) {
    return eventHeartImage;
  }

  // Проверка, что это строка
  if (typeof imagePath !== "string") {
    console.warn(`[getImageUrlSync] Некорректный тип пути к изображению: ${typeof imagePath}`);
    return eventHeartImage;
  }

  // Проверка на пустую строку или строку только с пробелами
  const trimmedPath = imagePath.trim();
  if (trimmedPath === "") {
    return eventHeartImage;
  }

  return trimmedPath;
}

