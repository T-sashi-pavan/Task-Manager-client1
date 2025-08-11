import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useAuth } from './AuthContext';
import { useTask } from './TaskContext';
import { apiService, TimeSession } from '../services/apiService';

interface ActiveTimer {
  taskId: string;
  startTime: string;
  elapsed: number;
}

interface TimeContextType {
  sessions: TimeSession[];
  activeTimer: ActiveTimer | null;
  startTimer: (taskId: string) => void;
  pauseTimer: () => void;
  stopTimer: () => void;
  getTotalTimeForTask: (taskId: string) => number;
  getTodaysTotalTime: () => number;
}

const TimeContext = createContext<TimeContextType | undefined>(undefined);

export const useTime = () => {
  const context = useContext(TimeContext);
  if (!context) {
    throw new Error('useTime must be used within TimeProvider');
  }
  return context;
};

interface TimeProviderProps {
  children: ReactNode;
}

export const TimeProvider: React.FC<TimeProviderProps> = ({ children }) => {
  const [sessions, setSessions] = useState<TimeSession[]>([]);
  const [activeTimer, setActiveTimer] = useState<ActiveTimer | null>(null);
  const { user } = useAuth();
  const { updateTask } = useTask();

  const refreshSessions = async () => {
    if (user) {
      try {
        const userSessions = await apiService.getUserSessions(user.id);
        setSessions(userSessions);
      } catch (error) {
        console.error('Error refreshing sessions:', error);
      }
    }
  };

  useEffect(() => {
    refreshSessions();

    if (user) {
      const savedTimer = localStorage.getItem(`activeTimer_${user.id}`);
      if (savedTimer) {
        const timer = JSON.parse(savedTimer);
        setActiveTimer({
          ...timer,
          elapsed: Math.floor((Date.now() - new Date(timer.startTime).getTime()) / 1000)
        });
      }
    }
  }, [user]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (activeTimer && user) {
      localStorage.setItem(`activeTimer_${user.id}`, JSON.stringify(activeTimer));
      
      interval = setInterval(() => {
        setActiveTimer(prev => prev ? {
          ...prev,
          elapsed: Math.floor((Date.now() - new Date(prev.startTime).getTime()) / 1000)
        } : null);
      }, 1000);
    } else if (user) {
      localStorage.removeItem(`activeTimer_${user.id}`);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [activeTimer, user]);

  const startTimer = (taskId: string) => {
    if (activeTimer) {
      stopTimer();
    }

    setActiveTimer({
      taskId,
      startTime: new Date().toISOString(),
      elapsed: 0
    });
  };

  const pauseTimer = () => {
    if (activeTimer && user) {
      // Save the current session
      const duration = activeTimer.elapsed;
      apiService.createSession(
        user.id,
        activeTimer.taskId,
        activeTimer.startTime,
        new Date().toISOString(),
        duration
      ).then(() => {
        refreshSessions();
      });

      // Update task time
      apiService.updateTaskTime(activeTimer.taskId, duration);
      
      setActiveTimer(null);
      localStorage.removeItem(`activeTimer_${user.id}`);
    }
  };

  const stopTimer = () => {
    if (activeTimer && user) {
      // Save the current session
      const duration = activeTimer.elapsed;
      apiService.createSession(
        user.id,
        activeTimer.taskId,
        activeTimer.startTime,
        new Date().toISOString(),
        duration
      ).then(() => {
        refreshSessions();
      });

      // Update task time
      apiService.updateTaskTime(activeTimer.taskId, duration);
      
      setActiveTimer(null);
      localStorage.removeItem(`activeTimer_${user.id}`);
    }
  };

  const getTotalTimeForTask = (taskId: string) => {
    return sessions
      .filter(session => session.taskId === taskId)
      .reduce((total, session) => total + session.duration, 0);
  };

  const getTodaysTotalTime = () => {
    const today = new Date().toDateString();
    return sessions
      .filter(session => new Date(session.startTime).toDateString() === today)
      .reduce((total, session) => total + session.duration, 0);
  };

  return (
    <TimeContext.Provider value={{
      sessions,
      activeTimer,
      startTimer,
      pauseTimer,
      stopTimer,
      getTotalTimeForTask,
      getTodaysTotalTime
    }}>
      {children}
    </TimeContext.Provider>
  );
};