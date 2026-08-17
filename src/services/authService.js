import { api } from './api.js';
import {
  setAuthLoading,
  authSuccess,
  setAuthError,
  setUserProfile,
  logout as logoutAction,
} from '../store/slices/authSlice.js';
import { resetFilters } from '../store/slices/ticketSlice.js';

export async function loginUser(dispatch, credentials) {
  try {
    dispatch(setAuthLoading(true));
    const response = await api.post('/auth/login', credentials);
    const { user, token } = response.data;
    dispatch(authSuccess({ user, token }));
    return { success: true, user };
  } catch (error) {
    const message = error.response?.data?.message || 'Login failed. Please check credentials.';
    dispatch(setAuthError(message));
    return { success: false, error: message };
  }
}

export async function registerUser(dispatch, userData) {
  try {
    dispatch(setAuthLoading(true));
    const response = await api.post('/auth/register', userData);
    const { user, token } = response.data;
    dispatch(authSuccess({ user, token }));
    return { success: true, user };
  } catch (error) {
    const message = error.response?.data?.message || 'Registration failed.';
    dispatch(setAuthError(message));
    return { success: false, error: message };
  }
}

export async function fetchCurrentUser(dispatch) {
  try {
    dispatch(setAuthLoading(true));
    const response = await api.get('/auth/me');
    dispatch(setUserProfile(response.data.user));
    dispatch(setAuthLoading(false));
  } catch (error) {
    dispatch(logoutAction());
  }
}

export async function seedDemoAccounts() {
  try {
    await api.post('/auth/seed');
  } catch (err) {
    console.error('Seed error:', err);
  }
}

export function logoutUser(dispatch) {
  dispatch(logoutAction());
  dispatch(resetFilters());
}
