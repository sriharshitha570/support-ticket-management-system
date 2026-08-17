import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  tickets: [],
  selectedTicket: null,
  filters: {
    status: 'all',
    priority: 'all',
    search: '',
    category: 'all',
  },
  loading: false,
  actionLoading: false,
  error: null,
};

const ticketSlice = createSlice({
  name: 'tickets',
  initialState,
  reducers: {
    setTicketsLoading: (state, action) => {
      state.loading = action.payload;
      if (action.payload) {
        state.error = null;
      }
    },
    setActionLoading: (state, action) => {
      state.actionLoading = action.payload;
    },
    setTickets: (state, action) => {
      state.loading = false;
      state.tickets = action.payload;
      state.error = null;
    },
    setSelectedTicket: (state, action) => {
      state.selectedTicket = action.payload;
    },
    addTicketSuccess: (state, action) => {
      state.actionLoading = false;
      state.tickets.unshift(action.payload);
      state.error = null;
    },
    updateTicketSuccess: (state, action) => {
      state.actionLoading = false;
      const index = state.tickets.findIndex(t => t._id === action.payload._id);
      if (index !== -1) {
        state.tickets[index] = action.payload;
      }
      if (state.selectedTicket?._id === action.payload._id) {
        state.selectedTicket = action.payload;
      }
      state.error = null;
    },
    deleteTicketSuccess: (state, action) => {
      state.actionLoading = false;
      state.tickets = state.tickets.filter(t => t._id !== action.payload);
      if (state.selectedTicket?._id === action.payload) {
        state.selectedTicket = null;
      }
      state.error = null;
    },
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    resetFilters: (state) => {
      state.filters = {
        status: 'all',
        priority: 'all',
        search: '',
        category: 'all',
      };
    },
    setTicketError: (state, action) => {
      state.loading = false;
      state.actionLoading = false;
      state.error = action.payload;
    },
    clearTicketError: (state) => {
      state.error = null;
    },
  },
});

export const {
  setTicketsLoading,
  setActionLoading,
  setTickets,
  setSelectedTicket,
  addTicketSuccess,
  updateTicketSuccess,
  deleteTicketSuccess,
  setFilters,
  resetFilters,
  setTicketError,
  clearTicketError,
} = ticketSlice.actions;

export default ticketSlice.reducer;
