import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'ticket_management_jwt_secret_2026';

export const protect = (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    res.status(401).json({ message: 'Not authorized, token missing' });
    return;
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Not authorized, token invalid or expired' });
  }
};

export const restrictToAgentOrAdmin = (req, res, next) => {
  if (!req.user) {
    res.status(401).json({ message: 'Authentication required' });
    return;
  }

  if (req.user.role !== 'agent' && req.user.role !== 'admin') {
    res.status(403).json({
      message: 'Access forbidden: Only support agents or admins can perform this operation',
    });
    return;
  }

  next();
};

export const generateToken = (payload) => {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });
};
