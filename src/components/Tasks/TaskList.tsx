import React from 'react';
import { Task } from '../../services/apiService';
import TaskCard from './TaskCard';

interface TaskListProps {
  tasks: Task[];
}

const TaskList: React.FC<TaskListProps> = ({ tasks }) => {
  if (tasks.length === 0) {
    return (
      <div className="command-card p-8 text-center">
        <p className="text-gray-500 dark:text-gray-400 font-medium">
          No tasks found. Create your first task to get started.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {tasks.map(task => (
        <TaskCard key={task.id} task={task} />
      ))}
    </div>
  );
};

export default TaskList;