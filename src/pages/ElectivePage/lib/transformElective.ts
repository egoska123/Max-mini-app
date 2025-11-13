import type { Elective as ApiElective } from "@/api/electives";
import type { ElectiveCardStatus } from "@/components/widgets/ElectiveCard";

/**
 * Преобразует данные электива из API в формат для отображения
 */
export function transformElectiveForCard(apiElective: ApiElective): {
  id: string;
  title: string;
  year: string;
  period: string;
  status: ElectiveCardStatus;
  progress?: number;
} {
  // Извлекаем год из created_at
  const year = new Date(apiElective.created_at).getFullYear();
  const yearString = `${year}-${year + 1}`;

  // Используем schedule_info как period, или дефолтное значение
  const period = apiElective.schedule_info || "Семестр";

  // Определяем статус на основе is_registered и is_active
  let status: ElectiveCardStatus = "enroll";
  if (apiElective.is_registered) {
    status = apiElective.is_active === 1 ? "available" : "finished";
  }

  // Вычисляем прогресс на основе количества студентов
  const progress =
    apiElective.max_students > 0
      ? Math.round((apiElective.current_students / apiElective.max_students) * 100)
      : undefined;

  return {
    id: apiElective.id,
    title: apiElective.title,
    year: yearString,
    period,
    status,
    progress,
  };
}

