import React from 'react';
import { useTask } from '../../contexts/TaskContext';
import { useTime } from '../../contexts/TimeContext';
import { BarChart3, TrendingUp, Clock, Target } from 'lucide-react';
import ProductivityChart from './ProductivityChart';
import TaskDistributionChart from './TaskDistributionChart';
import TimeByProjectChart from './TimeByProjectChart';

const AnalyticsView: React.FC = () => {
  const { tasks } = useTask();
  const { sessions, getTodaysTotalTime } = useTime();

  const completionRate = tasks.length > 0 
    ? Math.round((tasks.filter(t => t.status === 'done').length / tasks.length) * 100)
    : 0;

  const avgTimePerTask = tasks.length > 0
    ? Math.round(sessions.reduce((acc, s) => acc + s.duration, 0) / tasks.length / 60)
    : 0;

  const totalHours = Math.round(sessions.reduce((acc, s) => acc + s.duration, 0) / 3600 * 10) / 10;

  const stats = [
    {
      title: 'Completion Rate',
      value: `${completionRate}%`,
      icon: Target,
      color: 'text-green-500'
    },
    {
      title: 'Total Hours',
      value: `${totalHours}h`,
      icon: Clock,
      color: 'text-blue-500'
    },
    {
      title: 'Avg Time/Task',
      value: `${avgTimePerTask}m`,
      icon: TrendingUp,
      color: 'text-purple-500'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-black uppercase tracking-wide text-gray-900 dark:text-white">
          Performance Analytics
        </h1>
        <BarChart3 className="w-8 h-8 text-orange-500" />
      </div>

      {/* Stats Cards */}
      <div className="command-grid">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="command-card p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wide">
                    {stat.title}
                  </p>
                  <p className="text-3xl font-black text-gray-900 dark:text-white mt-2">
                    {stat.value}
                  </p>
                </div>
                <Icon className={`w-8 h-8 ${stat.color}`} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="command-grid">
        <div className="lg:col-span-2">
          <ProductivityChart />
        </div>
        <div>
          <TaskDistributionChart />
        </div>
      </div>

      <div className="command-grid">
        <div className="lg:col-span-3">
          <TimeByProjectChart />
        </div>
      </div>
    </div>
  );
};

export default AnalyticsView;