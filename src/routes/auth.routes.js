const express = require('express');
const router = express.Router();
const { registerUser, loginUser } = require('../controllers/auth.controller');

// POST /api/auth/register → registrar nuevo usuario
router.post('/register', registerUser);

// POST /api/auth/login → iniciar sesión
router.post('/login', loginUser);

module.exports = router;
