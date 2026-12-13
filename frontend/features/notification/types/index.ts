export type NotificationType = "STUDENT_ENROLLED" | "STUDENTS_PROMOTED" | "TERM_STARTED" | "GENERAL";

export interface NotificationResponse {
  id: number;
  type: NotificationType;
  title: string;
  message: string;
  linkUrl?: string;
  read: boolean;
  createdAt: string;
}
