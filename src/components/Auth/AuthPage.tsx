import React, { useState } from 'react';
import { Terminal, Shield } from 'lucide-react';
import LoginForm from './LoginForm';
import SignupForm from './SignupForm';

const AuthPage: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex">
      {/* Left Side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-black text-white flex-col justify-center items-center p-12">
        <div className="max-w-md text-center">
          <div className="flex items-center justify-center mb-8">
            <Terminal className="w-16 h-16 text-orange-500 mr-4" />
            <Shield className="w-16 h-16 text-orange-500" />
          </div>
          <h1 className="text-4xl font-black mb-6 uppercase tracking-wide">
            Command Center
          </h1>
          <p className="text-xl font-medium mb-8 text-gray-300">
            Your Ultimate Productivity Hub
          </p>
          <div className="space-y-4 text-left">
            <div className="border-l-4 border-orange-500 pl-4">
              <h3 className="font-bold text-lg">TASK MANAGEMENT</h3>
              <p className="text-gray-400">Organize and track your workflow</p>
            </div>
            <div className="border-l-4 border-orange-500 pl-4">
              <h3 className="font-bold text-lg">TIME TRACKING</h3>
              <p className="text-gray-400">Monitor productivity in real-time</p>
            </div>
            <div className="border-l-4 border-orange-500 pl-4">
              <h3 className="font-bold text-lg">ANALYTICS</h3>
              <p className="text-gray-400">Data-driven performance insights</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Auth Forms */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <div className="command-card p-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-black uppercase tracking-wide text-gray-900 dark:text-white">
                {isLogin ? 'System Access' : 'Register User'}
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                {isLogin ? 'Enter credentials to continue' : 'Create new account'}
              </p>
            </div>

            {isLogin ? <LoginForm /> : <SignupForm />}

            <div className="mt-6 text-center">
              <button
                onClick={() => setIsLogin(!isLogin)}
                className="text-orange-500 hover:text-orange-600 font-semibold uppercase tracking-wide text-sm"
              >
                {isLogin ? 'Create Account' : 'Already Registered?'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;