import { create } from 'zustand';

const useTaskStore = create((set) => ({
  tasks: [],
  addTask: (task) => set((state) => ({ tasks: [...state.tasks, { ...task, id: Date.now(), completed: false }] })),
  toggleComplete: (id) => set((state) => ({
    tasks: state.tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
  })),
  bulkComplete: (ids) => set((state) => ({
    tasks: state.tasks.map((t) => (ids.includes(t.id) ? { ...t, completed: true } : t)),
  })),
  editTask: (id, updated) => set((state) => ({
    tasks: state.tasks.map((t) => (t.id === id ? { ...t, ...updated } : t)),
  })),
  deleteTask: (id) => set((state) => ({ tasks: state.tasks.filter((t) => t.id !== id) })),
  bulkDelete: (ids) => set((state) => ({ tasks: state.tasks.filter((t) => !ids.includes(t.id)) })),
}));

export default useTaskStore;