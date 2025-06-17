import { INotification, NOTIFICATION_API } from 'src/types/notification';
import awsAxios from 'src/utils/aws-axios';
import { create } from 'zustand';

interface NotificationStore {
  notifications: INotification[];
  fetchNotifications: () => Promise<void>;
}

export const useNotificationStore = create<NotificationStore>((set) => ({
  notifications: [],
  fetchNotifications: async () => {
    try {
      const { data: response } = await awsAxios.get(NOTIFICATION_API);
      const notifications = response.notifications as INotification[];

      set({ notifications: notifications });
    } catch (error) {
      console.error('Error fetching notifications:', error);
    }
  },
}));
