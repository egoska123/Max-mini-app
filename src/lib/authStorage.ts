const TOKEN_KEY = "access_token";
const MAX_ID_KEY = "max_id";

/**
 * Сохранить токен в localStorage
 */
export function saveToken(token: string): void {
  localStorage.setItem(TOKEN_KEY, token);
}

/**
 * Получить токен из localStorage
 */
export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

/**
 * Удалить токен из localStorage
 */
export function removeToken(): void {
  localStorage.removeItem(TOKEN_KEY);
}

/**
 * Сохранить max_id в localStorage
 */
export function saveMaxId(maxId: number): void {
  localStorage.setItem(MAX_ID_KEY, maxId.toString());
}

/**
 * Получить max_id из localStorage
 */
export function getMaxId(): number | null {
  const maxId = localStorage.getItem(MAX_ID_KEY);
  return maxId ? parseInt(maxId, 10) : null;
}

