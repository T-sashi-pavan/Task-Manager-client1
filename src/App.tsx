import React from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { TaskProvider } from './contexts/TaskContext';
import { TimeProvider } from './contexts/TimeContext';
import { ThemeProvider } from './contexts/ThemeContext';
import AuthPage from './components/Auth/AuthPage';
import Dashboard from './components/Dashboard/Dashboard';
import AlarmTester from './components/AlarmTester';
import './App.css';

function AppContent() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex items-center justify-center">
        <div className="animate-pulse">
          <div className="w-12 h-12 bg-orange-500 rounded-sm"></div>
        </div>
      </div>
    );
  }

  return (
    <>
      {user ? <Dashboard /> : <AuthPage />}
      {user && <AlarmTester />}
    </>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <TaskProvider>
          <TimeProvider>
            <AppContent />
          </TimeProvider>
        </TaskProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;