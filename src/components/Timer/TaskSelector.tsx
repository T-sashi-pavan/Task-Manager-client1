import React from 'react';
import { Task } from '../../services/apiService';

interface TaskSelectorProps {
  tasks: Task[];
  selectedTaskId: string;
  onTaskSelect: (taskId: string) => void;
}

const TaskSelector: React.FC<TaskSelectorProps> = ({ tasks, selectedTaskId, onTaskSelect }) => {
  return (
    <div>
      <label className="block text-sm font-bold text-gray-900 dark:text-white mb-3 uppercase tracking-wide">
        Select Task to Track
      </label>
      <select
        value={selectedTaskId}
        onChange={(e) => onTaskSelect(e.target.value)}
        className="command-input w-full p-4 text-lg"
      >
        <option value="">Choose a task...</option>
        {tasks.map(task => (
          <option key={task.id} value={task.id}>
            {task.title} - {task.project}
          </option>
        ))}
      </select>
    </div>
  );
};

export default TaskSelector;