import type { TabItem } from "@/components/shared/Tabs";
import type { Elective } from "./types";

export const TABS: TabItem[] = [
  { label: "Все элективы", value: "all" },
  { label: "Мои элективы", value: "my" },
];

export const ALL_ELECTIVES: Elective[] = [
  {
    id: "1",
    title: "Введение в машинное обучение",
    year: "2024-2025",
    period: "Осенний семестр",
    status: "enroll",
  },
  {
    id: "2",
    title: "Веб-разработка на React",
    year: "2024-2025",
    period: "Осенний семестр",
    status: "available",
    progress: 65,
  },
  {
    id: "3",
    title: "Алгоритмы и структуры данных",
    year: "2023-2024",
    period: "Весенний семестр",
    status: "finished",
  },
  {
    id: "4",
    title: "Базы данных и SQL",
    year: "2024-2025",
    period: "Осенний семестр",
    status: "enroll",
  },
];

export const MY_ELECTIVES: Elective[] = [
  {
    id: "2",
    title: "Веб-разработка на React",
    year: "2024-2025",
    period: "Осенний семестр",
    status: "available",
    progress: 65,
  },
  {
    id: "3",
    title: "Алгоритмы и структуры данных",
    year: "2023-2024",
    period: "Весенний семестр",
    status: "finished",
  },
];

