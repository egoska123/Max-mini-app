import type { UserRole } from "@/components/shared/BottomNavigation/BottomNavigation";
import { useUserRoleQuery } from "@/hooks/queries";
import { getMaxId } from "@/constants/maxId";

/**
 * Преобразует роль пользователя из API в тип для навигации
 * Поддерживает 3 роли: admin, student, teacher
 */
export function transformRoleToUserRole(role: string): UserRole {
  const roleLower = role.toLowerCase();
  
  // Проверяем роль администратора
  if (
    roleLower.includes("админ") ||
    roleLower.includes("admin") ||
    roleLower === "администратор" ||
    roleLower === "administrator"
  ) {
    return "admin";
  }

  // Проверяем роль студента
  if (
    roleLower.includes("студент") ||
    roleLower.includes("student") ||
    roleLower === "студент"
  ) {
    return "student";
  }

  // Проверяем роль преподавателя (staff)
  if (
    roleLower === "staff" ||
    roleLower.includes("преподаватель") ||
    roleLower.includes("teacher")
  ) {
    return "teacher";
  }

  // По умолчанию преподаватель
  return "teacher";
}

/**
 * Хук для получения роли пользователя через API
 */
export function useUserRole(): UserRole {
  // Получаем max_id из MAX Bridge или используем значение по умолчанию
  const maxId = getMaxId();
  
  const { data: roleData } = useUserRoleQuery(maxId);
  
  if (!roleData) {
    return "teacher"; // По умолчанию преподаватель
  }

  return transformRoleToUserRole(roleData.role);
}

/**
 * Хук для получения полных данных роли пользователя через API
 */
export function useUserRoleData() {
  // Получаем max_id из MAX Bridge или используем значение по умолчанию
  const maxId = getMaxId();
  
  return useUserRoleQuery(maxId);
}

