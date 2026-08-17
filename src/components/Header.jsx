import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Ticket, LogOut, ShieldCheck, User as UserIcon } from 'lucide-react';
import { logoutUser } from '../services/authService.js';

export function Header() {
  const dispatch = useDispatch();
  const { user, isAuthenticated } = useSelector((state) => state.auth);

  const handleLogout = () => {
    logoutUser(dispatch);
  };

  return (
    <header className="app-header">
      <div className="brand-section">
        <div className="brand-icon">
          <Ticket size={22} />
        </div>
        <div>
          <span className="brand-title">Support Desk</span>
          <span className="brand-badge">PRO v1.0</span>
        </div>
      </div>

      {isAuthenticated && user && (
        <div className="user-nav-section">
          <div className="user-profile-box">
            <div className="user-avatar">
              {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
            </div>
            <div className="user-info">
              <span className="user-name">{user.name}</span>
              <span className={`role-badge ${user.role}`}>
                {user.role === 'agent' ? (
                  <>
                    <ShieldCheck size={10} style={{ display: 'inline', marginRight: 2 }} />
                    Agent
                  </>
                ) : (
                  <>
                    <UserIcon size={10} style={{ display: 'inline', marginRight: 2 }} />
                    Customer
                  </>
                )}
              </span>
            </div>
          </div>

          <button className="btn-logout" onClick={handleLogout} title="Log out of system">
            <LogOut size={16} />
            <span>Logout</span>
          </button>
        </div>
      )}
    </header>
  );
}
