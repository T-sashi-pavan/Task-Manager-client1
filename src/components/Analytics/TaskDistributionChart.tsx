import React from 'react';
import { useTask } from '../../contexts/TaskContext';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const TaskDistributionChart: React.FC = () => {
  const { tasks } = useTask();

  const statusData = [
    { name: 'To Do', value: tasks.filter(t => t.status === 'todo').length, color: '#6B7280' },
    { name: 'In Progress', value: tasks.filter(t => t.status === 'in-progress').length, color: '#3B82F6' },
    { name: 'Done', value: tasks.filter(t => t.status === 'done').length, color: '#10B981' }
  ].filter(item => item.value > 0);

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-gray-800 p-3 border-2 border-black dark:border-gray-600 shadow-lg">
          <p className="font-semibold text-gray-900 dark:text-white">{payload[0].name}</p>
          <p className="text-orange-500 font-bold">
            {payload[0].value} tasks
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="command-card p-6">
      <h2 className="text-xl font-black uppercase tracking-wide text-gray-900 dark:text-white mb-6">
        Task Status
      </h2>
      
      {statusData.length > 0 ? (
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={statusData}
                cx="50%"
                cy="50%"
                innerRadius={40}
                outerRadius={80}
                dataKey="value"
              >
                {statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <div className="h-64 flex items-center justify-center">
          <p className="text-gray-500 dark:text-gray-400 font-medium">
            No tasks to display
          </p>
        </div>
      )}

      <div className="mt-4 space-y-2">
        {statusData.map((item, index) => (
          <div key={index} className="flex items-center justify-between text-sm">
            <div className="flex items-center">
              <div 
                className="w-3 h-3 rounded mr-2" 
                style={{ backgroundColor: item.color }}
              />
              <span className="font-medium text-gray-700 dark:text-gray-300">
                {item.name}
              </span>
            </div>
            <span className="font-bold text-gray-900 dark:text-white">
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TaskDistributionChart;