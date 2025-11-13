/**
 * Форматирует дату в формате ISO (2025-11-13T10:00:00.317586) 
 * в формат "23 ноября 2025"
 * 
 * @param dateString - строка с датой в формате ISO
 * @returns отформатированная дата в формате "23 ноября 2025"
 */
export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  
  // Проверка на валидность даты
  if (isNaN(date.getTime())) {
    console.warn(`[formatDate] Некорректная дата: ${dateString}`);
    return dateString;
  }
  
  const day = date.getDate();
  const month = date.getMonth();
  const year = date.getFullYear();
  
  // Массив названий месяцев на русском языке
  const months = [
    "января",
    "февраля",
    "марта",
    "апреля",
    "мая",
    "июня",
    "июля",
    "августа",
    "сентября",
    "октября",
    "ноября",
    "декабря",
  ];
  
  return `${day} ${months[month]} ${year}`;
}

/**
 * Форматирует дату и время в формате ISO 
 * в формат "23 ноября 2025, 10:00"
 * 
 * @param dateString - строка с датой в формате ISO
 * @returns отформатированная дата и время
 */
export function formatDateTime(dateString: string): string {
  const date = new Date(dateString);
  
  // Проверка на валидность даты
  if (isNaN(date.getTime())) {
    console.warn(`[formatDateTime] Некорректная дата: ${dateString}`);
    return dateString;
  }
  
  const day = date.getDate();
  const month = date.getMonth();
  const year = date.getFullYear();
  const hours = date.getHours().toString().padStart(2, "0");
  const minutes = date.getMinutes().toString().padStart(2, "0");
  
  // Массив названий месяцев на русском языке
  const months = [
    "января",
    "февраля",
    "марта",
    "апреля",
    "мая",
    "июня",
    "июля",
    "августа",
    "сентября",
    "октября",
    "ноября",
    "декабря",
  ];
  
  return `${day} ${months[month]} ${year}, ${hours}:${minutes}`;
}

