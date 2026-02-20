import React, { useState } from 'react';
import { login, register } from '../lib/auth';
import type { Role } from '../types/auth';

interface AuthProps {
  onAuth: () => void;
}

export default function AuthPage({ onAuth }: AuthProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<Role>('user');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLogin) {
      const user = login(username, password);
      if (user) {
        onAuth();
      } else {
        setError('Invalid credentials');
      }
    } else {
      register(username, password, role);
      onAuth();
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="w-full max-w-md p-8 bg-white rounded-lg shadow">
        <h2 className="text-2xl font-bold mb-6 text-blue-700 text-center">{isLogin ? 'Login' : 'Register'}</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={e => setUsername(e.target.value)}
            required
            className="border rounded px-3 py-2 focus:outline-none focus:ring focus:border-blue-400"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
            className="border rounded px-3 py-2 focus:outline-none focus:ring focus:border-blue-400"
          />
          {!isLogin && (
            <select
              value={role}
              onChange={e => setRole(e.target.value as Role)}
              className="border rounded px-3 py-2 focus:outline-none focus:ring focus:border-blue-400"
            >
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
          )}
          <button
            type="submit"
            className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
          >{isLogin ? 'Login' : 'Register'}</button>
        </form>
        <button
          className="mt-4 text-blue-600 hover:underline w-full"
          onClick={() => { setIsLogin(!isLogin); setError(''); }}
        >
          {isLogin ? 'Need an account? Register' : 'Already have an account? Login'}
        </button>
        {error && <div className="mt-2 text-red-600 text-center">{error}</div>}
      </div>
    </div>
  );
}
