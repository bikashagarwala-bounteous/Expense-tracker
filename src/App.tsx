
import { useState } from 'react';
import AuthPage from './pages/AuthPage';
import { getCurrentUser, logout } from './lib/auth';
import UserDashboard from './pages/UserDashboard';
import AdminDashboard from './pages/AdminDashboard';
import TransactionsPage from './pages/TransactionsPage';
import type { User } from './types/auth';

type Page = 'dashboard' | 'transactions';

export default function App() {
  const [user, setUser] = useState<User | null>(() => getCurrentUser());
  const [page, setPage] = useState<Page>('dashboard');

  const handleAuth = () => {
    setUser(getCurrentUser());
    setPage('dashboard');
  };

  const handleLogout = () => {
    logout();
    setUser(null);
    setPage('dashboard');
  };

  if (!user) {
    return <AuthPage onAuth={handleAuth} />;
  }

  if (user.role === 'admin') {
    return (
      <div>
        <button onClick={handleLogout}>Logout</button>
        <AdminDashboard user={user} />
      </div>
    );
  }

  // User role
  if (page === 'dashboard') {
    return (
      <div>
        <button onClick={handleLogout}>Logout</button>
        <UserDashboard user={user} />
        <button onClick={() => setPage('transactions')}>View More</button>
      </div>
    );
  }
  if (page === 'transactions') {
    return (
      <div>
        <button onClick={() => setPage('dashboard')}>Back</button>
        <TransactionsPage user={user} />
      </div>
    );
  }
  return null;
}