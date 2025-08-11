const Database = require('better-sqlite3');
const path = require('path');

// Create new database with correct schema
const dbPath = path.join(__dirname, 'taskmanager_new.db');
const db = Database(dbPath);

console.log('Creating new database with updated schema...');

// Users table
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    name TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

// Tasks table with alarm_time and without project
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

// Create view for enhanced task details
db.exec(`
  CREATE VIEW IF NOT EXISTS task_details AS
  SELECT 
    t.*,
    u.name as user_name,
    u.email as user_email,
    (SELECT SUM(duration) FROM time_sessions WHERE task_id = t.id) as total_session_time
  FROM tasks t
  LEFT JOIN users u ON t.user_id = u.id
`);

console.log('Database created successfully!');

// Show the schema
console.log('\nTasks table schema:');
const schema = db.prepare('PRAGMA table_info(tasks)').all();
schema.forEach(col => {
  console.log(`- ${col.name}: ${col.type} (nullable: ${col.notnull === 0})`);
});

db.close();
console.log('\nNew database saved as: taskmanager_new.db');
console.log('To use it, rename it to taskmanager.db when ready.');
