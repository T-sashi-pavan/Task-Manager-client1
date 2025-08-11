const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high';
  status: 'todo' | 'in-progress' | 'done';
  createdAt: string;
  updatedAt: string;
  userId: string;
  timeTracked: number;
  alarmTime?: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  createdAt: string;
}

export interface TimeSession {
  id: string;
  taskId: string;
  startTime: string;
  endTime?: string;
  duration: number;
  userId: string;
}

export interface CreateTaskData {
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high';
  alarmTime?: string;
}

export interface CreateUserData {
  email: string;
  password: string;
  name: string;
}

export interface LoginData {
  email: string;
  password: string;
}

class ApiService {
  private async fetchWithAuth(url: string, options: RequestInit = {}) {
    const token = localStorage.getItem('token');
    const headers = {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    };

    const response = await fetch(`${API_BASE_URL}${url}`, {
      ...options,
      headers,
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.statusText}`);
    }

    return response.json();
  }

  // Auth methods
  async login(data: LoginData): Promise<{ user: User; token: string }> {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error('Login failed');
    }

    return response.json();
  }

  async register(data: CreateUserData): Promise<{ user: User; token: string }> {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error('Registration failed');
    }

    return response.json();
  }

  // Task methods
  async getTasks(): Promise<Task[]> {
    return this.fetchWithAuth('/tasks');
  }

  async createTask(data: CreateTaskData): Promise<Task> {
    return this.fetchWithAuth('/tasks', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async updateTask(id: string, updates: Partial<Task>): Promise<Task> {
    return this.fetchWithAuth(`/tasks/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  }

  async updateTaskStatus(id: string, status: 'todo' | 'in-progress' | 'done'): Promise<Task> {
    return this.fetchWithAuth(`/tasks/${id}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status }),
    });
  }

  async deleteTask(id: string): Promise<void> {
    return this.fetchWithAuth(`/tasks/${id}`, {
      method: 'DELETE',
    });
  }

  // Time session methods
  async getTimeSessions(): Promise<TimeSession[]> {
    return this.fetchWithAuth('/time-sessions');
  }

  async getUserSessions(userId: string): Promise<TimeSession[]> {
    return this.fetchWithAuth(`/sessions/${userId}`);
  }

  async createTimeSession(taskId: string): Promise<TimeSession> {
    return this.fetchWithAuth('/time-sessions', {
      method: 'POST',
      body: JSON.stringify({ taskId }),
    });
  }

  async createSession(userId: string, taskId: string, startTime: string, endTime: string, duration: number): Promise<TimeSession> {
    return this.fetchWithAuth('/sessions', {
      method: 'POST',
      body: JSON.stringify({ userId, taskId, startTime, endTime, duration }),
    });
  }

  async updateTaskTime(taskId: string, timeToAdd: number): Promise<Task> {
    return this.fetchWithAuth(`/tasks/${taskId}/time`, {
      method: 'PUT',
      body: JSON.stringify({ additionalSeconds: timeToAdd }),
    });
  }

  async endTimeSession(id: string): Promise<TimeSession> {
    return this.fetchWithAuth(`/time-sessions/${id}/end`, {
      method: 'PUT',
    });
  }

  // Alarm methods
  async getTasksByAlarm(alarmTime: string): Promise<Task[]> {
    return this.fetchWithAuth(`/tasks/alarms?time=${encodeURIComponent(alarmTime)}`);
  }
}

export const apiService = new ApiService();
