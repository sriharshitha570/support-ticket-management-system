import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice.js';
import ticketReducer from './slices/ticketSlice.js';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    tickets: ticketReducer,
  },
  // EXPLICIT REQUIREMENT: "Redux (WITHOUT redux-thunk or redux-saga)"
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      thunk: false,
      serializableCheck: false,
    }),
});
