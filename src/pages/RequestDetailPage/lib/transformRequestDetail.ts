import type { RequestDetail } from "@/api/requests";
import type { RequestDetailData } from "../types";

/**
 * Преобразует данные заявки из API в формат для отображения
 */
export function transformRequestDetailForPage(apiRequest: RequestDetail): RequestDetailData {
  return {
    id: apiRequest.id.toString(),
    requestNumber: apiRequest.id.toString(),
    status: apiRequest.status,
    fullName: apiRequest.author_full_name,
    course: "", // TODO: Получить из дополнительных данных, если доступно
    faculty: "", // TODO: Получить из дополнительных данных, если доступно
    group: "", // TODO: Получить из дополнительных данных, если доступно
    content: apiRequest.content,
    documents: apiRequest.documents || [],
  };
}

