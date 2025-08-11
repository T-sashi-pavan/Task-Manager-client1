import React from 'react';
import { Task } from '../../services/apiService';
import { useTask } from '../../contexts/TaskContext';
import { useTime } from '../../contexts/TimeContext';
import { Play, Pause, Trash2, Clock, CheckCircle, PlayCircle } from 'lucide-react';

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

  const handleSave = async () => {
    await updateTask(task.id, editData);
    setIsEditing(false);
  };

  const handleTimerToggle = () => {
    if (activeTimer?.taskId === task.id) {
      pauseTimer();
    } else {
      startTimer(task.id);
    }
  };

  const isActiveTimer = activeTimer?.taskId === task.id;
  const totalTime = getTotalTimeForTask(task.id);

  if (isEditing) {
    return (
      <div className="command-card p-6">
        <div className="space-y-4">
          <input
            type="text"
            value={editData.title}
            onChange={(e) => setEditData(prev => ({ ...prev, title: e.target.value }))}
            className="command-input w-full p-3 font-semibold"
          />
          
          <textarea
            value={editData.description}
            onChange={(e) => setEditData(prev => ({ ...prev, description: e.target.value }))}
            className="command-input w-full p-3 h-20 resize-none"
          />

          <div className="grid grid-cols-3 gap-4">
            <select
              value={editData.priority}
              onChange={(e) => setEditData(prev => ({ ...prev, priority: e.target.value as any }))}
              className="command-input p-2"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>

            <select
              value={editData.status}
              onChange={(e) => setEditData(prev => ({ ...prev, status: e.target.value as any }))}
              className="command-input p-2"
            >
              <option value="todo">To Do</option>
              <option value="in-progress">In Progress</option>
              <option value="done">Done</option>
            </select>

            <input
              type="text"
              value={editData.project}
              onChange={(e) => setEditData(prev => ({ ...prev, project: e.target.value }))}
              className="command-input p-2"
            />
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => setIsEditing(false)}
              className="flex-1 p-2 bg-gray-600 hover:bg-gray-700 text-white font-bold uppercase tracking-wide text-sm transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="command-button flex-1 p-2 text-sm"
            >
              Save
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="command-card p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <div className={`w-3 h-3 rounded-full ${getPriorityColor(task.priority)}`} />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              {task.title}
            </h3>
          </div>
          {task.description && (
            <p className="text-gray-600 dark:text-gray-400 mb-3">
              {task.description}
            </p>
          )}
          <div className="flex items-center gap-4 text-sm">
            <span className={`px-3 py-1 rounded font-medium uppercase tracking-wide ${getStatusColor(task.status)}`}>
              {task.status.replace('-', ' ')}
            </span>
            <span className="text-gray-500 dark:text-gray-400">
              {task.project}
            </span>
            {totalTime > 0 && (
              <div className="flex items-center text-gray-500 dark:text-gray-400">
                <Clock className="w-4 h-4 mr-1" />
                {formatTime(totalTime)}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={handleTimerToggle}
          className={`command-button px-4 py-2 flex items-center text-sm ${
            isActiveTimer ? 'bg-red-600 hover:bg-red-700' : ''
          }`}
        >
          {isActiveTimer ? (
            <>
              <Pause className="w-4 h-4 mr-2" />
              Pause
            </>
          ) : (
            <>
              <Play className="w-4 h-4 mr-2" />
              Start
            </>
          )}
        </button>

        <button
          onClick={() => setIsEditing(true)}
          className="p-2 text-gray-600 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200"
        >
          <Edit className="w-4 h-4" />
        </button>

        <button
          onClick={() => deleteTask(task.id)}
          className="p-2 text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-200"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default TaskCard;