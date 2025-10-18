import { create } from "zustand";

const useUserStore = create((set) => ({
  username: "",
  setUsername: (newName) => set({ username: newName }),
}));

export default useUserStore;
