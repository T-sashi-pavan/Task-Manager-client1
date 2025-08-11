import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { UserPlus, AlertCircle } from 'lucide-react';

const SignupForm: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { signup } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!name || !email || !password || !confirmPassword) {
      setError('All fields are required');
      setLoading(false);
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      setLoading(false);
      return;
    }

    const success = await signup(email, password, name);
    if (!success) {
      setError('User already exists');
    }
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="bg-red-100 dark:bg-red-900/20 border-2 border-red-500 p-3 flex items-center">
          <AlertCircle className="w-5 h-5 text-red-500 mr-2" />
          <span className="text-red-700 dark:text-red-400 font-medium">{error}</span>
        </div>
      )}

      <div>
        <label className="block text-sm font-bold text-gray-900 dark:text-white mb-2 uppercase tracking-wide">
          Full Name
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="command-input w-full p-3 font-medium"
          placeholder="Command Operator"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-bold text-gray-900 dark:text-white mb-2 uppercase tracking-wide">
          Email Address
        </label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="command-input w-full p-3 font-medium"
          placeholder="operator@command.center"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-bold text-gray-900 dark:text-white mb-2 uppercase tracking-wide">
          Password
        </label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="command-input w-full p-3 font-medium"
          placeholder="••••••••"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-bold text-gray-900 dark:text-white mb-2 uppercase tracking-wide">
          Confirm Password
        </label>
        <input
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          className="command-input w-full p-3 font-medium"
          placeholder="••••••••"
          required
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="command-button w-full p-3 flex items-center justify-center"
      >
        {loading ? (
          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
        ) : (
          <>
            <UserPlus className="w-5 h-5 mr-2" />
            Register User
          </>
        )}
      </button>
    </form>
  );
};

export default SignupForm;