import { userOperations, taskOperations, timeSessionOperations, hashPassword, verifyPassword } from '../utils/database';

export interface User {
  id: string;
  email: string;
  name: string;
  createdAt: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high';
  status: 'todo' | 'in-progress' | 'done';
  project: string;
  createdAt: string;
  updatedAt: string;
  userId: string;
  timeTracked: number;
}

export interface TimeSession {
  id: string;
  taskId: string;
  startTime: string;
  endTime?: string;
  duration: number;
  userId: string;
}

// User service
export const userService = {
  async signup(email: string, password: string, name: string): Promise<User | null> {
    try {
      // Check if user already exists
      const existingUser = userOperations.findByEmail.get(email) as any;
      if (existingUser) {
        return null;
      }

      // Create new user
      const passwordHash = hashPassword(password);
      const result = userOperations.create.run(email, name, passwordHash);
      
      if (result.lastInsertRowid) {
        const newUser = userOperations.findById.get(result.lastInsertRowid) as any;
        return {
          id: newUser.id.toString(),
          email: newUser.email,
          name: newUser.name,
          createdAt: newUser.created_at
        };
      }
      
      return null;
    } catch (error) {
      console.error('Signup error:', error);
      return null;
    }
  },

  async login(email: string, password: string): Promise<User | null> {
    try {
      const user = userOperations.findByEmail.get(email) as any;
      if (!user || !verifyPassword(password, user.password_hash)) {
        return null;
      }

      return {
        id: user.id.toString(),
        email: user.email,
        name: user.name,
        createdAt: user.created_at
      };
    } catch (error) {
      console.error('Login error:', error);
      return null;
    }
  },

  async getAllUsers(): Promise<any[]> {
    try {
      return userOperations.getAll.all();
    } catch (error) {
      console.error('Get all users error:', error);
      return [];
    }
  },

  async getUserStats(): Promise<any[]> {
    try {
      return userOperations.getStats.all();
    } catch (error) {
      console.error('Get user stats error:', error);
      return [];
    }
  }
};

// Task service
export const taskService = {
  async createTask(userId: string, taskData: Omit<Task, 'id' | 'createdAt' | 'updatedAt' | 'userId' | 'timeTracked'>): Promise<Task | null> {
    try {
      const result = taskOperations.create.run(
        parseInt(userId),
        taskData.title,
        taskData.description,
        taskData.priority,
        taskData.status,
        taskData.project,
        0
      );

      if (result.lastInsertRowid) {
        const newTask = taskOperations.findById.get(result.lastInsertRowid) as any;
        return {
          id: newTask.id.toString(),
          title: newTask.title,
          description: newTask.description,
          priority: newTask.priority,
          status: newTask.status,
          project: newTask.project,
          createdAt: newTask.created_at,
          updatedAt: newTask.updated_at,
          userId: newTask.user_id.toString(),
          timeTracked: newTask.time_tracked
        };
      }

      return null;
    } catch (error) {
      console.error('Create task error:', error);
      return null;
    }
  },

  async getTasksByUserId(userId: string): Promise<Task[]> {
    try {
      const tasks = taskOperations.findByUserId.all(parseInt(userId)) as any[];
      return tasks.map(task => ({
        id: task.id.toString(),
        title: task.title,
        description: task.description,
        priority: task.priority,
        status: task.status,
        project: task.project,
        createdAt: task.created_at,
        updatedAt: task.updated_at,
        userId: task.user_id.toString(),
        timeTracked: task.time_tracked
      }));
    } catch (error) {
      console.error('Get tasks error:', error);
      return [];
    }
  },

  async updateTask(taskId: string, userId: string, updates: Partial<Task>): Promise<boolean> {
    try {
      const currentTask = taskOperations.findById.get(parseInt(taskId)) as any;
      if (!currentTask) return false;

      const result = taskOperations.update.run(
        updates.title || currentTask.title,
        updates.description || currentTask.description,
        updates.priority || currentTask.priority,
        updates.status || currentTask.status,
        updates.project || currentTask.project,
        updates.timeTracked !== undefined ? updates.timeTracked : currentTask.time_tracked,
        parseInt(taskId),
        parseInt(userId)
      );

      return result.changes > 0;
    } catch (error) {
      console.error('Update task error:', error);
      return false;
    }
  },

  async deleteTask(taskId: string, userId: string): Promise<boolean> {
    try {
      const result = taskOperations.delete.run(parseInt(taskId), parseInt(userId));
      return result.changes > 0;
    } catch (error) {
      console.error('Delete task error:', error);
      return false;
    }
  },

  async updateTimeTracked(taskId: string, additionalSeconds: number): Promise<boolean> {
    try {
      const result = taskOperations.updateTimeTracked.run(additionalSeconds, parseInt(taskId));
      return result.changes > 0;
    } catch (error) {
      console.error('Update time tracked error:', error);
      return false;
    }
  },

  async getAllTasks(): Promise<any[]> {
    try {
      return taskOperations.getAll.all();
    } catch (error) {
      console.error('Get all tasks error:', error);
      return [];
    }
  },

  async getTasksByStatus(userId: string, status: string): Promise<Task[]> {
    try {
      const tasks = taskOperations.getByStatus.all(parseInt(userId), status) as any[];
      return tasks.map(task => ({
        id: task.id.toString(),
        title: task.title,
        description: task.description,
        priority: task.priority,
        status: task.status,
        project: task.project,
        createdAt: task.created_at,
        updatedAt: task.updated_at,
        userId: task.user_id.toString(),
        timeTracked: task.time_tracked
      }));
    } catch (error) {
      console.error('Get tasks by status error:', error);
      return [];
    }
  },

  async getTasksByProject(userId: string, project: string): Promise<Task[]> {
    try {
      const tasks = taskOperations.getByProject.all(parseInt(userId), project) as any[];
      return tasks.map(task => ({
        id: task.id.toString(),
        title: task.title,
        description: task.description,
        priority: task.priority,
        status: task.status,
        project: task.project,
        createdAt: task.created_at,
        updatedAt: task.updated_at,
        userId: task.user_id.toString(),
        timeTracked: task.time_tracked
      }));
    } catch (error) {
      console.error('Get tasks by project error:', error);
      return [];
    }
  }
};

// Time session service
export const timeSessionService = {
  async createSession(userId: string, taskId: string, startTime: string, endTime?: string, duration: number = 0): Promise<TimeSession | null> {
    try {
      const result = timeSessionOperations.create.run(
        parseInt(userId),
        parseInt(taskId),
        startTime,
        endTime || null,
        duration
      );

      if (result.lastInsertRowid) {
        return {
          id: result.lastInsertRowid.toString(),
          taskId,
          startTime,
          endTime,
          duration,
          userId
        };
      }

      return null;
    } catch (error) {
      console.error('Create session error:', error);
      return null;
    }
  },

  async getSessionsByUserId(userId: string): Promise<TimeSession[]> {
    try {
      const sessions = timeSessionOperations.findByUserId.all(parseInt(userId)) as any[];
      return sessions.map(session => ({
        id: session.id.toString(),
        taskId: session.task_id.toString(),
        startTime: session.start_time,
        endTime: session.end_time,
        duration: session.duration,
        userId: session.user_id.toString()
      }));
    } catch (error) {
      console.error('Get sessions error:', error);
      return [];
    }
  },

  async getAllSessions(): Promise<any[]> {
    try {
      return timeSessionOperations.getAll.all();
    } catch (error) {
      console.error('Get all sessions error:', error);
      return [];
    }
  }
};
