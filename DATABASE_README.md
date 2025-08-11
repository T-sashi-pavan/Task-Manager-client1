# Task Manager with SQLite Database

This project now includes a SQLite database integration that stores all user data, tasks, and time tracking information.

## Database Setup

The database (`taskmanager.db`) will be automatically created in the project root when you first run the server.

## Database Schema

### Tables:

1. **users** - User accounts and authentication
   - id, email, name, password_hash, created_at, updated_at

2. **tasks** - Task management
   - id, user_id, title, description, priority, status, project, time_tracked, created_at, updated_at

3. **time_sessions** - Time tracking sessions
   - id, user_id, task_id, start_time, end_time, duration, created_at

### Views:

1. **task_statistics** - User statistics summary
   - user_id, user_name, email, total_tasks, completed_tasks, in_progress_tasks, incomplete_tasks, total_time_tracked

2. **task_details** - Complete task information with user details
   - All task fields plus user information

## Running the Application

### Option 1: Run both server and client together
```bash
npm run dev:full
```

### Option 2: Run separately
```bash
# Terminal 1 - Start the backend server
npm run server

# Terminal 2 - Start the frontend
npm run dev
```

## Database Browser

To view the database contents:

1. Download and install [DB Browser for SQLite](https://sqlitebrowser.org/)
2. Open DB Browser for SQLite
3. Click "Open Database"
4. Navigate to your project folder and select `taskmanager.db`
5. You can now browse all tables and data

## Database Features

- **User Registration/Login**: All user accounts are stored in the database
- **Task Management**: Tasks are linked to users and stored with full details
- **Time Tracking**: All time sessions are recorded with start/end times
- **Statistics Views**: Pre-built views for easy reporting
- **Data Integrity**: Foreign key constraints ensure data consistency

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user

### Users
- `GET /api/users` - Get all users
- `GET /api/users/stats` - Get user statistics

### Tasks
- `GET /api/tasks/:userId` - Get user's tasks
- `GET /api/tasks` - Get all tasks (admin view)
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/:taskId` - Update task
- `DELETE /api/tasks/:taskId` - Delete task
- `PUT /api/tasks/:taskId/time` - Update task time

### Time Sessions
- `GET /api/sessions/:userId` - Get user's time sessions
- `GET /api/sessions` - Get all time sessions
- `POST /api/sessions` - Create time session

## Database Migration

If you were using the localStorage version before, your data will not automatically migrate. The application now stores everything in the SQLite database for better reliability and functionality.

## Backup

To backup your data:
1. Copy the `taskmanager.db` file to a safe location
2. Or use DB Browser for SQLite to export data to CSV/SQL

## Development

The database uses better-sqlite3 for synchronous operations and performance. All database operations are wrapped in prepared statements for security and efficiency.
