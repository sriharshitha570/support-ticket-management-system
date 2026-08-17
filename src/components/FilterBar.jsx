import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Search, RotateCcw } from 'lucide-react';
import { setFilters, resetFilters } from '../store/slices/ticketSlice.js';

export function FilterBar() {
  const dispatch = useDispatch();
  const { filters } = useSelector((state) => state.tickets);

  const handleSearchChange = (e) => {
    dispatch(setFilters({ search: e.target.value }));
  };

  const handleStatusChange = (e) => {
    dispatch(setFilters({ status: e.target.value }));
  };

  const handlePriorityChange = (e) => {
    dispatch(setFilters({ priority: e.target.value }));
  };

  const handleCategoryChange = (e) => {
    dispatch(setFilters({ category: e.target.value }));
  };

  const handleReset = () => {
    dispatch(resetFilters());
  };

  return (
    <div className="filter-bar-card">
      <div className="filter-controls-grid">
        <div className="search-input-wrapper">
          <Search size={16} />
          <input
            type="text"
            className="form-input search-input"
            placeholder="Search tickets by title or description..."
            value={filters.search}
            onChange={handleSearchChange}
          />
        </div>

        <div>
          <select
            className="form-select"
            value={filters.status}
            onChange={handleStatusChange}
          >
            <option value="all">All Statuses</option>
            <option value="open">Open</option>
            <option value="in-progress">In Progress</option>
            <option value="closed">Closed</option>
          </select>
        </div>

        <div>
          <select
            className="form-select"
            value={filters.priority}
            onChange={handlePriorityChange}
          >
            <option value="all">All Priorities</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="urgent">Urgent</option>
          </select>
        </div>

        <div>
          <select
            className="form-select"
            value={filters.category}
            onChange={handleCategoryChange}
          >
            <option value="all">All Categories</option>
            <option value="Technical Issue">Technical Issue</option>
            <option value="Billing">Billing</option>
            <option value="Authentication">Authentication</option>
            <option value="UI/UX">UI/UX</option>
            <option value="General Support">General Support</option>
          </select>
        </div>

        <button
          className="btn-secondary"
          onClick={handleReset}
          title="Reset all search filters"
        >
          <RotateCcw size={14} />
          <span>Reset</span>
        </button>
      </div>
    </div>
  );
}
