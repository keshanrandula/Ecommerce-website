import mongoose from 'mongoose';

/**
 * Validate required request body fields before reaching controller logic.
 *
 * @param {Array<string>} requiredFields - List of required field names in req.body
 */
export const validateRequiredFields = (requiredFields = []) => {
  return (req, res, next) => {
    const missing = requiredFields.filter((field) => {
      const value = req.body?.[field];
      return value === undefined || value === null || String(value).trim() === '';
    });

    if (missing.length > 0) {
      res.status(400);
      return next(
        new Error(`Missing required field(s): ${missing.join(', ')}`)
      );
    }

    next();
  };
};

/**
 * Validate email format in req.body.email when present
 */
export const validateEmailField = (req, res, next) => {
  if (req.body?.email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(String(req.body.email).trim())) {
      res.status(400);
      return next(new Error('Please provide a valid email address'));
    }
  }
  next();
};

/**
 * Validate MongoDB ObjectId route parameter
 */
export const validateObjectId = (paramName = 'id') => {
  return (req, res, next) => {
    const value = req.params[paramName];
    if (!mongoose.Types.ObjectId.isValid(value)) {
      res.status(400);
      return next(new Error(`Invalid ID format for parameter '${paramName}'`));
    }
    next();
  };
};
