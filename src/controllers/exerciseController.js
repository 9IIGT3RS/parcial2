const Exercise = require('../models/exerciseModel');

// @desc    Obtener todos los ejercicios
// @route   GET /api/exercises
const getExercises = async (req, res) => {
    try {
        const { muscle } = req.query;

        let query = {};

        if (muscle) {
            query.targetMuscles = muscle;
        }

        const exercises = await Exercise.find(query);

        res.json(exercises);
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener ejercicios' });
    }
};

// @desc    Obtener ejercicio por exerciseId
// @route   GET /api/exercises/:id
const getExerciseById = async (req, res) => {
    try {
        const exercise = await Exercise.findOne({
            exerciseId: req.params.id,
        });

        if (!exercise) {
            return res.status(404).json({ message: 'Ejercicio no encontrado' });
        }

        res.json(exercise);
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener el ejercicio' });
    }
};

module.exports = {
    getExercises,
    getExerciseById,
};