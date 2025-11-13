import type { LibraryAccess } from "@/api/library";

/**
 * Преобразует данные доступа к библиотеке из API в формат для отображения
 */
export function transformLibraryAccessForPage(apiData: LibraryAccess) {
  // Разбиваем instructions на строки, если они разделены переносами
  // Или извлекаем ссылки из instructions, если они там есть
  const instructionsLines = apiData.instructions
    ? apiData.instructions.split("\n").filter((line) => line.trim())
    : [];

  // Пытаемся найти ссылки в instructions
  const urlRegex = /(https?:\/\/[^\s]+)/g;
  const libraries: string[] = [];
  
  // Добавляем portal_url, если он есть
  if (apiData.portal_url) {
    libraries.push(apiData.portal_url);
  }

  // Ищем ссылки в instructions
  instructionsLines.forEach((line) => {
    const matches = line.match(urlRegex);
    if (matches) {
      libraries.push(...matches);
    }
  });

  return {
    login: apiData.login || "",
    password: apiData.password || "",
    portalUrl: apiData.portal_url || "",
    instructions: apiData.instructions || "",
    libraries: libraries.length > 0 ? libraries : [],
  };
}

