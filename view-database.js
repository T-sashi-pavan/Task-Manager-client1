const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, 'taskmanager.db');
const db = new Database(dbPath);

console.log('=== Task Manager Database Contents ===\n');

// Check users table
console.log('USERS:');
const users = db.prepare('SELECT * FROM users').all();
console.table(users);

// Check tasks table
console.log('\nTASKS:');
const tasks = db.prepare('SELECT * FROM tasks').all();
console.table(tasks);

// Check time sessions table
console.log('\nTIME SESSIONS:');
const sessions = db.prepare('SELECT * FROM time_sessions').all();
console.table(sessions);

// Check statistics view
console.log('\nUSER STATISTICS:');
const stats = db.prepare('SELECT * FROM task_statistics').all();
console.table(stats);

// Check task details view
console.log('\nTASK DETAILS:');
const taskDetails = db.prepare('SELECT * FROM task_details').all();
console.table(taskDetails);

db.close();
console.log('\n=== Database inspection complete ===');
