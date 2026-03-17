import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'velora-secret-key-2024';

/**
 * Generate a JWT token for the given user ID
 */
const generateToken = (id: string): string => {
  return jwt.sign({ id }, JWT_SECRET, {
    expiresIn: '30d',
  });
};

export default generateToken;
