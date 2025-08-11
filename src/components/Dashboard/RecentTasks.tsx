import React from 'react';
import { useTask } from '../../contexts/TaskContext';
import { Clock, ArrowRight } from 'lucide-react';

const RecentTasks: React.FC = () => {
  const { tasks } = useTask();
  const recentTasks = tasks
    .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
    .slice(0, 5);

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
        return 'text-green-600 dark:text-green-400';
      case 'in-progress':
        return 'text-blue-600 dark:text-blue-400';
      case 'todo':
        return 'text-gray-600 dark:text-gray-400';
      default:
        return 'text-gray-600 dark:text-gray-400';
    }
  };

  return (
    <div className="command-card p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-black uppercase tracking-wide text-gray-900 dark:text-white">
          Recent Activity
        </h2>
        <Clock className="w-5 h-5 text-orange-500" />
      </div>

      {recentTasks.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-gray-500 dark:text-gray-400 font-medium">
            No tasks yet. Create your first task to get started.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {recentTasks.map((task) => (
            <div key={task.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 border-l-4 border-orange-500">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <div className={`w-3 h-3 rounded-full ${getPriorityColor(task.priority)}`} />
                  <h3 className="font-semibold text-gray-900 dark:text-white">
                    {task.title}
                  </h3>
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <span className={`font-medium uppercase tracking-wide ${getStatusColor(task.status)}`}>
                    {task.status.replace('-', ' ')}
                  </span>
                  <span className="text-gray-500 dark:text-gray-400">
                    {task.project}
                  </span>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-gray-400" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default RecentTasks;