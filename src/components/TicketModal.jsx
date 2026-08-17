import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  X,
  Send,
  Trash2,
  User,
  Clock,
  Tag,
  ShieldAlert,
  Loader2,
  CheckCircle2,
} from 'lucide-react';
import { updateTicketStatus, addTicketComment, deleteTicket } from '../services/ticketService.js';

export function TicketModal({ ticket, onClose }) {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { actionLoading } = useSelector((state) => state.tickets);

  const [commentText, setCommentText] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  if (!ticket) return null;

  const isAgentOrAdmin = user?.role === 'agent' || user?.role === 'admin';

  const handleStatusUpdate = async (newStatus) => {
    setErrorMsg('');
    const res = await updateTicketStatus(dispatch, ticket._id, { status: newStatus });
    if (!res.success) {
      setErrorMsg(res.error || 'Failed to update status');
    }
  };

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    setErrorMsg('');
    const res = await addTicketComment(dispatch, ticket._id, commentText);
    if (res.success) {
      setCommentText('');
    } else {
      setErrorMsg(res.error || 'Failed to submit comment');
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this ticket permanently?')) return;
    setErrorMsg('');
    const res = await deleteTicket(dispatch, ticket._id);
    if (res.success) {
      onClose();
    } else {
      setErrorMsg(res.error || 'Failed to delete ticket');
    }
  };

  const formatDate = (isoString) => {
    if (!isoString) return '';
    return new Date(isoString).toLocaleString();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <span className={`status-pill ${ticket.status}`}>
              {ticket.status.replace('-', ' ')}
            </span>
            <span className={`priority-pill ${ticket.priority}`}>
              {ticket.priority}
            </span>
          </div>
          <button className="btn-close" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div className="modal-body">
          {errorMsg && <div className="alert-box alert-error">{errorMsg}</div>}

          <div>
            <h2 className="modal-title" style={{ fontSize: '1.3rem', marginBottom: '0.4rem' }}>
              {ticket.title}
            </h2>
            <div className="ticket-detail-meta" style={{ fontSize: '0.825rem', color: 'var(--text-muted)' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                <User size={13} />
                Submitted by <strong>{ticket.createdBy?.name || 'Customer'}</strong>
              </span>
              <span>•</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                <Clock size={13} />
                {formatDate(ticket.createdAt)}
              </span>
              <span>•</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                <Tag size={13} />
                {ticket.category}
              </span>
            </div>
          </div>

          <div>
            <label className="form-label" style={{ marginBottom: '0.4rem' }}>Description</label>
            <div className="ticket-detail-desc">{ticket.description}</div>
          </div>

          {/* AGENT ONLY CONTROLS */}
          {/* REQUIREMENT: "Only agents can close/delete tickets" */}
          {isAgentOrAdmin ? (
            <div className="status-agent-controls">
              <div className="status-agent-title">Agent Workflow Controls</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
                <div className="status-btn-group">
                  <button
                    className={`btn-status-option ${ticket.status === 'open' ? 'active' : ''}`}
                    onClick={() => handleStatusUpdate('open')}
                    disabled={actionLoading}
                  >
                    Open
                  </button>
                  <button
                    className={`btn-status-option ${ticket.status === 'in-progress' ? 'active' : ''}`}
                    onClick={() => handleStatusUpdate('in-progress')}
                    disabled={actionLoading}
                  >
                    In Progress
                  </button>
                  <button
                    className={`btn-status-option ${ticket.status === 'closed' ? 'active' : ''}`}
                    onClick={() => handleStatusUpdate('closed')}
                    disabled={actionLoading}
                  >
                    Close Ticket
                  </button>
                </div>

                <button className="btn-danger" onClick={handleDelete} disabled={actionLoading}>
                  <Trash2 size={14} />
                  <span>Delete Ticket</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="alert-box alert-info" style={{ margin: 0 }}>
              <ShieldAlert size={16} />
              <span>Only support agents can mark tickets as Closed or Delete tickets.</span>
            </div>
          )}

          {/* COMMENTS & DISCUSSION SECTION */}
          <div className="comments-section">
            <h3 className="comments-heading">
              <span>Discussion Activity</span>
              <span style={{ fontSize: '0.8rem', fontWeight: 500, color: 'var(--text-muted)' }}>
                ({ticket.comments?.length || 0})
              </span>
            </h3>

            <div className="comment-list">
              {ticket.comments && ticket.comments.length > 0 ? (
                ticket.comments.map((comment, index) => (
                  <div key={comment._id || index} className="comment-item">
                    <div className="comment-header">
                      <div className="comment-author">
                        <span>{comment.user?.name || 'User'}</span>
                        <span className={`role-badge ${comment.user?.role || 'customer'}`}>
                          {comment.user?.role || 'customer'}
                        </span>
                      </div>
                      <span className="comment-time">{formatDate(comment.createdAt)}</span>
                    </div>
                    <div className="comment-body">{comment.text}</div>
                  </div>
                ))
              ) : (
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontStyle: 'italic', padding: '0.5rem 0' }}>
                  No comments yet. Start the conversation below.
                </div>
              )}
            </div>

            <form onSubmit={handleCommentSubmit} style={{ display: 'flex', gap: '0.5rem' }}>
              <input
                type="text"
                className="form-input"
                placeholder="Write a response or comment..."
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                disabled={actionLoading}
              />
              <button
                type="submit"
                className="btn-primary"
                style={{ width: 'auto', padding: '0.6rem 1rem' }}
                disabled={actionLoading || !commentText.trim()}
              >
                {actionLoading ? (
                  <Loader2 size={16} className="spinner" />
                ) : (
                  <Send size={16} />
                )}
              </button>
            </form>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn-secondary" onClick={onClose}>
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
