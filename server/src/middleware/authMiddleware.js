import jwt from 'jsonwebtoken';
import User from '../models/User.js';

/**
 * Protect Middleware
 * Verifies Bearer JWT token and attaches authenticated user to req.user.
 */
export const protect = async (req, res, next) => {
  try {
    let token;

    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith('Bearer ')
    ) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      res.status(401);
      throw new Error('Not authorized, authentication token missing');
    }

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || 'lankacraft_dev_jwt_secret'
    );

    const user = await User.findById(decoded.id).select('-password');
    if (!user) {
      res.status(401);
      throw new Error('Not authorized, user account no longer exists');
    }

    if (user.status === 'Suspended') {
      res.status(403);
      throw new Error('Account is currently suspended. Please contact support.');
    }

    req.user = user;
    next();
  } catch (error) {
    if (res.statusCode === 200) res.status(401);
    next(error);
  }
};

/**
 * Optional Auth Middleware
 * Attaches req.user when a valid Bearer token is present, without blocking guests.
 */
export const optionalAuth = async (req, res, next) => {
  try {
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith('Bearer ')
    ) {
      const token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(
        token,
        process.env.JWT_SECRET || 'lankacraft_dev_jwt_secret'
      );
      req.user = await User.findById(decoded.id).select('-password');
    }
  } catch {
    // Ignore invalid tokens for optional guest routes
  }
  next();
};
