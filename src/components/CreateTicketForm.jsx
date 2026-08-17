import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Plus, Loader2 } from 'lucide-react';
import { createTicket } from '../services/ticketService.js';

export function CreateTicketForm({ onClose }) {
  const dispatch = useDispatch();
  const { actionLoading } = useSelector((state) => state.tickets);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('medium');
  const [category, setCategory] = useState('Technical Issue');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!title.trim() || !description.trim()) {
      setErrorMsg('Please enter both a ticket title and description.');
      return;
    }

    const res = await createTicket(dispatch, {
      title: title.trim(),
      description: description.trim(),
      priority,
      category,
    });

    if (res.success) {
      onClose();
    } else {
      setErrorMsg(res.error || 'Failed to create ticket.');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {errorMsg && <div className="alert-box alert-error">{errorMsg}</div>}

      <div className="form-group">
        <label className="form-label">Issue Title</label>
        <input
          type="text"
          className="form-input"
          placeholder="e.g., Cannot access billing invoice history"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </div>

      <div className="form-group">
        <label className="form-label">Category</label>
        <select
          className="form-select"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="Technical Issue">Technical Issue</option>
          <option value="Billing">Billing & Payments</option>
          <option value="Authentication">Authentication / SSO</option>
          <option value="UI/UX">UI / Feature Request</option>
          <option value="General Support">General Support</option>
        </select>
      </div>

      <div className="form-group">
        <label className="form-label">Priority Level</label>
        <select
          className="form-select"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="low">Low - General inquiry</option>
          <option value="medium">Medium - Normal workflow impact</option>
          <option value="high">High - Feature failure</option>
          <option value="urgent">Urgent - System blocking issue</option>
        </select>
      </div>

      <div className="form-group">
        <label className="form-label">Detailed Description</label>
        <textarea
          className="form-textarea"
          placeholder="Describe the problem in detail, steps to reproduce, or error codes observed..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={4}
          required
        />
      </div>

      <div className="modal-footer" style={{ margin: '-1.5rem -1.5rem -1.5rem -1.5rem', marginTop: '0.5rem' }}>
        <button type="button" className="btn-secondary" onClick={onClose} disabled={actionLoading}>
          Cancel
        </button>
        <button type="submit" className="btn-primary" disabled={actionLoading} style={{ width: 'auto' }}>
          {actionLoading ? (
            <>
              <Loader2 size={16} className="spinner" />
              <span>Submitting...</span>
            </>
          ) : (
            <>
              <Plus size={16} />
              <span>Submit Ticket</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
