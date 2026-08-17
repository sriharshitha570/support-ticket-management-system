import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Plus, Ticket as TicketIcon, Loader2, RefreshCcw, ShieldCheck, User } from 'lucide-react';
import { FilterBar } from '../components/FilterBar.jsx';
import { TicketCard } from '../components/TicketCard.jsx';
import { TicketModal } from '../components/TicketModal.jsx';
import { CreateTicketForm } from '../components/CreateTicketForm.jsx';
import { fetchTickets } from '../services/ticketService.js';
import { setSelectedTicket } from '../store/slices/ticketSlice.js';

export function Dashboard() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { tickets, selectedTicket, filters, loading, error } = useSelector((state) => state.tickets);

  const [isCreateOpen, setIsCreateOpen] = useState(false);

  useEffect(() => {
    fetchTickets(dispatch, filters);
  }, [dispatch, filters.status, filters.priority, filters.category, filters.search]);

  const handleCardClick = (ticket) => {
    dispatch(setSelectedTicket(ticket));
  };

  const handleCloseModal = () => {
    dispatch(setSelectedTicket(null));
  };

  const handleRefresh = () => {
    fetchTickets(dispatch, filters);
  };

  const isAgent = user?.role === 'agent' || user?.role === 'admin';

  return (
    <div className="main-content">
      <div className="dashboard-header">
        <div className="dashboard-title-group">
          <h1>Support Ticket Dashboard</h1>
          <p>
            {isAgent ? (
              <span>Agent View: Viewing all submitted support tickets across system</span>
            ) : (
              <span>Customer View: Viewing your personal support requests and updates</span>
            )}
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          <button className="btn-secondary" onClick={handleRefresh} title="Refresh ticket list">
            <RefreshCcw size={15} className={loading ? 'spinner' : ''} />
            <span>Refresh</span>
          </button>

          <button className="btn-primary" onClick={() => setIsCreateOpen(true)} style={{ width: 'auto' }}>
            <Plus size={16} />
            <span>New Ticket</span>
          </button>
        </div>
      </div>

      {error && (
        <div className="alert-box alert-error">
          <span>{error}</span>
        </div>
      )}

      {/* FILTER BAR */}
      <FilterBar />

      {/* TICKET LIST */}
      {loading && tickets.length === 0 ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem 0' }}>
          <Loader2 size={32} className="spinner" color="#2563eb" />
        </div>
      ) : tickets.length > 0 ? (
        <div className="tickets-grid">
          {tickets.map((ticket) => (
            <TicketCard key={ticket._id} ticket={ticket} onClick={handleCardClick} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <TicketIcon size={40} className="empty-icon" />
          <h3 className="empty-title">No tickets found</h3>
          <p className="empty-text">
            {filters.search || filters.status !== 'all' || filters.priority !== 'all'
              ? 'Try adjusting your search query or filters above.'
              : 'Click "New Ticket" above to submit your first support request.'}
          </p>
        </div>
      )}

      {/* CREATE TICKET MODAL */}
      {isCreateOpen && (
        <div className="modal-overlay" onClick={() => setIsCreateOpen(false)}>
          <div className="modal-container" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">Create New Support Ticket</h2>
              <button className="btn-close" onClick={() => setIsCreateOpen(false)}>
                ✕
              </button>
            </div>
            <div className="modal-body">
              <CreateTicketForm onClose={() => setIsCreateOpen(false)} />
            </div>
          </div>
        </div>
      )}

      {/* VIEW / EDIT TICKET MODAL */}
      {selectedTicket && (
        <TicketModal ticket={selectedTicket} onClose={handleCloseModal} />
      )}
    </div>
  );
}
