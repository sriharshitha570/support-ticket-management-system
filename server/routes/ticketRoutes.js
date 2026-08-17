import { Router } from 'express';
import {
  getTickets,
  getTicketById,
  createTicket,
  updateTicketStatus,
  addComment,
  deleteTicket,
} from '../controllers/ticketController.js';
import { protect, restrictToAgentOrAdmin } from '../middleware/authMiddleware.js';

const router = Router();

router.use(protect);

router.get('/', getTickets);
router.post('/', createTicket);
router.get('/:id', getTicketById);
router.patch('/:id/status', updateTicketStatus);
router.post('/:id/comments', addComment);
router.delete('/:id', restrictToAgentOrAdmin, deleteTicket);

export default router;
