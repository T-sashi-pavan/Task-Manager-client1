import Database from 'better-sqlite3';
import path from 'path';

// Create database file in project root
const dbPath = path.join(process.cwd(), 'taskmanager.db');
const db = new Database(dbPath);

// Enable foreign keys
db.pragma('foreign_keys = ON');

// Create tables
const createTables = () => {
  // Users table
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      password_hash TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Tasks table
  db.exec(`
    CREATE TABLE IF NOT EXISTS tasks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      title TEXT NOT NULL,
      description TEXT,
      priority TEXT CHECK(priority IN ('low', 'medium', 'high')) DEFAULT 'medium',
      status TEXT CHECK(status IN ('todo', 'in-progress', 'done')) DEFAULT 'todo',
      alarm_time DATETIME,
      time_tracked INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
    )
  `);

  // Time sessions table
  db.exec(`
    CREATE TABLE IF NOT EXISTS time_sessions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      task_id INTEGER NOT NULL,
      start_time DATETIME NOT NULL,
      end_time DATETIME,
      duration INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
      FOREIGN KEY (task_id) REFERENCES tasks (id) ON DELETE CASCADE
    )
  `);

  // Task statistics view
  db.exec(`
    CREATE VIEW IF NOT EXISTS task_statistics AS
    SELECT 
      u.id as user_id,
      u.name as user_name,
      u.email,
      COUNT(t.id) as total_tasks,
      COUNT(CASE WHEN t.status = 'done' THEN 1 END) as completed_tasks,
      COUNT(CASE WHEN t.status = 'in-progress' THEN 1 END) as in_progress_tasks,
      COUNT(CASE WHEN t.status = 'todo' THEN 1 END) as incomplete_tasks,
      SUM(t.time_tracked) as total_time_tracked
    FROM users u
    LEFT JOIN tasks t ON u.id = t.user_id
    GROUP BY u.id, u.name, u.email
  `);

  // Task details view
  db.exec(`
    CREATE VIEW IF NOT EXISTS task_details AS
    SELECT 
      t.id,
      t.title as task_name,
      t.description as task_description,
      t.priority as task_priority,
      t.status,
      t.alarm_time,
      t.time_tracked,
      t.created_at,
      t.updated_at,
      u.name as user_name,
      u.email as user_email
    FROM tasks t
    JOIN users u ON t.user_id = u.id
  `);
};

// User operations
export const userOperations = {
  create: db.prepare(`
    INSERT INTO users (email, name, password_hash)
    VALUES (?, ?, ?)
  `),
  
  findByEmail: db.prepare(`
    SELECT * FROM users WHERE email = ?
  `),
  
  findById: db.prepare(`
    SELECT * FROM users WHERE id = ?
  `),
  
  getAll: db.prepare(`
    SELECT id, email, name, created_at FROM users
  `),

  getStats: db.prepare(`
    SELECT * FROM task_statistics
  `)
};

// Task operations
export const taskOperations = {
  create: db.prepare(`
    INSERT INTO tasks (user_id, title, description, priority, status, alarm_time, time_tracked)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `),
  
  findByUserId: db.prepare(`
    SELECT * FROM tasks WHERE user_id = ?
  `),
  
  findById: db.prepare(`
    SELECT * FROM tasks WHERE id = ?
  `),
  
  update: db.prepare(`
    UPDATE tasks 
    SET title = ?, description = ?, priority = ?, status = ?, alarm_time = ?, time_tracked = ?, updated_at = CURRENT_TIMESTAMP
    WHERE id = ? AND user_id = ?
  `),
  
  updateStatus: db.prepare(`
    UPDATE tasks 
    SET status = ?, updated_at = CURRENT_TIMESTAMP
    WHERE id = ? AND user_id = ?
  `),
  
  updateTimeTracked: db.prepare(`
    UPDATE tasks 
    SET time_tracked = time_tracked + ?, updated_at = CURRENT_TIMESTAMP
    WHERE id = ?
  `),
  
  delete: db.prepare(`
    DELETE FROM tasks WHERE id = ? AND user_id = ?
  `),

  getAll: db.prepare(`
    SELECT * FROM task_details ORDER BY created_at DESC
  `),

  getByStatus: db.prepare(`
    SELECT * FROM tasks WHERE user_id = ? AND status = ?
  `),

  getByAlarmTime: db.prepare(`
    SELECT * FROM tasks WHERE alarm_time IS NOT NULL AND alarm_time <= datetime('now', 'localtime') AND status != 'done'
  `)
};

// Time session operations
export const timeSessionOperations = {
  create: db.prepare(`
    INSERT INTO time_sessions (user_id, task_id, start_time, end_time, duration)
    VALUES (?, ?, ?, ?, ?)
  `),
  
  findByUserId: db.prepare(`
    SELECT * FROM time_sessions WHERE user_id = ? ORDER BY start_time DESC
  `),
  
  findByTaskId: db.prepare(`
    SELECT * FROM time_sessions WHERE task_id = ?
  `),

  getAll: db.prepare(`
    SELECT 
      ts.*,
      t.title as task_title,
      u.name as user_name
    FROM time_sessions ts
    JOIN tasks t ON ts.task_id = t.id
    JOIN users u ON ts.user_id = u.id
    ORDER BY ts.start_time DESC
  `)
};

// Initialize database
createTables();

// Helper functions
export const hashPassword = (password: string): string => {
  // In a real application, use bcrypt or similar
  return Buffer.from(password).toString('base64');
};

export const verifyPassword = (password: string, hash: string): boolean => {
  return Buffer.from(password).toString('base64') === hash;
};

export default db;
