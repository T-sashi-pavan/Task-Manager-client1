import React from 'react';
import { useTime } from '../../contexts/TimeContext';
import { useTask } from '../../contexts/TaskContext';

const TimerDisplay: React.FC = () => {
  const { activeTimer } = useTime();
  const { tasks } = useTask();

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const activeTask = activeTimer 
    ? tasks.find(task => task.id === activeTimer.taskId)
    : null;

  return (
    <div className="text-center">
      <div className="timer-display text-gray-900 dark:text-white mb-4">
        {formatTime(activeTimer?.elapsed || 0)}
      </div>
      
      {activeTask ? (
        <div>
          <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-2">
            {activeTask.title}
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 uppercase tracking-wide">
            {activeTask.project}
          </p>
        </div>
      ) : (
        <p className="text-gray-500 dark:text-gray-400 font-medium">
          No active timer
        </p>
      )}
    </div>
  );
};

export default TimerDisplay;