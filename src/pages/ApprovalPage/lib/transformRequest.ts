import type { ApprovalRequest as ApiApprovalRequest } from "@/api/requests";
import type { RequestStatus } from "@/components/widgets/RequestCard";
import { formatDate } from "@/lib/formatDate";

/**
 * Маппинг статусов из API в статусы для RequestCard
 */
const STATUS_MAP: Record<string, RequestStatus> = {
  pending: "pending",
  approved: "approved",
  rejected: "rejected",
} as const;

/**
 * Маппинг типов заявок на человекочитаемые названия
 */
const REQUEST_TYPE_MAP: Record<string, string> = {
  student_certificate: "Справка об обучении",
  academic_leave: "Академический отпуск",
  transfer: "Заявка на перевод",
} as const;

/**
 * Преобразует данные заявки из API в формат для отображения в RequestCard
 */
export function transformRequestForCard(
  apiRequest: ApiApprovalRequest
): {
  id: string;
  requestNumber: string;
  date: string;
  status: RequestStatus;
  description: string;
} {
  // Преобразуем id в строку для requestNumber
  const requestNumber = apiRequest.id.toString();

  // Форматируем дату в формат "дата DD.MM.YY"
  const date = new Date(apiRequest.created_at);
  const day = date.getDate().toString().padStart(2, "0");
  const month = (date.getMonth() + 1).toString().padStart(2, "0");
  const year = date.getFullYear().toString().slice(-2);
  const formattedDate = `дата ${day}.${month}.${year}`;

  // Маппим статус из API в статус для RequestCard
  const status: RequestStatus =
    STATUS_MAP[apiRequest.status.toLowerCase()] || "pending";

  // Формируем описание из типа заявки и контента
  const requestTypeLabel =
    REQUEST_TYPE_MAP[apiRequest.request_type] || apiRequest.request_type;
  const description = apiRequest.content
    ? `${requestTypeLabel}/${apiRequest.content}`
    : requestTypeLabel;

  return {
    id: apiRequest.id.toString(),
    requestNumber,
    date: formattedDate,
    status,
    description,
  };
}

