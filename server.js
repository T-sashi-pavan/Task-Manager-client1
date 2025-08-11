const express = require('express');
const cors = require('cors');
const Database = require('better-sqlite3');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

// Create database file in project root
const dbPath = path.join(__dirname, 'taskmanager.db');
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
      project TEXT,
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
      t.project as category,
      t.time_tracked,
      t.created_at,
      t.updated_at,
      u.name as user_name,
      u.email as user_email
    FROM tasks t
    JOIN users u ON t.user_id = u.id
  `);
};

// Helper functions
const hashPassword = (password) => {
  return Buffer.from(password).toString('base64');
};

const verifyPassword = (password, hash) => {
  return Buffer.from(password).toString('base64') === hash;
};

// Prepared statements
const userOps = {
  create: db.prepare(`INSERT INTO users (email, name, password_hash) VALUES (?, ?, ?)`),
  findByEmail: db.prepare(`SELECT * FROM users WHERE email = ?`),
  findById: db.prepare(`SELECT * FROM users WHERE id = ?`),
  getAll: db.prepare(`SELECT id, email, name, created_at FROM users`),
  getStats: db.prepare(`SELECT * FROM task_statistics`)
};

const taskOps = {
  create: db.prepare(`INSERT INTO tasks (user_id, title, description, priority, status, project, time_tracked) VALUES (?, ?, ?, ?, ?, ?, ?)`),
  findByUserId: db.prepare(`SELECT * FROM tasks WHERE user_id = ?`),
  findById: db.prepare(`SELECT * FROM tasks WHERE id = ?`),
  update: db.prepare(`UPDATE tasks SET title = ?, description = ?, priority = ?, status = ?, project = ?, time_tracked = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ? AND user_id = ?`),
  updateTimeTracked: db.prepare(`UPDATE tasks SET time_tracked = time_tracked + ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?`),
  delete: db.prepare(`DELETE FROM tasks WHERE id = ? AND user_id = ?`),
  getAll: db.prepare(`SELECT * FROM task_details ORDER BY created_at DESC`),
  getByStatus: db.prepare(`SELECT * FROM tasks WHERE user_id = ? AND status = ?`),
  getByProject: db.prepare(`SELECT * FROM tasks WHERE user_id = ? AND project = ?`)
};

const sessionOps = {
  create: db.prepare(`INSERT INTO time_sessions (user_id, task_id, start_time, end_time, duration) VALUES (?, ?, ?, ?, ?)`),
  findByUserId: db.prepare(`SELECT * FROM time_sessions WHERE user_id = ? ORDER BY start_time DESC`),
  getAll: db.prepare(`SELECT ts.*, t.title as task_title, u.name as user_name FROM time_sessions ts JOIN tasks t ON ts.task_id = t.id JOIN users u ON ts.user_id = u.id ORDER BY ts.start_time DESC`)
};

// Initialize database
createTables();

// Middleware
app.use(cors());
app.use(express.json());

// Auth routes
app.post('/api/auth/signup', async (req, res) => {
  try {
    const { email, password, name } = req.body;
    
    // Check if user already exists
    const existingUser = userOps.findByEmail.get(email);
    if (existingUser) {
      return res.status(400).json({ success: false, message: 'User already exists' });
    }

    // Create new user
    const passwordHash = hashPassword(password);
    const result = userOps.create.run(email, name, passwordHash);
    
    if (result.lastInsertRowid) {
      const newUser = userOps.findById.get(result.lastInsertRowid);
      const user = {
        id: newUser.id.toString(),
        email: newUser.email,
        name: newUser.name,
        createdAt: newUser.created_at
      };
      res.status(201).json({ success: true, user });
    } else {
      res.status(400).json({ success: false, message: 'Failed to create user' });
    }
  } catch (error) {
    console.error('Signup error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = userOps.findByEmail.get(email);
    
    if (!user || !verifyPassword(password, user.password_hash)) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    const userData = {
      id: user.id.toString(),
      email: user.email,
      name: user.name,
      createdAt: user.created_at
    };
    
    res.json({ success: true, user: userData });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// User routes
app.get('/api/users', async (req, res) => {
  try {
    const users = userOps.getAll.all();
    res.json(users);
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

app.get('/api/users/stats', async (req, res) => {
  try {
    const stats = userOps.getStats.all();
    res.json(stats);
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Task routes
app.get('/api/tasks/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const tasks = taskOps.findByUserId.all(parseInt(userId));
    const formattedTasks = tasks.map(task => ({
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
    res.json(formattedTasks);
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

app.get('/api/tasks', async (req, res) => {
  try {
    const tasks = taskOps.getAll.all();
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

app.post('/api/tasks', async (req, res) => {
  try {
    const { userId, title, description, priority, status, project } = req.body;
    const result = taskOps.create.run(
      parseInt(userId),
      title,
      description,
      priority,
      status,
      project,
      0
    );

    if (result.lastInsertRowid) {
      const newTask = taskOps.findById.get(result.lastInsertRowid);
      const task = {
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
      res.status(201).json({ success: true, task });
    } else {
      res.status(400).json({ success: false, message: 'Failed to create task' });
    }
  } catch (error) {
    console.error('Create task error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

app.put('/api/tasks/:taskId', async (req, res) => {
  try {
    const { taskId } = req.params;
    const { userId, title, description, priority, status, project, timeTracked } = req.body;
    
    const currentTask = taskOps.findById.get(parseInt(taskId));
    if (!currentTask) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    const result = taskOps.update.run(
      title || currentTask.title,
      description || currentTask.description,
      priority || currentTask.priority,
      status || currentTask.status,
      project || currentTask.project,
      timeTracked !== undefined ? timeTracked : currentTask.time_tracked,
      parseInt(taskId),
      parseInt(userId)
    );

    if (result.changes > 0) {
      res.json({ success: true });
    } else {
      res.status(400).json({ success: false, message: 'Failed to update task' });
    }
  } catch (error) {
    console.error('Update task error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

app.delete('/api/tasks/:taskId', async (req, res) => {
  try {
    const { taskId } = req.params;
    const { userId } = req.body;
    const result = taskOps.delete.run(parseInt(taskId), parseInt(userId));
    
    if (result.changes > 0) {
      res.json({ success: true });
    } else {
      res.status(400).json({ success: false, message: 'Failed to delete task' });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

app.put('/api/tasks/:taskId/time', async (req, res) => {
  try {
    const { taskId } = req.params;
    const { additionalSeconds } = req.body;
    const result = taskOps.updateTimeTracked.run(additionalSeconds, parseInt(taskId));
    
    if (result.changes > 0) {
      res.json({ success: true });
    } else {
      res.status(400).json({ success: false, message: 'Failed to update time' });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Time session routes
app.get('/api/sessions/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const sessions = sessionOps.findByUserId.all(parseInt(userId));
    const formattedSessions = sessions.map(session => ({
      id: session.id.toString(),
      taskId: session.task_id.toString(),
      startTime: session.start_time,
      endTime: session.end_time,
      duration: session.duration,
      userId: session.user_id.toString()
    }));
    res.json(formattedSessions);
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

app.get('/api/sessions', async (req, res) => {
  try {
    const sessions = sessionOps.getAll.all();
    res.json(sessions);
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

app.post('/api/sessions', async (req, res) => {
  try {
    const { userId, taskId, startTime, endTime, duration } = req.body;
    const result = sessionOps.create.run(
      parseInt(userId),
      parseInt(taskId),
      startTime,
      endTime || null,
      duration
    );

    if (result.lastInsertRowid) {
      const session = {
        id: result.lastInsertRowid.toString(),
        taskId,
        startTime,
        endTime,
        duration,
        userId
      };
      res.status(201).json({ success: true, session });
    } else {
      res.status(400).json({ success: false, message: 'Failed to create session' });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Database file created at: ${dbPath}`);
});
