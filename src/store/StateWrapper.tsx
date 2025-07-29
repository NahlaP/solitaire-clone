'use client';

import { useEffect } from 'react';
import { useUserStore } from './useUserStore';
import { useAuthContext } from 'src/auth/hooks';
import awsAxios from 'src/utils/aws-axios';
import { IUserList, USERAPI } from 'src/types/official/user';
import { User } from 'src/sections/user-main/view/user-list';
import { useCategoryStore } from './useCategories';
import { useCompaniesStore } from './useCompanies';
import { useFileStore } from './useFileStore';
import { useNotificationStore } from './useNotificationStore';

const StateWrapper: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => {
  const { user } = useAuthContext();
  const { setUser } = useUserStore();
  const { fetchCategories } = useCategoryStore();
  const { fetchComapanies } = useCompaniesStore();
  const { fetchFiles, fetchFileTypes } = useFileStore();
  const { fetchNotifications, fetchCounts } = useNotificationStore();

  const fetchUser = async () => {
    try {
      const { data } = await awsAxios.get(USERAPI);

      const response = data as IUserList[];

      if (Array.isArray(response)) {
        const userList = response.map((item) => ({
          id: item.PK,
          firstName: item.firstName,
          lastName: item.lastName,
          email: item.email,
          role: item.role as User['role'],
        }));

        setUser(userList);
      }
    } catch (err) {
      console.error('Error fetching user data:', err);
    }
  };

  useEffect(() => {
    if (user?.userId) {
      fetchNotifications(user.userId);
      fetchCounts(user.userId);
      fetchUser();
      fetchCategories();
      fetchComapanies();
      fetchFiles();
      fetchFileTypes();
    } else {
      setUser([]);
    }
  }, [user]);

  return <>{children}</>;
};

export default StateWrapper;
