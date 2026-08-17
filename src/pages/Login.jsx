import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { LogIn, Loader2, ShieldCheck, User } from 'lucide-react';
import { loginUser, seedDemoAccounts } from '../services/authService.js';

export function Login({ onSwitchToRegister }) {
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.auth);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    await loginUser(dispatch, { email, password });
  };

  const handleDemoLogin = async (demoEmail) => {
    await seedDemoAccounts();
    await loginUser(dispatch, { email: demoEmail, password: 'password123' });
  };

  return (
    <div className="auth-page-container">
      <div className="auth-card">
        <div className="auth-header">
          <h1 className="auth-title">Welcome Back</h1>
          <p className="auth-subtitle">Log in to manage your support tickets</p>
        </div>

        {error && <div className="alert-box alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              className="form-input"
              placeholder="name@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-input"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn-primary" disabled={loading} style={{ marginTop: '0.5rem' }}>
            {loading ? (
              <>
                <Loader2 size={16} className="spinner" />
                <span>Signing in...</span>
              </>
            ) : (
              <>
                <LogIn size={16} />
                <span>Sign In</span>
              </>
            )}
          </button>
        </form>

        <div className="demo-account-box">
          <div className="demo-title">Quick Demo Login (One-Click)</div>
          <div className="demo-btns">
            <button
              type="button"
              className="btn-demo"
              onClick={() => handleDemoLogin('customer@demo.com')}
              disabled={loading}
            >
              <User size={12} style={{ display: 'inline', marginRight: 4 }} />
              Customer Demo
            </button>
            <button
              type="button"
              className="btn-demo"
              onClick={() => handleDemoLogin('agent@demo.com')}
              disabled={loading}
            >
              <ShieldCheck size={12} style={{ display: 'inline', marginRight: 4 }} />
              Agent Demo
            </button>
          </div>
        </div>

        <div className="auth-footer">
          Don't have an account?{' '}
          <a href="#" className="auth-link" onClick={(e) => { e.preventDefault(); onSwitchToRegister(); }}>
            Register here
          </a>
        </div>
      </div>
    </div>
  );
}
