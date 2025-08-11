import React, { useState } from 'react';
import { useTask } from '../contexts/TaskContext';
import { Bell, TestTube } from 'lucide-react';
import { alarmService } from '../services/alarmService';
import { Task } from '../services/apiService';

const AlarmTester: React.FC = () => {
  const [isTestMode, setIsTestMode] = useState(false);
  const { tasks } = useTask();

  const testAlarmNow = () => {
    // Create a test task for demonstration
    const testTask = {
      title: "🧪 Test Alarm",
      description: "This is a test alarm to demonstrate the notification system!",
      alarmTime: new Date().toISOString()
    };

    console.log('🔔 Testing alarm notification...');
    
    // Directly trigger the alarm notification for testing
    (alarmService as any).showAlarmNotification(testTask);
    (alarmService as any).playAlarmSound();
  };

  const createTestAlarmIn1Minute = async () => {
    const oneMinuteFromNow = new Date();
    oneMinuteFromNow.setMinutes(oneMinuteFromNow.getMinutes() + 1);
    
    // This would require adding the task through the normal flow
    alert(`Feature demo: This would create a test task with alarm set for ${oneMinuteFromNow.toLocaleTimeString()}`);
  };

  if (!isTestMode) {
    return (
      <div className="fixed bottom-4 right-4 z-50">
        <button
          onClick={() => setIsTestMode(true)}
          className="bg-orange-500 hover:bg-orange-600 text-white p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
          title="Test Alarm System"
        >
          <Bell className="w-5 h-5" />
        </button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 bg-white dark:bg-gray-800 rounded-lg shadow-xl p-4 border border-gray-200 dark:border-gray-700">
      <div className="flex items-center gap-2 mb-3">
        <TestTube className="w-4 h-4 text-orange-500" />
        <h3 className="font-bold text-sm text-gray-900 dark:text-white">Alarm Tester</h3>
        <button
          onClick={() => setIsTestMode(false)}
          className="ml-auto text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
        >
          ✕
        </button>
      </div>
      
      <div className="space-y-2">
        <button
          onClick={testAlarmNow}
          className="w-full bg-orange-500 hover:bg-orange-600 text-white text-xs py-2 px-3 rounded transition-colors"
        >
          🔔 Test Alarm Now
        </button>
        
        <button
          onClick={createTestAlarmIn1Minute}
          className="w-full bg-blue-500 hover:bg-blue-600 text-white text-xs py-2 px-3 rounded transition-colors"
        >
          ⏰ Demo: Alarm in 1 min
        </button>
        
        <div className="text-xs text-gray-600 dark:text-gray-400 mt-2">
          Active alarms: {tasks.filter((t: any) => t.alarmTime && t.status !== 'done').length}
        </div>
      </div>
    </div>
  );
};

export default AlarmTester;
