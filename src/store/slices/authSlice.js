import { createSlice } from '@reduxjs/toolkit';

const storedToken = typeof window !== 'undefined' ? localStorage.getItem('ticket_app_token') : null;
const storedUser = typeof window !== 'undefined' ? localStorage.getItem('ticket_app_user') : null;

let initialUser = null;
if (storedUser) {
  try {
    initialUser = JSON.parse(storedUser);
  } catch {
    initialUser = null;
  }
}

const initialState = {
  user: initialUser,
  token: storedToken,
  isAuthenticated: !!storedToken && !!initialUser,
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setAuthLoading: (state, action) => {
      state.loading = action.payload;
      if (action.payload) {
        state.error = null;
      }
    },
    authSuccess: (state, action) => {
      state.loading = false;
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.isAuthenticated = true;
      state.error = null;

      localStorage.setItem('ticket_app_token', action.payload.token);
      localStorage.setItem('ticket_app_user', JSON.stringify(action.payload.user));
    },
    setUserProfile: (state, action) => {
      state.user = action.payload;
      state.isAuthenticated = true;
      localStorage.setItem('ticket_app_user', JSON.stringify(action.payload));
    },
    setAuthError: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    clearAuthError: (state) => {
      state.error = null;
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.loading = false;
      state.error = null;

      localStorage.removeItem('ticket_app_token');
      localStorage.removeItem('ticket_app_user');
    },
  },
});

export const {
  setAuthLoading,
  authSuccess,
  setUserProfile,
  setAuthError,
  clearAuthError,
  logout,
} = authSlice.actions;

export default authSlice.reducer;
