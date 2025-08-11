import React from 'react';
import { Task } from '../../services/apiService';
import { useTask } from '../../contexts/TaskContext';
import { useTime } from '../../contexts/TimeContext';
import { Play, Trash2, Clock, CheckCircle, PlayCircle } from 'lucide-react';

interface TaskCardProps {
  task: Task;
}

const TaskCard: React.FC<TaskCardProps> = ({ task }) => {
  const { updateTaskStatus, deleteTask } = useTask();
  const { activeTimer, startTimer, pauseTimer, getTotalTimeForTask } = useTime();

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-500';
      case 'medium':
        return 'bg-yellow-500';
      case 'low':
        return 'bg-green-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'done':
        return 'text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/20';
      case 'in-progress':
        return 'text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-900/20';
      case 'todo':
        return 'text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-800';
      default:
        return 'text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-800';
    }
  };

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    return `${hours}h ${minutes}m`;
  };

  const formatAlarmTime = (alarmTime?: string) => {
    if (!alarmTime) return null;
    const date = new Date(alarmTime);
    return date.toLocaleString();
  };

  const handleStartProgress = async () => {
    // Start timer and set status to in-progress
    await updateTaskStatus(task.id, 'in-progress');
    startTimer(task.id);
  };

  const handleComplete = async () => {
    // Stop timer if running and set status to done
    if (isActiveTimer) {
      pauseTimer();
    }
    await updateTaskStatus(task.id, 'done');
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      await deleteTask(task.id);
    }
  };

  const isActiveTimer = activeTimer?.taskId === task.id;
  const totalTime = getTotalTimeForTask(task.id);

  return (
    <div className="task-card bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <div className={`w-3 h-3 rounded-full ${getPriorityColor(task.priority)}`}></div>
            <span className={`text-xs font-medium px-2 py-1 rounded ${getStatusColor(task.status)}`}>
              {task.status.replace('-', ' ').toUpperCase()}
            </span>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            {task.title}
          </h3>
          {task.description && (
            <p className="text-gray-600 dark:text-gray-300 text-sm mb-3">
              {task.description}
            </p>
          )}
          
          {task.alarmTime && (
            <div className="flex items-center gap-1 text-sm text-orange-600 dark:text-orange-400 mb-3">
              <Clock className="w-4 h-4" />
              <span>Alarm: {formatAlarmTime(task.alarmTime)}</span>
            </div>
          )}

          <div className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400">
            <Clock className="w-4 h-4" />
            <span>Time tracked: {formatTime(totalTime + task.timeTracked)}</span>
            {isActiveTimer && activeTimer && (
              <span className="ml-2 text-blue-600 dark:text-blue-400">
                (Running: {formatTime(activeTimer.elapsed)})
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          {/* In Progress/Timer Button - handles both timer and status */}
          {task.status === 'todo' && (
            <button
              onClick={handleStartProgress}
              className="p-2 bg-yellow-100 text-yellow-600 hover:bg-yellow-200 dark:bg-yellow-900/20 dark:text-yellow-400 dark:hover:bg-yellow-900/30 rounded"
              title="Start Progress & Timer"
            >
              <PlayCircle className="w-4 h-4" />
            </button>
          )}

          {/* Timer Status Display for in-progress tasks */}
          {task.status === 'in-progress' && (
            <div className="flex items-center gap-2">
              <div className="p-2 bg-blue-100 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400 rounded">
                <Play className="w-4 h-4" />
              </div>
              <span className="text-sm text-blue-600 dark:text-blue-400 font-medium">
                In Progress {isActiveTimer ? '(Timer Running)' : ''}
              </span>
            </div>
          )}

          {/* Complete Button - stops timer and marks done */}
          {task.status !== 'done' && (
            <button
              onClick={handleComplete}
              className="p-2 bg-green-100 text-green-600 hover:bg-green-200 dark:bg-green-900/20 dark:text-green-400 dark:hover:bg-green-900/30 rounded"
              title="Complete Task & Stop Timer"
            >
              <CheckCircle className="w-4 h-4" />
            </button>
          )}

          {/* Done Status Display */}
          {task.status === 'done' && (
            <div className="p-2 bg-green-100 text-green-600 dark:bg-green-900/20 dark:text-green-400 rounded">
              <CheckCircle className="w-4 h-4" />
            </div>
          )}
        </div>

        {/* Delete Button */}
        <button
          onClick={handleDelete}
          className="p-2 bg-red-100 text-red-600 hover:bg-red-200 dark:bg-red-900/20 dark:text-red-400 dark:hover:bg-red-900/30 rounded"
          title="Delete Task"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default TaskCard;
