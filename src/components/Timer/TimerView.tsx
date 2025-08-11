import React, { useState } from 'react';
import { useTask } from '../../contexts/TaskContext';
import { useTime } from '../../contexts/TimeContext';
import { Clock, Play, Pause, CheckCircle } from 'lucide-react';
import TimerDisplay from './TimerDisplay';
import TaskSelector from './TaskSelector';
import TimeLog from './TimeLog';

const TimerView: React.FC = () => {
  const { tasks, updateTaskStatus } = useTask();
  const { activeTimer, startTimer, pauseTimer, stopTimer } = useTime();
  const [selectedTaskId, setSelectedTaskId] = useState('');

  const handleStart = () => {
    if (selectedTaskId) {
      startTimer(selectedTaskId);
    }
  };

  const handleComplete = async () => {
    if (activeTimer) {
      // Stop timer and mark task as complete
      stopTimer();
      await updateTaskStatus(activeTimer.taskId, 'done');
    }
  };

  const availableTasks = tasks.filter(task => task.status !== 'done');

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-black uppercase tracking-wide text-gray-900 dark:text-white">
          Time Tracker
        </h1>
        <Clock className="w-8 h-8 text-orange-500" />
      </div>

      <div className="command-grid">
        <div className="lg:col-span-2">
          <div className="command-card p-8">
            <TimerDisplay />
            
            <div className="mt-8 space-y-6">
              {!activeTimer && (
                <TaskSelector
                  tasks={availableTasks}
                  selectedTaskId={selectedTaskId}
                  onTaskSelect={setSelectedTaskId}
                />
              )}

              <div className="flex gap-4 justify-center">
                {!activeTimer ? (
                  <button
                    onClick={handleStart}
                    disabled={!selectedTaskId}
                    className="command-button px-8 py-4 flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Play className="w-5 h-5 mr-2" />
                    Start Timer
                  </button>
                ) : (
                  <>
                    <button
                      onClick={pauseTimer}
                      className="command-button px-6 py-4 flex items-center"
                    >
                      <Pause className="w-5 h-5 mr-2" />
                      Pause
                    </button>
                    <button
                      onClick={handleComplete}
                      className="px-6 py-4 bg-green-600 hover:bg-green-700 text-white font-bold uppercase tracking-wide border-2 border-black dark:border-gray-600 flex items-center transition-colors"
                    >
                      <CheckCircle className="w-5 h-5 mr-2" />
                      Complete Task
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        <div>
          <TimeLog />
        </div>
      </div>
    </div>
  );
};

export default TimerView;