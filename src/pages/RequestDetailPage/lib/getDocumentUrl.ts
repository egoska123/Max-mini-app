/**
 * Формирует полный URL для документа
 */
export function getDocumentUrl(fileUrl: string): string {
  const baseUrl = import.meta.env.VITE_API_BASE_URL || "";
  
  // Если URL начинается с /static/, формируем полный URL без /api/v1
  if (fileUrl.startsWith("/static/")) {
    const baseUrlWithoutApi = baseUrl.replace(/\/api\/v1$/, "");
    return `${baseUrlWithoutApi}${fileUrl}`;
  }
  
  // Если это полный URL, возвращаем как есть
  if (fileUrl.startsWith("http://") || fileUrl.startsWith("https://")) {
    return fileUrl;
  }
  
  // Иначе добавляем к baseURL
  return `${baseUrl}${fileUrl}`;
}

