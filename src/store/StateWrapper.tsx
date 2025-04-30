"use client";

import { useEffect } from "react";
import { useUserStore } from "./useUserStore";
import { useAuthContext } from "src/auth/hooks";
import awsAxios from "src/utils/aws-axios";
import { IUserList, USERAPI } from "src/types/official/user";
import { User } from "src/sections/user-main/view/user-list";

const StateWrapper:React.FC<{
  children: React.ReactNode;
}> = ({ children }) => {

  const { user } = useAuthContext();
  const { setUser } = useUserStore();

  const fetchUser = async () => {
    try {

      const { data } = await awsAxios.get(USERAPI);

      const response = data as IUserList[];

      if (Array.isArray(response)) {

        const userList = response.map((item) => ({
          id: item.PK,
          firstName: item.GSI1SK.split('#')[1],
          lastName: item.GSI1SK.split('#')[2],
          email: item.GSI1SK.split('#')[3],
          role: item.GSI1SK.split('#')[0] as User['role'],
        }));

        setUser(userList);
      }

    } catch (err) {
      console.error("Error fetching user data:", err);
    }
  }

  useEffect(() => {
    if (user) {
      fetchUser();
    } else {
      setUser([]);
    }
  }, [user]);

  return (
    <>{children}</>
  );
}

export default StateWrapper;