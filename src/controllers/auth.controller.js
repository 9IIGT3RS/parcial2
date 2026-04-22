const User = require('../models/user.model');
const generateToken = require('../utils/generateToken');

// POST /api/auth/register
const registerUser = async (req, res) => {
  const { name, email, password } = req.body;
  console.log('ENTRANDO A REGISTER');
  // Validación básica de campos
  if (!name || !email || !password) {
    return res.status(400).json({ message: 'Todos los campos son obligatorios' });
  }

  try {
    // Verificar si el email ya está registrado
    const userExists = await User.findOne({ email: email.toLowerCase() });
    if (userExists) {
      return res.status(400).json({ message: 'El email ya está registrado' });
    }

    // Crear el usuario (la contraseña se encripta en el modelo con pre('save'))
    const user = await User.create({ name, email, password });

    // Responder con datos básicos y token
    res.status(201).json({
      message: 'Usuario registrado correctamente',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
      token: generateToken(user._id),
    });
  } catch (error) {
    console.error('ERROR COMPLETO:', error);
    res.status(500).json({
      message: 'Error en el servidor',
      error: error.message
    });
  }
};

// POST /api/auth/login
const loginUser = async (req, res) => {
  const { email, password } = req.body;

  // Validación básica de campos
  if (!email || !password) {
    return res.status(400).json({ message: 'Email y contraseña son obligatorios' });
  }

  try {
    // Buscar usuario por email
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res.status(401).json({ message: 'Credenciales inválidas' });
    }

    // Comparar contraseña con bcrypt
    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Credenciales inválidas' });
    }

    // Responder con datos básicos y token
    res.json({
      message: 'Login exitoso',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
      token: generateToken(user._id),
    });
  } catch (error) {
    console.error('ERROR COMPLETO:', error);
    res.status(500).json({
      message: 'Error en el servidor',
      error: error.message
    });
  }
};

module.exports = { registerUser, loginUser };
