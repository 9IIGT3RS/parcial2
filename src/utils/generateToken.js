const jwt = require('jsonwebtoken');

// Genera un JWT firmado con el id del usuario
const generateToken = (userId) => {
  return jwt.sign(
    { id: userId },
    process.env.JWT_SECRET,
    { expiresIn: '7d' } // el token dura 7 días
  );
};

module.exports = generateToken;
