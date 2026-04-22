const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middlewares globales
app.use(cors());
app.use(express.json());

// Ruta de prueba
app.get('/', (req, res) => {
    res.json({ message: 'API Pump Planner funcionando' });
});

// Rutas
const authRoutes = require('./routes/auth.routes');
app.use('/api/auth', authRoutes);

const exerciseRoutes = require('./routes/exerciseRoutes');
app.use('/api/exercises', exerciseRoutes);

const planRoutes = require('./routes/planRoutes');
app.use('/api/plans', planRoutes);

module.exports = app;