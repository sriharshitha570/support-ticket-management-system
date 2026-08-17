import React from 'react';
import { Clock, MessageSquare, User, AlertCircle, CheckCircle2, RefreshCw } from 'lucide-react';

export function TicketCard({ ticket, onClick }) {
  const getStatusIcon = (status) => {
    switch (status) {
      case 'open':
        return <AlertCircle size={12} />;
      case 'in-progress':
        return <RefreshCw size={12} className="spinner" />;
      case 'closed':
        return <CheckCircle2 size={12} />;
      default:
        return null;
    }
  };

  const formatDate = (isoString) => {
    if (!isoString) return '';
    const date = new Date(isoString);
    return date.toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="ticket-card" onClick={() => onClick(ticket)}>
      <div>
        <div className="ticket-card-header">
          <span className={`status-pill ${ticket.status}`}>
            {getStatusIcon(ticket.status)}
            {ticket.status.replace('-', ' ')}
          </span>
          <span className={`priority-pill ${ticket.priority}`}>
            {ticket.priority}
          </span>
        </div>

        <h3 className="ticket-card-title">{ticket.title}</h3>
        <p className="ticket-card-desc">{ticket.description}</p>
      </div>

      <div className="ticket-meta-footer">
        <div className="meta-creator">
          <User size={13} />
          <span>{ticket.createdBy?.name || 'Customer'}</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div className="comment-count-badge">
            <MessageSquare size={12} />
            <span>{ticket.comments?.length || 0}</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            <Clock size={12} />
            <span>{formatDate(ticket.createdAt)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
