import { create } from "zustand";
import api from "../api/axios";

export const useTaskStore = create((set) => ({
  tasks: [],
  loading: false,
  fetchTasks: async () => {
    set({ loading: true });
    const res = await api.get("/tasks");
    set({ tasks: res.data, loading: false });
  },
  addTask: async (data) => {
    const res = await api.post("/tasks", data);
    set((state) => ({ tasks: [...state.tasks, res.data] }));
  },
  deleteTask: async (id) => {
    await api.delete(`/tasks/${id}`);
    set((state) => ({ tasks: state.tasks.filter((t) => t._id !== id) }));
  },
}));
