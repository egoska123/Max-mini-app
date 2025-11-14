import type { UserProfile } from "@/api/users";
import type { ProfileData } from "../types";
import avatar from "@/assets/images/event-heart.jpg";

/**
 * Преобразует данные профиля из API в формат для отображения
 */
export function transformProfileForPage(apiProfile: UserProfile): ProfileData {
  // Разбиваем course_faculty_group на отдельные части
  // Формат может быть разным, поэтому делаем безопасное разбиение
  const parts = apiProfile.course_faculty_group
    ? apiProfile.course_faculty_group.split(",").map((p) => p.trim())
    : [];

  const course = parts[0] || "";
  const faculty = parts[1] || "";
  const group = parts[2] || "";

  // Формируем должность для преподавателя (kafedra)
  const position = apiProfile.kafedra || null;

  return {
    fullName: apiProfile.full_name,
    course,
    faculty,
    group,
    placeOfStudy: apiProfile.place_of_study || "",
    studentId: apiProfile.student_card || "",
    role: apiProfile.role || "",
    avatarUrl: avatar, // Используем дефолтный аватар
    // Поля для преподавателя
    position: position || undefined,
    placeOfWork: apiProfile.place_of_work || undefined,
    tabNumber: apiProfile.tab_number || undefined,
  };
}

