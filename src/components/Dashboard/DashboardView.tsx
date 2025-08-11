import React from 'react';
import { useTask } from '../../contexts/TaskContext';
import { useTime } from '../../contexts/TimeContext';
import { CheckSquare, Clock, TrendingUp, Calendar } from 'lucide-react';
import QuickStats from './QuickStats';
import RecentTasks from './RecentTasks';
import ActiveTimer from './ActiveTimer';

const DashboardView: React.FC = () => {
  const { tasks } = useTask();
  const { getTodaysTotalTime, activeTimer } = useTime();

  const completedTasks = tasks.filter(task => task.status === 'done').length;
  const inProgressTasks = tasks.filter(task => task.status === 'in-progress').length;
  const todayTime = getTodaysTotalTime();

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    return `${hours}h ${minutes}m`;
  };

  const stats = [
    {
      title: 'Total Tasks',
      value: tasks.length.toString(),
      icon: CheckSquare,
      color: 'text-orange-500'
    },
    {
      title: 'Completed',
      value: completedTasks.toString(),
      icon: TrendingUp,
      color: 'text-green-500'
    },
    {
      title: 'In Progress',
      value: inProgressTasks.toString(),
      icon: Calendar,
      color: 'text-blue-500'
    },
    {
      title: 'Today\'s Time',
      value: formatTime(todayTime + (activeTimer?.elapsed || 0)),
      icon: Clock,
      color: 'text-purple-500'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-black uppercase tracking-wide text-gray-900 dark:text-white">
          Mission Control
        </h1>
        <div className="text-sm font-medium text-gray-600 dark:text-gray-400">
          {new Date().toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
          })}
        </div>
      </div>

      <QuickStats stats={stats} />

      <div className="command-grid">
        <div className="lg:col-span-2">
          <RecentTasks />
        </div>
        <div>
          <ActiveTimer />
        </div>
      </div>
    </div>
  );
};

export default DashboardView;