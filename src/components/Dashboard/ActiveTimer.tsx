import React from 'react';
import { useTime } from '../../contexts/TimeContext';
import { useTask } from '../../contexts/TaskContext';
import { Play, Pause, Square } from 'lucide-react';

const ActiveTimer: React.FC = () => {
  const { activeTimer, startTimer, pauseTimer, stopTimer } = useTime();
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
    <div className="command-card p-6">
      <h2 className="text-xl font-black uppercase tracking-wide text-gray-900 dark:text-white mb-6">
        Active Timer
      </h2>

      {activeTimer && activeTask ? (
        <div className="space-y-6">
          <div className="text-center">
            <div className="timer-display text-gray-900 dark:text-white">
              {formatTime(activeTimer.elapsed)}
            </div>
            <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mt-2">
              {activeTask.title}
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {activeTask.project}
            </p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={pauseTimer}
              className="command-button flex-1 p-3 flex items-center justify-center"
            >
              <Pause className="w-4 h-4 mr-2" />
              Pause
            </button>
            <button
              onClick={stopTimer}
              className="flex-1 p-3 bg-red-600 hover:bg-red-700 text-white font-bold uppercase tracking-wide border-2 border-black dark:border-gray-600 flex items-center justify-center transition-colors"
            >
              <Square className="w-4 h-4 mr-2" />
              Stop
            </button>
          </div>
        </div>
      ) : (
        <div className="text-center py-8">
          <Play className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500 dark:text-gray-400 font-medium mb-4">
            No active timer
          </p>
          <p className="text-sm text-gray-400 dark:text-gray-500">
            Start a timer from the Tasks or Timer section
          </p>
        </div>
      )}
    </div>
  );
};

export default ActiveTimer;