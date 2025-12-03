import { create } from 'zustand';

interface UserState {
  name: String;
  id: number;
}

export const useCounterStore = create<UserState>((set) => ({
  count: 0,
  decrease: () => set((state) => ({ count: state.count - 1 })),
  increase: () => set((state) => ({ count: state.count + 1 })),
  reset: () => set({ count: 0 }),
}));
