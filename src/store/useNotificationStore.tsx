import { 
  INotification, 
  INotificationCountsResponse,
  INotificationFilters,
  INotificationResponse,
  IMarkReadResponse,
  IDeleteNotificationResponse,
  NOTIFICATION_API 
} from 'src/types/notification';
import awsAxios from 'src/utils/aws-axios';
import { create } from 'zustand';

interface NotificationStore {
  notifications: INotification[];
  counts: INotificationCountsResponse;
  loading: boolean;
  error: string | null;
  fetchNotifications: (userId: string, filters?: INotificationFilters) => Promise<void>;
  fetchCounts: (userId: string) => Promise<void>;
  markAsRead: (userId: string, notificationId: string) => Promise<void>;
  markAllAsRead: (userId: string) => Promise<void>;
  deleteNotification: (userId: string, notificationId: string) => Promise<void>;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useNotificationStore = create<NotificationStore>((set, get) => ({
  notifications: [],
  counts: { total: 0, unread: 0, actionable: 0 },
  loading: false,
  error: null,

  setLoading: (loading: boolean) => set({ loading }),
  setError: (error: string | null) => set({ error }),

  fetchNotifications: async (userId: string, filters?: INotificationFilters) => {
    try {
      set({ loading: true, error: null });
      
      const params = new URLSearchParams();
      params.append('userId', userId);
      if (filters?.limit) params.append('limit', filters.limit.toString());
      if (filters?.offset) params.append('offset', filters.offset.toString());
      if (filters?.unreadOnly) params.append('unreadOnly', 'true');
      if (filters?.type) params.append('type', filters.type);
      if (filters?.priority) params.append('priority', filters.priority);

      const url = `${NOTIFICATION_API}?${params}`;
      const { data: response } = await awsAxios.get(url);
      const notificationResponse = response as INotificationResponse;

      set({ 
        notifications: notificationResponse.notifications,
        loading: false 
      });
    } catch (error) {
      console.error('Error fetching notifications:', error);
      set({ 
        error: error instanceof Error ? error.message : 'Failed to fetch notifications',
        loading: false 
      });
    }
  },

  fetchCounts: async (userId: string) => {
    try {
      const params = new URLSearchParams();
      params.append('userId', userId);
      const { data: response } = await awsAxios.get(`${NOTIFICATION_API}/count?${params}`);
      const counts = response as INotificationCountsResponse;
      set({ counts });
    } catch (error) {
      console.error('Error fetching notification counts:', error);
      set({ 
        error: error instanceof Error ? error.message : 'Failed to fetch notification counts'
      });
    }
  },

  markAsRead: async (userId: string, notificationId: string) => {
    try {
      set({ loading: true, error: null });
      
      const params = new URLSearchParams();
      params.append('userId', userId);
      await awsAxios.put(`${NOTIFICATION_API}/${notificationId}/read?${params}`);
      
      set((state) => ({
        notifications: state.notifications.map((notification) => 
          notification.notificationId === notificationId
            ? { ...notification, isRead: true, readAt: new Date().toISOString() }
            : notification
        ),
        loading: false
      }));

      // Refresh counts after marking as read
      get().fetchCounts(userId);
    } catch (error) {
      console.error('Error marking notification as read:', error);
      set({ 
        error: error instanceof Error ? error.message : 'Failed to mark notification as read',
        loading: false 
      });
    }
  },

  markAllAsRead: async (userId: string) => {
    try {
      set({ loading: true, error: null });
      
      const params = new URLSearchParams();
      params.append('userId', userId);
      await awsAxios.put(`${NOTIFICATION_API}/mark-all-read?${params}`);
      
      set((state) => ({
        notifications: state.notifications.map((notification) => ({
          ...notification,
          isRead: true,
          readAt: new Date().toISOString()
        })),
        loading: false
      }));

      // Refresh counts after marking all as read
      get().fetchCounts(userId);
    } catch (error) {
      console.error('Error marking all notifications as read:', error);
      set({ 
        error: error instanceof Error ? error.message : 'Failed to mark all notifications as read',
        loading: false 
      });
    }
  },

  deleteNotification: async (userId: string, notificationId: string) => {
    try {
      set({ loading: true, error: null });
      
      const params = new URLSearchParams();
      params.append('userId', userId);
      await awsAxios.delete(`${NOTIFICATION_API}/${notificationId}?${params}`);
      
      set((state) => ({
        notifications: state.notifications.filter(
          (notification) => notification.notificationId !== notificationId
        ),
        loading: false
      }));

      // Refresh counts after deletion
      get().fetchCounts(userId);
    } catch (error) {
      console.error('Error deleting notification:', error);
      set({ 
        error: error instanceof Error ? error.message : 'Failed to delete notification',
        loading: false 
      });
    }
  },
}));
