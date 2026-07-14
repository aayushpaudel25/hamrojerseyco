'use client';

import { useState, useEffect } from 'react';
import { Lock, LogOut, Package, Plus, BarChart3 } from 'lucide-react';
import styles from './admin.module.css';

const ADMIN_PASSWORD = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || 'hamrojersey2025';

interface AdminLayoutProps {
  children: React.ReactNode;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function AdminAuthGate({ children }: { children: React.ReactNode }) {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const saved = sessionStorage.getItem('admin_auth');
    if (saved === 'true') setAuthenticated(true);
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setAuthenticated(true);
      sessionStorage.setItem('admin_auth', 'true');
    } else {
      setError('Incorrect password');
      setTimeout(() => setError(''), 3000);
    }
  };

  if (!authenticated) {
    return (
      <div className={styles.loginPage}>
        <form className={styles.loginCard} onSubmit={handleLogin}>
          <div className={styles.loginIcon}>
            <Lock size={32} />
          </div>
          <h1 className={styles.loginTitle}>Admin Access</h1>
          <p className={styles.loginDesc}>Enter admin password to continue</p>
          <input
            type="password"
            className="input"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            autoFocus
            id="admin-password"
          />
          {error && <p className={styles.loginError}>{error}</p>}
          <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }} id="admin-login-btn">
            Login
          </button>
        </form>
      </div>
    );
  }

  return <>{children}</>;
}

export function AdminLayout({ children, activeTab, onTabChange }: AdminLayoutProps) {
  const handleLogout = () => {
    sessionStorage.removeItem('admin_auth');
    window.location.reload();
  };

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: <BarChart3 size={18} /> },
    { id: 'products', label: 'Products', icon: <Package size={18} /> },
    { id: 'add', label: 'Add Product', icon: <Plus size={18} /> },
  ];

  return (
    <div className={styles.adminLayout}>
      <header className={styles.adminHeader}>
        <div className={styles.adminHeaderInner}>
          <h1 className={styles.adminLogo}>HJC Admin</h1>
          <button onClick={handleLogout} className={styles.logoutBtn} id="admin-logout-btn">
            <LogOut size={16} /> Logout
          </button>
        </div>
      </header>

      <nav className={styles.adminNav}>
        <div className={styles.adminNavInner}>
          {tabs.map(tab => (
            <button
              key={tab.id}
              className={`${styles.navTab} ${activeTab === tab.id ? styles.navTabActive : ''}`}
              onClick={() => onTabChange(tab.id)}
              id={`admin-tab-${tab.id}`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </nav>

      <main className={styles.adminMain}>
        {children}
      </main>
    </div>
  );
}
