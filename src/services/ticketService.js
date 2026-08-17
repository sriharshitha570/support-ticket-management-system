import { api } from './api.js';
import {
  setTicketsLoading,
  setActionLoading,
  setTickets,
  addTicketSuccess,
  updateTicketSuccess,
  deleteTicketSuccess,
  setTicketError,
} from '../store/slices/ticketSlice.js';

export async function fetchTickets(dispatch, filters = {}) {
  try {
    dispatch(setTicketsLoading(true));
    const params = new URLSearchParams();

    if (filters.status && filters.status !== 'all') params.append('status', filters.status);
    if (filters.priority && filters.priority !== 'all') params.append('priority', filters.priority);
    if (filters.category && filters.category !== 'all') params.append('category', filters.category);
    if (filters.search && filters.search.trim() !== '') params.append('search', filters.search);

    const response = await api.get(`/tickets?${params.toString()}`);
    dispatch(setTickets(response.data));
  } catch (error) {
    const message = error.response?.data?.message || 'Failed to fetch support tickets.';
    dispatch(setTicketError(message));
  }
}

export async function createTicket(dispatch, ticketData) {
  try {
    dispatch(setActionLoading(true));
    const response = await api.post('/tickets', ticketData);
    dispatch(addTicketSuccess(response.data));
    return { success: true, ticket: response.data };
  } catch (error) {
    const message = error.response?.data?.message || 'Failed to create ticket.';
    dispatch(setTicketError(message));
    return { success: false, error: message };
  }
}

export async function updateTicketStatus(dispatch, ticketId, updatePayload) {
  try {
    dispatch(setActionLoading(true));
    const response = await api.patch(`/tickets/${ticketId}/status`, updatePayload);
    dispatch(updateTicketSuccess(response.data));
    return { success: true, ticket: response.data };
  } catch (error) {
    const message = error.response?.data?.message || 'Failed to update ticket status.';
    dispatch(setTicketError(message));
    return { success: false, error: message };
  }
}

export async function addTicketComment(dispatch, ticketId, text) {
  try {
    dispatch(setActionLoading(true));
    const response = await api.post(`/tickets/${ticketId}/comments`, { text });
    dispatch(updateTicketSuccess(response.data));
    return { success: true, ticket: response.data };
  } catch (error) {
    const message = error.response?.data?.message || 'Failed to submit comment.';
    dispatch(setTicketError(message));
    return { success: false, error: message };
  }
}

export async function deleteTicket(dispatch, ticketId) {
  try {
    dispatch(setActionLoading(true));
    await api.delete(`/tickets/${ticketId}`);
    dispatch(deleteTicketSuccess(ticketId));
    return { success: true };
  } catch (error) {
    const message = error.response?.data?.message || 'Failed to delete ticket.';
    dispatch(setTicketError(message));
    return { success: false, error: message };
  }
}
