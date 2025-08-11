import React, { useState } from 'react';
import { useTask } from '../../contexts/TaskContext';
import { Plus } from 'lucide-react';
import TaskForm from './TaskForm';
import TaskList from './TaskList';
import TaskFilters from './TaskFilters';

const TasksView: React.FC = () => {
  const { tasks } = useTask();
  const [showForm, setShowForm] = useState(false);
  const [filters, setFilters] = useState({
    status: 'all',
    priority: 'all'
  });

  const filteredTasks = tasks.filter(task => {
    if (filters.status !== 'all' && task.status !== filters.status) return false;
    if (filters.priority !== 'all' && task.priority !== filters.priority) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-black uppercase tracking-wide text-gray-900 dark:text-white">
          Task Management
        </h1>
        <button
          onClick={() => setShowForm(true)}
          className="command-button px-6 py-3 flex items-center"
        >
          <Plus className="w-5 h-5 mr-2" />
          New Task
        </button>
      </div>

      <TaskFilters filters={filters} setFilters={setFilters} tasks={tasks} />

      <div className="command-grid">
        <div className="lg:col-span-3">
          <TaskList tasks={filteredTasks} />
        </div>
      </div>

      {showForm && (
        <TaskForm
          onClose={() => setShowForm(false)}
          onSubmit={() => setShowForm(false)}
        />
      )}
    </div>
  );
};

export default TasksView;