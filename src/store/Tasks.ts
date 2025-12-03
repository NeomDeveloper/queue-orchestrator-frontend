import { create } from "zustand";
import { api } from "../lib/api";


export interface Task {
  pending: number;
  running: number;
  workers_running: number;
  queue: string;
  ran: number;
}

interface TaskStore {
    tasks: Task[];
    loading: boolean;
    fetchTasks: () => Promise<void>;
    initWorker: (queue: string) => Promise<void>;
    incrementRan: (queue: string) => void;
    restartRan: (queue: string) => void;
}

export const useTaskStore = create<TaskStore>((set) => ({
  tasks: [],
  loading: false,

  fetchTasks: async () => {
    set({ loading: true });
    try {
      const data = await api.get<Task[]>("/tasks");
      set((state) => ({
        tasks: data.map(apiTask => {
          const existing = state.tasks.find(t => t.queue === apiTask.queue);
          return existing
            ? { ...apiTask, ran: existing.ran }   // preserve existing ran
            : apiTask;                            // first load → no previous ran
        })
      }));
    } finally {
      set({ loading: false });
    }
  },

  initWorker: async (queue: string) => {
    await api.post("/execute/" + queue, { queue });
  },

  incrementRan: (queue: string) =>
    {
     // console.log("Incrementing ran for queue:", queue);
      set((state) => ({
        tasks: state.tasks.map((t) =>
          t.queue === queue
            ? { ...t, ran: (t.ran|0) + 1 }
            : t
        )
     }))
  },
  restartRan: (queue: string) =>
    {
     // console.log("Incrementing ran for queue:", queue);
      set((state) => ({
        tasks: state.tasks.map((t) =>
          t.queue === queue
            ? { ...t, ran: 0 }
            : t
        )
     }))
  },
}));
