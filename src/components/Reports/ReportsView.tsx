import React, { useState } from 'react';
import { useTask } from '../../contexts/TaskContext';
import { useTime } from '../../contexts/TimeContext';
import { FileText, Download, Calendar, Filter } from 'lucide-react';
import { format, startOfWeek, endOfWeek, startOfMonth, endOfMonth } from 'date-fns';
import ReportGenerator from './ReportGenerator';
import ReportPreview from './ReportPreview';

const ReportsView: React.FC = () => {
  const { tasks } = useTask();
  const { sessions } = useTime();
  const [dateRange, setDateRange] = useState('week');
  const [reportType, setReportType] = useState('summary');

  const getDateRange = () => {
    const now = new Date();
    switch (dateRange) {
      case 'week':
        return { start: startOfWeek(now), end: endOfWeek(now) };
      case 'month':
        return { start: startOfMonth(now), end: endOfMonth(now) };
      case 'all':
        return { start: new Date(0), end: now };
      default:
        return { start: startOfWeek(now), end: endOfWeek(now) };
    }
  };

  const { start, end } = getDateRange();

  const filteredTasks = tasks.filter(task => {
    const taskDate = new Date(task.createdAt);
    return taskDate >= start && taskDate <= end;
  });

  const filteredSessions = sessions.filter(session => {
    const sessionDate = new Date(session.startTime);
    return sessionDate >= start && sessionDate <= end;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-black uppercase tracking-wide text-gray-900 dark:text-white">
          Reports & Analytics
        </h1>
        <FileText className="w-8 h-8 text-orange-500" />
      </div>

      {/* Report Configuration */}
      <div className="command-card p-6">
        <div className="flex items-center gap-4 mb-6">
          <Filter className="w-5 h-5 text-orange-500" />
          <h2 className="text-lg font-bold uppercase tracking-wide text-gray-900 dark:text-white">
            Report Configuration
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-bold text-gray-900 dark:text-white mb-2 uppercase tracking-wide">
              Report Type
            </label>
            <select
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
              className="command-input w-full p-3"
            >
              <option value="summary">Summary</option>
              <option value="detailed">Detailed</option>
              <option value="time-tracking">Time Tracking</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-900 dark:text-white mb-2 uppercase tracking-wide">
              Date Range
            </label>
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="command-input w-full p-3"
            >
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="all">All Time</option>
            </select>
          </div>

          <div className="flex items-end">
            <ReportGenerator
              tasks={filteredTasks}
              sessions={filteredSessions}
              dateRange={{ start, end }}
              reportType={reportType}
            />
          </div>
        </div>
      </div>

      {/* Report Summary */}
      <div className="command-grid">
        <div className="lg:col-span-1">
          <div className="command-card p-6">
            <h3 className="text-lg font-bold uppercase tracking-wide text-gray-900 dark:text-white mb-4">
              Report Summary
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Total Tasks:</span>
                <span className="font-bold text-gray-900 dark:text-white">{filteredTasks.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Completed:</span>
                <span className="font-bold text-green-600">{filteredTasks.filter(t => t.status === 'done').length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Time Sessions:</span>
                <span className="font-bold text-gray-900 dark:text-white">{filteredSessions.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Total Hours:</span>
                <span className="font-bold text-orange-500">
                  {Math.round(filteredSessions.reduce((acc, s) => acc + s.duration, 0) / 3600 * 10) / 10}h
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          <ReportPreview
            tasks={filteredTasks}
            sessions={filteredSessions}
            dateRange={{ start, end }}
            reportType={reportType}
          />
        </div>
      </div>
    </div>
  );
};

export default ReportsView;