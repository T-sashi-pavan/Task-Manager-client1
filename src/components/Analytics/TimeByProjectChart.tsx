import React from 'react';
import { useTask } from '../../contexts/TaskContext';
import { useTime } from '../../contexts/TimeContext';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';

const TimeByProjectChart: React.FC = () => {
  const { tasks } = useTask();
  const { sessions } = useTime();

  // Calculate time by project
  const projectData = tasks
    .reduce((acc, task) => {
      const projectTime = sessions
        .filter(session => session.taskId === task.id)
        .reduce((total, session) => total + session.duration, 0);

      const existingProject = acc.find(p => p.project === task.project);
      if (existingProject) {
        existingProject.hours += projectTime / 3600;
      } else {
        acc.push({
          project: task.project,
          hours: projectTime / 3600
        });
      }
      return acc;
    }, [] as Array<{ project: string; hours: number }>)
    .map(item => ({
      ...item,
      hours: Math.round(item.hours * 10) / 10
    }))
    .sort((a, b) => b.hours - a.hours);

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-gray-800 p-3 border-2 border-black dark:border-gray-600 shadow-lg">
          <p className="font-semibold text-gray-900 dark:text-white">{label}</p>
          <p className="text-orange-500 font-bold">
            {payload[0].value}h tracked
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="command-card p-6">
      <h2 className="text-xl font-black uppercase tracking-wide text-gray-900 dark:text-white mb-6">
        Time by Project
      </h2>
      
      {projectData.length > 0 ? (
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={projectData} layout="horizontal">
              <XAxis 
                type="number"
                axisLine={false}
                tickLine={false}
                className="text-sm font-medium"
              />
              <YAxis 
                type="category"
                dataKey="project"
                axisLine={false}
                tickLine={false}
                className="text-sm font-medium"
                width={100}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar 
                dataKey="hours" 
                fill="#FF6B35"
                radius={[0, 2, 2, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <div className="h-64 flex items-center justify-center">
          <p className="text-gray-500 dark:text-gray-400 font-medium">
            No time data to display
          </p>
        </div>
      )}
    </div>
  );
};

export default TimeByProjectChart;