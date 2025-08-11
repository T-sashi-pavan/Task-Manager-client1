import React from 'react';
import { useTime } from '../../contexts/TimeContext';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { format, subDays, startOfDay } from 'date-fns';

const ProductivityChart: React.FC = () => {
  const { sessions } = useTime();

  // Generate last 7 days data
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const date = subDays(new Date(), 6 - i);
    const dayStart = startOfDay(date);
    const dayEnd = new Date(dayStart.getTime() + 24 * 60 * 60 * 1000);
    
    const dayTime = sessions
      .filter(session => {
        const sessionDate = new Date(session.startTime);
        return sessionDate >= dayStart && sessionDate < dayEnd;
      })
      .reduce((acc, session) => acc + session.duration, 0);

    return {
      date: format(date, 'MMM d'),
      hours: Math.round(dayTime / 3600 * 10) / 10,
      fullDate: format(date, 'EEEE, MMMM d')
    };
  });

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-gray-800 p-3 border-2 border-black dark:border-gray-600 shadow-lg">
          <p className="font-semibold text-gray-900 dark:text-white">{payload[0].payload.fullDate}</p>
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
        Daily Productivity
      </h2>
      
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={last7Days}>
            <XAxis 
              dataKey="date" 
              axisLine={false}
              tickLine={false}
              className="text-sm font-medium"
            />
            <YAxis 
              axisLine={false}
              tickLine={false}
              className="text-sm font-medium"
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar 
              dataKey="hours" 
              fill="#FF6B35"
              radius={[2, 2, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ProductivityChart;