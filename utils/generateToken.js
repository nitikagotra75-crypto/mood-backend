const jwt = require('jsonwebtoken');

/**
 * Signs a JWT containing the user's id.
 * The frontend stores this token and sends it back as
 * `Authorization: Bearer <token>` on every request (see src/services/api.js).
 */
function generateToken(userId) {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });
}

module.exports = generateToken;
