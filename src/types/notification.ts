export const NOTIFICATION_API = '/notifications' as const;

export type INotificationType =
  | 'FORM_SUBMISSION'
  | 'FORM_STATUS_CHANGE'
  | 'TICKET_ASSIGNED'
  | 'GENERAL';

export type INotificationPriority = 'LOW' | 'MEDIUM' | 'HIGH';

export interface INotificationActionData {
  unitId?: string;
  formId?: number;
  requiredAction?: string;
  ticketId?: string;
  [key: string]: any;
}

export interface INotificationStatusChange {
  from: number;
  to: number;
}

export interface INotificationMetadata {
  triggeredBy: string;
  triggeredByName: string;
  relatedEntity: string;
  formPhase?: string;
  statusChange?: INotificationStatusChange;
  unitId?: string;
  unitNumber?: string;
  [key: string]: any;
}

export interface INotification {
  notificationId: string;
  userId: string;
  type: INotificationType;
  title: string;
  message: string;
  isRead: boolean;
  isActionable: boolean;
  actionType: string | null;
  actionData: INotificationActionData | null;
  priority: INotificationPriority;
  createdAt: string;
  readAt: string | null;
  expiresAt: string | null;
  metadata: INotificationMetadata;
}

export interface INotificationPagination {
  total: number;
  limit: number;
  offset: number;
  hasMore: boolean;
}

export interface INotificationResponse {
  notifications: Notification[];
  pagination: INotificationPagination;
}
