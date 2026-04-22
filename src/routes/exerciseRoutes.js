const express = require('express');
const router = express.Router();

const {
    getExercises,
    getExerciseById,
} = require('../controllers/exerciseController');

// GET todos los ejercicios
router.get('/', getExercises);

// GET ejercicio por id (exerciseId)
router.get('/:id', getExerciseById);

module.exports = router;