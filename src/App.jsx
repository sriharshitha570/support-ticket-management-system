import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Header } from './components/Header.jsx';
import { Login } from './pages/Login.jsx';
import { Register } from './pages/Register.jsx';
import { Dashboard } from './pages/Dashboard.jsx';
import { fetchCurrentUser } from './services/authService.js';

export default function App() {
  const dispatch = useDispatch();
  const { isAuthenticated, token } = useSelector((state) => state.auth);
  const [authView, setAuthView] = useState('login');

  useEffect(() => {
    if (token) {
      fetchCurrentUser(dispatch);
    }
  }, [dispatch, token]);

  return (
    <div className="app-layout">
      <Header />

      {isAuthenticated ? (
        <Dashboard />
      ) : authView === 'login' ? (
        <Login onSwitchToRegister={() => setAuthView('register')} />
      ) : (
        <Register onSwitchToLogin={() => setAuthView('login')} />
      )}
    </div>
  );
}
