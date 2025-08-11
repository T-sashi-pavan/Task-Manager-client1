import React, { useState } from 'react';
import { useTask } from '../../contexts/TaskContext';
import { X, Save } from 'lucide-react';

interface TaskFormProps {
  onClose: () => void;
  onSubmit: () => void;
}

const TaskForm: React.FC<TaskFormProps> = ({ onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium' as 'low' | 'medium' | 'high',
    alarmTime: ''
  });
  const { addTask } = useTask();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title) return;

    const taskData = {
      ...formData,
      alarmTime: formData.alarmTime || undefined
    };

    await addTask(taskData);
    onSubmit();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="command-card p-6 w-full max-w-md">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-black uppercase tracking-wide text-gray-900 dark:text-white">
            Create Task
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-gray-900 dark:text-white mb-2 uppercase tracking-wide">
              Task Title
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="command-input w-full p-3"
              placeholder="Enter task title"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-900 dark:text-white mb-2 uppercase tracking-wide">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="command-input w-full p-3 h-24 resize-none"
              placeholder="Task description (optional)"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-gray-900 dark:text-white mb-2 uppercase tracking-wide">
                Priority
              </label>
              <select
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                className="command-input w-full p-3"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-900 dark:text-white mb-2 uppercase tracking-wide">
                Alarm Time
              </label>
              <div className="flex gap-2">
                <input
                  type="datetime-local"
                  name="alarmTime"
                  value={formData.alarmTime}
                  onChange={handleChange}
                  className="command-input flex-1 p-1.3"
                />
                {/* <button
                  type="button"
                  onClick={() => {
                    const oneMinuteFromNow = new Date();
                    oneMinuteFromNow.setMinutes(oneMinuteFromNow.getMinutes() + 1);
                    const localDateTime = oneMinuteFromNow.toISOString().slice(0, 16);
                    setFormData(prev => ({ ...prev, alarmTime: localDateTime }));
                  }}
                  className="px-3 py-2 bg-orange-500 hover:bg-orange-600 text-white text-sm font-bold rounded transition-colors"
                  title="Set alarm for 1 minute from now (for testing)"
                >
                  +1min
                </button> */}
              </div>
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 p-3 bg-gray-600 hover:bg-gray-700 text-white font-bold uppercase tracking-wide border-2 border-black dark:border-gray-600 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="command-button flex-1 p-3 flex items-center justify-center"
            >
              <Save className="w-4 h-4 mr-2" />
              Create
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskForm;