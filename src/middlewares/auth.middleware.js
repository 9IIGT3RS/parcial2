const jwt = require('jsonwebtoken');
const User = require('../models/user.model');

// Middleware para proteger rutas privadas
const protect = async (req, res, next) => {
  let token;

  // Verificar que el header Authorization existe y tiene el formato correcto
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer ')
  ) {
    token = req.headers.authorization.split(' ')[1]; // extraer el token
  }

  if (!token) {
    return res.status(401).json({ message: 'No autorizado, token no encontrado' });
  }

  try {
    // Verificar y decodificar el token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Buscar el usuario en la base de datos (sin incluir la contraseña)
    req.user = await User.findById(decoded.id).select('-password');

    if (!req.user) {
      return res.status(401).json({ message: 'No autorizado, usuario no encontrado' });
    }

    next(); // continuar con la siguiente función
  } catch (error) {
    return res.status(401).json({ message: 'No autorizado, token inválido' });
  }
};

module.exports = { protect };
