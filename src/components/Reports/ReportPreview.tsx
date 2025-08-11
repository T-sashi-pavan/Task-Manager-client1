import React from 'react';
import { Task } from '../../services/apiService';
import { format } from 'date-fns';

interface TimeSession {
  id: string;
  taskId: string;
  startTime: string;
  endTime?: string;
  duration: number;
  userId: string;
}

interface ReportPreviewProps {
  tasks: Task[];
  sessions: TimeSession[];
  dateRange: { start: Date; end: Date };
  reportType: string;
}

const ReportPreview: React.FC<ReportPreviewProps> = ({
  tasks,
  sessions,
  dateRange,
  reportType
}) => {
  const formatDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    return `${hours}h ${minutes}m`;
  };

  const getTaskTime = (taskId: string) => {
    return sessions
      .filter(s => s.taskId === taskId)
      .reduce((acc, s) => acc + s.duration, 0);
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'text-red-600 bg-red-100 dark:bg-red-900/20';
      case 'medium':
        return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20';
      case 'low':
        return 'text-green-600 bg-green-100 dark:bg-green-900/20';
      default:
        return 'text-gray-600 bg-gray-100 dark:bg-gray-800';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'done':
        return 'text-green-600 bg-green-100 dark:bg-green-900/20';
      case 'in-progress':
        return 'text-blue-600 bg-blue-100 dark:bg-blue-900/20';
      case 'todo':
        return 'text-gray-600 bg-gray-100 dark:bg-gray-800';
      default:
        return 'text-gray-600 bg-gray-100 dark:bg-gray-800';
    }
  };

  return (
    <div className="command-card p-6">
      <h3 className="text-lg font-bold uppercase tracking-wide text-gray-900 dark:text-white mb-6">
        Report Preview
      </h3>

      <div className="space-y-6">
        {/* Report Header */}
        <div className="border-b border-gray-200 dark:border-gray-700 pb-4">
          <div className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
            <p><strong>Period:</strong> {format(dateRange.start, 'MMM d, yyyy')} - {format(dateRange.end, 'MMM d, yyyy')}</p>
            <p><strong>Report Type:</strong> {reportType.replace('-', ' ').toUpperCase()}</p>
            <p><strong>Generated:</strong> {format(new Date(), 'MMM d, yyyy h:mm a')}</p>
          </div>
        </div>

        {/* Tasks List */}
        {tasks.length > 0 ? (
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {tasks.map((task, index) => (
              <div key={task.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-bold text-gray-500">#{index + 1}</span>
                    <h4 className="font-semibold text-gray-900 dark:text-white">{task.title}</h4>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <span className={`px-2 py-1 rounded font-medium ${getStatusColor(task.status)}`}>
                      {task.status.replace('-', ' ').toUpperCase()}
                    </span>
                    <span className={`px-2 py-1 rounded font-medium ${getPriorityColor(task.priority)}`}>
                      {task.priority.toUpperCase()}
                    </span>
                    <span className="text-gray-500 dark:text-gray-400">{task.project}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-orange-500">
                    {formatDuration(getTaskTime(task.id))}
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    {format(new Date(task.createdAt), 'MMM d')}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <p className="text-gray-500 dark:text-gray-400 font-medium">
              No tasks found for the selected criteria
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReportPreview;