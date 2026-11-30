import jwt from 'jsonwebtoken';
import { config } from '../config/env.js';

/**
 * Verify JWT Bearer Token Middleware
 * Protects endpoints and attaches decoded user to req.user
 */
export function verifyToken(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      success: false,
      error: 'Authentication required. No Bearer token provided in Authorization header.'
    });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, config.jwt.secret);
    req.user = decoded;
    next();
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      return res.status(401).json({
        success: false,
        error: 'Your session has expired. Please log in again.'
      });
    }
    return res.status(401).json({
      success: false,
      error: 'Invalid or malformed authentication token.'
    });
  }
}

/**
 * Optional Authentication Middleware
 * Populates req.user if token is present, but doesn't block if absent
 */
export function optionalAuth(req, res, next) {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.split(' ')[1];
    try {
      req.user = jwt.verify(token, config.jwt.secret);
    } catch {
      // Ignore token failure for optional auth
    }
  }
  next();
}

/**
 * Role-Based Access Control (RBAC) Authorization Middleware
 * e.g. requireRole('admin')
 */
export function requireRole(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: 'Authentication required prior to authorization.'
      });
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        error: `Forbidden: This resource requires one of [${allowedRoles.join(', ')}] role privileges. Your role is '${req.user.role}'.`
      });
    }

    next();
  };
}

/**
 * Resource Ownership or Admin Authorization Helper
 * Ensures a user can only mutate their own records unless they have admin role.
 */
export function authorizeOwnerOrAdmin(resourceOwnerId, currentUser) {
  if (!currentUser) return false;
  if (currentUser.role === 'admin') return true;
  return currentUser.id === resourceOwnerId;
}

