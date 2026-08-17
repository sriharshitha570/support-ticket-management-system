import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { UserPlus, Loader2, User, ShieldCheck } from 'lucide-react';
import { registerUser } from '../services/authService.js';

export function Register({ onSwitchToLogin }) {
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.auth);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('customer');

  const handleSubmit = async (e) => {
    e.preventDefault();
    await registerUser(dispatch, { name, email, password, role });
  };

  return (
    <div className="auth-page-container">
      <div className="auth-card">
        <div className="auth-header">
          <h1 className="auth-title">Create an Account</h1>
          <p className="auth-subtitle">Join the support ticket portal</p>
        </div>

        {error && <div className="alert-box alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input
              type="text"
              className="form-input"
              placeholder="e.g., Alex Johnson"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              className="form-input"
              placeholder="alex@company.com"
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
              placeholder="At least 6 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Account Role</label>
            <div className="role-selector-grid">
              <div
                className={`role-option-card ${role === 'customer' ? 'active' : ''}`}
                onClick={() => setRole('customer')}
              >
                <User size={20} color={role === 'customer' ? '#2563eb' : '#64748b'} />
                <span className="role-option-title">Customer</span>
                <span className="role-option-desc">Submit & track tickets</span>
              </div>

              <div
                className={`role-option-card ${role === 'agent' ? 'active' : ''}`}
                onClick={() => setRole('agent')}
              >
                <ShieldCheck size={20} color={role === 'agent' ? '#2563eb' : '#64748b'} />
                <span className="role-option-title">Support Agent</span>
                <span className="role-option-desc">Manage & close tickets</span>
              </div>
            </div>
          </div>

          <button type="submit" className="btn-primary" disabled={loading} style={{ marginTop: '0.75rem' }}>
            {loading ? (
              <>
                <Loader2 size={16} className="spinner" />
                <span>Creating Account...</span>
              </>
            ) : (
              <>
                <UserPlus size={16} />
                <span>Register Account</span>
              </>
            )}
          </button>
        </form>

        <div className="auth-footer">
          Already have an account?{' '}
          <a href="#" className="auth-link" onClick={(e) => { e.preventDefault(); onSwitchToLogin(); }}>
            Sign in
          </a>
        </div>
      </div>
    </div>
  );
}
