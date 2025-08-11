import React from 'react';
import { useTime } from '../../contexts/TimeContext';
import { useTask } from '../../contexts/TaskContext';
import { format } from 'date-fns';
import { Clock } from 'lucide-react';

const TimeLog: React.FC = () => {
  const { sessions } = useTime();
  const { tasks } = useTask();

  const formatDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    return `${hours}h ${minutes}m`;
  };

  const recentSessions = sessions
    .sort((a, b) => new Date(b.startTime).getTime() - new Date(a.startTime).getTime())
    .slice(0, 10);

  return (
    <div className="command-card p-6">
      <div className="flex items-center gap-3 mb-6">
        <Clock className="w-5 h-5 text-orange-500" />
        <h2 className="text-xl font-black uppercase tracking-wide text-gray-900 dark:text-white">
          Recent Sessions
        </h2>
      </div>

      {recentSessions.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-gray-500 dark:text-gray-400 font-medium">
            No time sessions yet
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {recentSessions.map((session) => {
            const task = tasks.find(t => t.id === session.taskId);
            return (
              <div key={session.id} className="border-l-4 border-orange-500 pl-4 py-2">
                <h3 className="font-semibold text-gray-900 dark:text-white">
                  {task?.title || 'Unknown Task'}
                </h3>
                <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 mt-1">
                  <span>{task?.project}</span>
                  <span>{formatDuration(session.duration)}</span>
                </div>
                <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                  {format(new Date(session.startTime), 'MMM d, h:mm a')}
                </p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default TimeLog;