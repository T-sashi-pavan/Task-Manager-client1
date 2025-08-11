import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useAuth } from './AuthContext';
import { apiService, Task } from '../services/apiService';
import { alarmService } from '../services/alarmService';

interface TaskContextType {
  tasks: Task[];
  addTask: (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt' | 'userId' | 'timeTracked' | 'status'>) => Promise<void>;
  updateTask: (id: string, updates: Partial<Task>) => Promise<void>;
  updateTaskStatus: (id: string, status: 'todo' | 'in-progress' | 'done') => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
  getTasksByStatus: (status: string) => Task[];
  refreshTasks: () => Promise<void>;
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

export const useTask = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTask must be used within TaskProvider');
  }
  return context;
};

interface TaskProviderProps {
  children: ReactNode;
}

export const TaskProvider: React.FC<TaskProviderProps> = ({ children }) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const { user } = useAuth();

  const refreshTasks = async () => {
    if (user) {
      try {
        const userTasks = await apiService.getTasks();
        setTasks(userTasks);
      } catch (error) {
        console.error('Error refreshing tasks:', error);
      }
    }
  };

  useEffect(() => {
    refreshTasks();
  }, [user]);

  // Alarm monitoring effect
  useEffect(() => {
    if (user && tasks.length > 0) {
      // Start alarm monitoring when user is logged in and has tasks
      alarmService.startMonitoring(async () => {
        return tasks;
      });

      // Request notification permission
      alarmService.requestNotificationPermission();

      // Cleanup when component unmounts or user changes
      return () => {
        alarmService.stopMonitoring();
      };
    }
  }, [user, tasks]);

  const addTask = async (taskData: Omit<Task, 'id' | 'createdAt' | 'updatedAt' | 'userId' | 'timeTracked' | 'status'>) => {
    if (!user) return;

    try {
      const newTask = await apiService.createTask(taskData);
      setTasks(prev => [...prev, newTask]);
    } catch (error) {
      console.error('Error adding task:', error);
    }
  };

  const updateTaskStatus = async (id: string, status: 'todo' | 'in-progress' | 'done') => {
    if (!user) return;

    try {
      const updatedTask = await apiService.updateTaskStatus(id, status);
      setTasks(prev => prev.map(task => 
        task.id === id ? updatedTask : task
      ));
    } catch (error) {
      console.error('Error updating task status:', error);
    }
  };

  const updateTask = async (id: string, updates: Partial<Task>) => {
    if (!user) return;

    try {
      const updatedTask = await apiService.updateTask(id, updates);
      setTasks(prev => prev.map(task => 
        task.id === id ? updatedTask : task
      ));
    } catch (error) {
      console.error('Error updating task:', error);
    }
  };

  const deleteTask = async (id: string) => {
    if (!user) return;

    try {
      await apiService.deleteTask(id);
      setTasks(prev => prev.filter(task => task.id !== id));
    } catch (error) {
      console.error('Error deleting task:', error);
    }
  };

  const getTasksByStatus = (status: string) => {
    return tasks.filter(task => task.status === status);
  };

  return (
    <TaskContext.Provider value={{
      tasks,
      addTask,
      updateTask,
      updateTaskStatus,
      deleteTask,
      getTasksByStatus,
      refreshTasks
    }}>
      {children}
    </TaskContext.Provider>
  );
};