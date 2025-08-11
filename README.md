# Task Manager Application

A comprehensive full-stack task management application built with React, TypeScript, and SQLite. Features time tracking, analytics, user authentication, and a modern dark/light theme interface.

## 🌐 Live Demo

**🚀 [Try the Application Live](https://task-manager-client1.vercel.app/)**

## 🚀 Features

### Core Functionality
- **Task Management**: Create, edit, delete, and organize tasks with priorities and projects
- **Time Tracking**: Built-in timer with session recording and task-specific time logging
- **User Authentication**: Secure signup/login system with password hashing
- **Analytics & Reports**: Visual charts showing productivity metrics and task distributions
- **Theme Support**: Dark/light mode toggle with system preference detection
- **Responsive Design**: Mobile-friendly interface built with Tailwind CSS

### Advanced Features
- **Real-time Updates**: Live timer with persistent sessions
- **Data Export**: Generate PDF reports with charts and statistics
- **Project Organization**: Group tasks by projects for better organization
- **Task Filtering**: Filter by status, priority, and project
- **Audio Notifications**: Alarm system for task reminders
- **Quick Actions**: Dashboard with recent tasks and quick stats

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern React with hooks and context
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icon library
- **Recharts** - Data visualization and charts
- **html2canvas & jsPDF** - Report generation

### Backend
- **Node.js** - Server runtime
- **Express.js** - Web framework
- **SQLite** - Lightweight database
- **better-sqlite3** - High-performance SQLite driver
- **CORS** - Cross-origin resource sharing

### Development Tools
- **ESLint** - Code linting
- **PostCSS** - CSS processing
- **Concurrently** - Run multiple commands

## 📁 Project Structure

```
project/
├── src/
│   ├── components/
│   │   ├── Analytics/         # Charts and analytics views
│   │   ├── Auth/             # Login and signup forms
│   │   ├── Dashboard/        # Main dashboard and sidebar
│   │   ├── Reports/          # Report generation components
│   │   ├── Tasks/            # Task management components
│   │   └── Timer/            # Time tracking components
│   ├── contexts/             # React context providers
│   │   ├── AuthContext.tsx   # User authentication state
│   │   ├── TaskContext.tsx   # Task management state
│   │   ├── ThemeContext.tsx  # Theme (dark/light) state
│   │   └── TimeContext.tsx   # Time tracking state
│   ├── services/             # API and external services
│   │   ├── alarmService.ts   # Audio notification service
│   │   ├── apiService.ts     # Backend API communication
│   │   └── databaseService.ts # Database operations
│   └── utils/                # Utility functions
├── server.cjs                # Express backend server
├── server.js                 # ES module version (alternative)
├── taskmanager.db           # SQLite database file
└── package.json             # Dependencies and scripts
```

## 🗄️ Database Schema

### Tables
- **users**: User accounts with authentication
- **tasks**: Task details with priority, status, and project categorization
- **time_sessions**: Time tracking records with start/end times

### Views
- **task_statistics**: Aggregated user productivity metrics
- **task_details**: Complete task information with user details

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd project
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development servers**
   
   Option 1: Run both frontend and backend together
   ```bash
   npm run dev:full
   ```
   
   Option 2: Run separately
   ```bash
   # Terminal 1 - Backend server
   npm run server
   
   # Terminal 2 - Frontend development server
   npm run dev
   ```

### Access the Application
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3001

## 📊 API Endpoints

### Authentication
- `POST /api/auth/signup` - Create new user account
- `POST /api/auth/login` - User login

### Tasks
- `GET /api/tasks/:userId` - Get user's tasks
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

### Time Sessions
- `GET /api/time-sessions/:userId` - Get user's time sessions
- `POST /api/time-sessions` - Create time session
- `PUT /api/time-sessions/:id` - Update time session

### Statistics
- `GET /api/stats/:userId` - Get user statistics

## 🎨 Themes and Customization

The application supports both dark and light themes with automatic system preference detection. Theme settings are persisted across sessions.

### Color Scheme
- **Primary**: Orange (#F97316)
- **Dark Mode**: Gray-900 background
- **Light Mode**: Gray-100 background

## 📱 Responsive Design

The application is fully responsive and optimized for:
- Desktop computers
- Tablets
- Mobile phones

## 🔧 Development Scripts

```bash
# Start development server
npm run dev

# Start backend server
npm run server

# Run both frontend and backend
npm run dev:full

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## 🗃️ Database Management

The SQLite database (`taskmanager.db`) is automatically created when the server starts. For database management:

- **View Database**: Use the included `view-database.cjs` script
- **Database Migration**: Use `migrate-db.cjs` for schema updates
- **Fresh Database**: Delete `taskmanager.db` to recreate

## 🔒 Security Features

- Password hashing for user authentication
- User-specific data isolation
- Input validation and sanitization
- CORS configuration for API security

## � Analytics Features

### Charts Available
- **Productivity Chart**: Daily task completion trends
- **Task Distribution**: Pie chart of task statuses
- **Time by Project**: Bar chart showing time allocation

### Metrics Tracked
- Total tasks created
- Tasks completed
- Time tracked per task/project
- Daily productivity trends

## 🌍 Deployment

The application is deployed and available at:

- **Frontend (Vercel)**: [https://task-manager-client1.vercel.app/](https://task-manager-client1.vercel.app/)
- **Backend (Render)**: [https://task-manager-client1.onrender.com](https://task-manager-client1.onrender.com)
- **API Endpoints**: [https://task-manager-client1.onrender.com/api](https://task-manager-client1.onrender.com/api)

## 🚧 Future Enhancements

- Real-time collaboration features
- Calendar integration
- Mobile app development
- Advanced reporting features
- Team management capabilities

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🐛 Known Issues

- Time tracking may need manual synchronization on page refresh
- Large datasets may impact chart rendering performance

## 📞 Support

For issues and questions, please create an issue in the repository or contact the development team.

---

**Made with ❤️ using React, TypeScript, and SQLite**
