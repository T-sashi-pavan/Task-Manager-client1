import React from 'react';
import { Task } from '../../services/apiService';
import { Filter } from 'lucide-react';

interface TaskFiltersProps {
  filters: {
    status: string;
    priority: string;
  };
  setFilters: (updater: (prev: { status: string; priority: string }) => { status: string; priority: string }) => void;
  tasks: Task[];
}

const TaskFilters: React.FC<TaskFiltersProps> = ({ filters, setFilters }) => {
  return (
    <div className="command-card p-6">
      <div className="flex items-center gap-4 mb-4">
        <Filter className="w-5 h-5 text-orange-500" />
        <h2 className="text-lg font-bold uppercase tracking-wide text-gray-900 dark:text-white">
          Filters
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-bold text-gray-900 dark:text-white mb-2 uppercase tracking-wide">
            Status
          </label>
          <select
            value={filters.status}
            onChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value }))}
            className="command-input w-full p-3"
          >
            <option value="all">All Status</option>
            <option value="todo">To Do</option>
            <option value="in-progress">In Progress</option>
            <option value="done">Done</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-900 dark:text-white mb-2 uppercase tracking-wide">
            Priority
          </label>
          <select
            value={filters.priority}
            onChange={(e) => setFilters(prev => ({ ...prev, priority: e.target.value }))}
            className="command-input w-full p-3"
          >
            <option value="all">All Priorities</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default TaskFilters;