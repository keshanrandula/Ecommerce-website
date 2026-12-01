import jwt from 'jsonwebtoken';

/**
 * Generate a signed JWT token containing user ID and role.
 *
 * @param {string} id - User ObjectId
 * @param {string} role - User role ('customer' | 'artisan' | 'admin')
 * @returns {string} Signed JWT token
 */
const generateToken = (id, role = 'customer') => {
  return jwt.sign(
    { id, role },
    process.env.JWT_SECRET || 'lankacraft_dev_jwt_secret',
    { expiresIn: process.env.JWT_EXPIRE || '30d' }
  );
};

export default generateToken;
