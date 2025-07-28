export const NOTIFICATION_API = '/notifications' as const;

export type INotificationType =
  | 'FORM_SUBMISSION'
  | 'FORM_STATUS_CHANGE'
  | 'PREREQUISITE_MET'
  | 'AUTO_APPROVAL'
  | 'PHASE_COMPLETE'
  | 'TICKET_ASSIGNED'
  | 'TICKET_STATUS_CHANGE'
  | 'GENERAL';

export type INotificationPriority = 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';

export type IActionType = 
  | 'REVIEW_FORM'
  | 'UPDATE_FORM'
  | 'SUBMIT_FORM'
  | 'UPDATE_TICKET';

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
  actionType: IActionType | null;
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
  notifications: INotification[];
  pagination: INotificationPagination;
}

export interface INotificationCountsResponse {
  total: number;
  unread: number;
  actionable: number;
}

export interface IMarkReadResponse {
  success: boolean;
  message: string;
}

export interface IDeleteNotificationResponse {
  success: boolean;
  message: string;
}

export interface INotificationFilters {
  limit?: number;
  offset?: number;
  unreadOnly?: boolean;
  type?: INotificationType;
  priority?: INotificationPriority;
}
