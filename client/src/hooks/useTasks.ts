import { useEffect, useState } from "react";
import type { Task } from "../types";

const API = "http://localhost:3001/tasks";

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchAll = async () => {
    setLoading(true);
    try {
      const res = await fetch(API);
      const data = await res.json();
      setTasks(data);
    } catch (e) {
      console.error("fetch tasks error", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchAll(); }, []);

  const addTask = async (title: string) => {
    setLoading(true);
    try {
      const res = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, completed: false })
      });
      const newTask = await res.json();
      setTasks(prev => [...prev, newTask]);
    } finally { setLoading(false); }
  };

  const toggleTask = async (task: Task) => {
    setLoading(true);
    try {
      await fetch(`${API}/${task.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completed: !task.completed })
      });
      setTasks(prev => prev.map(t => t.id === task.id ? { ...t, completed: !t.completed } : t));
    } finally { setLoading(false); }
  };

  const editTask = async (id: number, title: string) => {
    setLoading(true);
    try {
      await fetch(`${API}/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title })
      });
      setTasks(prev => prev.map(t => t.id === id ? { ...t, title } : t));
    } finally { setLoading(false); }
  };

  const deleteTask = async (id: number) => {
    setLoading(true);
    try {
      await fetch(`${API}/${id}`, { method: "DELETE" });
      setTasks(prev => prev.filter(t => t.id !== id));
    } finally { setLoading(false); }
  };

  const clearCompleted = async () => {
    setLoading(true);
    try {
      const done = tasks.filter(t => t.completed);
      await Promise.all(done.map(t => fetch(`${API}/${t.id}`, { method: "DELETE" })));
      setTasks(prev => prev.filter(t => !t.completed));
    } finally { setLoading(false); }
  };

  const clearAll = async () => {
    setLoading(true);
    try {
      await Promise.all(tasks.map(t => fetch(`${API}/${t.id}`, { method: "DELETE" })));
      setTasks([]);
    } finally { setLoading(false); }
  };

  return {
    tasks,
    loading,
    addTask,
    toggleTask,
    editTask,
    deleteTask,
    clearCompleted,
    clearAll,
    refresh: fetchAll
  };
}
