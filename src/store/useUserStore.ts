import { create } from 'zustand';
import { User } from 'src/sections/user-main/view/user-list';

interface UserStore {
  user: User[];
  setUser: (user: User[]) => void;
}

export const useUserStore = create<UserStore>((set) => ({
  user: [],
  setUser: (usersList: User[]) => {
    set(() => ({
      user: usersList,
    }));
  }
}));