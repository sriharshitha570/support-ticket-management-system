import { Ticket } from '../models/Ticket.js';

export const getTickets = async (req, res) => {
  try {
    const { status, priority, search, category } = req.query;

    let query = {};

    if (req.user?.role === 'customer') {
      query.createdBy = req.user._id;
    }

    if (status && status !== 'all') {
      query.status = status;
    }

    if (priority && priority !== 'all') {
      query.priority = priority;
    }

    if (category && category !== 'all') {
      query.category = category;
    }

    if (search && typeof search === 'string') {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    const tickets = await Ticket.find(query)
      .populate('createdBy', 'name email role')
      .populate('assignedTo', 'name email')
      .sort({ createdAt: -1 });

    res.json(tickets);
  } catch (error) {
    console.error('Error fetching tickets:', error);
    res.status(500).json({ message: error.message || 'Error fetching tickets' });
  }
};

export const getTicketById = async (req, res) => {
  try {
    const { id } = req.params;

    const ticket = await Ticket.findById(id)
      .populate('createdBy', 'name email role')
      .populate('assignedTo', 'name email')
      .populate('comments.user', 'name role');

    if (!ticket) {
      res.status(404).json({ message: 'Ticket not found' });
      return;
    }

    res.json(ticket);
  } catch (error) {
    res.status(500).json({ message: error.message || 'Error fetching ticket details' });
  }
};

export const createTicket = async (req, res) => {
  try {
    const { title, description, priority, category } = req.body;

    if (!title || !description) {
      res.status(400).json({ message: 'Ticket title and description are required' });
      return;
    }

    if (!req.user) {
      res.status(401).json({ message: 'User authentication required' });
      return;
    }

    const ticketPriority = priority || 'medium';
    const ticketCategory = category || 'General Support';

    const newTicket = await Ticket.create({
      title,
      description,
      priority: ticketPriority,
      category: ticketCategory,
      status: 'open',
      createdBy: req.user._id,
      comments: [],
    });

    const populatedTicket = await Ticket.findById(newTicket._id)
      .populate('createdBy', 'name email role');

    res.status(201).json(populatedTicket);
  } catch (error) {
    console.error('Error creating ticket:', error);
    res.status(500).json({ message: error.message || 'Error creating ticket' });
  }
};

// REQUIREMENT: "Only agents can close/delete tickets"
export const updateTicketStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, priority, category } = req.body;

    if (!req.user) {
      res.status(401).json({ message: 'User not authenticated' });
      return;
    }

    const userRole = req.user.role;

    // Check if user is attempting to close a ticket without being an agent/admin
    if (status === 'closed' && userRole !== 'agent' && userRole !== 'admin') {
      res.status(403).json({
        message: 'Permission denied: Only support agents or admins are permitted to close tickets.',
      });
      return;
    }

    const ticket = await Ticket.findById(id);

    if (!ticket) {
      res.status(404).json({ message: 'Ticket not found' });
      return;
    }

    if (userRole === 'customer' && ticket.createdBy.toString() !== req.user._id) {
      res.status(403).json({ message: 'Permission denied' });
      return;
    }

    if (status) ticket.status = status;
    if (priority) ticket.priority = priority;
    if (category) ticket.category = category;

    await ticket.save();

    const updated = await Ticket.findById(id)
      .populate('createdBy', 'name email role')
      .populate('assignedTo', 'name email');

    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message || 'Error updating ticket status' });
  }
};

export const addComment = async (req, res) => {
  try {
    const { id } = req.params;
    const { text } = req.body;

    if (!text || text.trim() === '') {
      res.status(400).json({ message: 'Comment text cannot be empty' });
      return;
    }

    if (!req.user) {
      res.status(401).json({ message: 'User authentication required' });
      return;
    }

    const ticket = await Ticket.findById(id);
    if (!ticket) {
      res.status(404).json({ message: 'Ticket not found' });
      return;
    }

    ticket.comments.push({
      text: text.trim(),
      user: req.user._id,
    });

    await ticket.save();

    const updated = await Ticket.findById(id)
      .populate('createdBy', 'name email role')
      .populate('comments.user', 'name role');

    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message || 'Error adding comment' });
  }
};

// REQUIREMENT: "Only agents can close/delete tickets"
export const deleteTicket = async (req, res) => {
  try {
    const { id } = req.params;

    if (!req.user || (req.user.role !== 'agent' && req.user.role !== 'admin')) {
      res.status(403).json({
        message: 'Permission denied: Only support agents or admins can delete tickets.',
      });
      return;
    }

    const ticket = await Ticket.findByIdAndDelete(id);
    if (!ticket) {
      res.status(404).json({ message: 'Ticket not found' });
      return;
    }
    res.json({ message: 'Ticket successfully deleted', id });
  } catch (error) {
    res.status(500).json({ message: error.message || 'Error deleting ticket' });
  }
};

