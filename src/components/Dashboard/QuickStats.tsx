import React from 'react';
import { DivideIcon as LucideIcon } from 'lucide-react';

interface Stat {
  title: string;
  value: string;
  icon: LucideIcon;
  color: string;
}

interface QuickStatsProps {
  stats: Stat[];
}

const QuickStats: React.FC<QuickStatsProps> = ({ stats }) => {
  return (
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
                <p className="text-2xl font-black text-gray-900 dark:text-white mt-2">
                  {stat.value}
                </p>
              </div>
              <Icon className={`w-8 h-8 ${stat.color}`} />
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default QuickStats;