/**
 * Типы для MAX Bridge API
 * Документация: https://dev.max.ru/docs/webapps/bridge
 */

declare global {
  interface Window {
    WebApp?: {
      initDataUnsafe?: {
        user?: {
          id: number;
          first_name?: string;
          last_name?: string;
          username?: string;
          language_code?: string;
          photo_url?: string;
        };
        query_id?: string;
        auth_date?: number;
        hash?: string;
      };
      version?: string;
      platform?: string;
      ready?: () => void;
      close?: () => void;
    };
  }
}

/**
 * Получить user.id из MAX Bridge
 * @returns user.id или null, если MAX Bridge недоступен
 */
export function getMaxUserId(): number | null {
  if (typeof window === "undefined") {
    return null;
  }

  const webApp = window.WebApp;
  if (!webApp?.initDataUnsafe?.user?.id) {
    console.warn("⚠️ [MAX Bridge] WebApp или user.id недоступен");
    return null;
  }

  const userId = webApp.initDataUnsafe.user.id;
  console.log("✅ [MAX Bridge] Получен user.id:", userId);
  return userId;
}

/**
 * Проверить, доступен ли MAX Bridge
 */
export function isMaxBridgeAvailable(): boolean {
  return typeof window !== "undefined" && !!window.WebApp;
}

/**
 * Инициализировать MAX Bridge (вызвать ready)
 */
export function initMaxBridge(): void {
  if (typeof window === "undefined") {
    return;
  }

  const webApp = window.WebApp;
  if (webApp?.ready) {
    webApp.ready();
    console.log("✅ [MAX Bridge] Приложение готово");
  }
}

