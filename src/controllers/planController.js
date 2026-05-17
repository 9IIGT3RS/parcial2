const Plan = require('../models/planModel');

// @desc    Crear plan
// @route   POST /api/plans
// @access  Private
const createPlan = async (req, res) => {
    try {
        const { name, exercises } = req.body;

        const plan = await Plan.create({
            user: req.user._id,
            name,
            exercises,
        });

        res.status(201).json(plan);
    } catch (error) {
        res.status(500).json({ message: 'Error al crear plan' });
    }
};

// @desc    Obtener planes del usuario
// @route   GET /api/plans
// @access  Private
const getMyPlans = async (req, res) => {
    try {
        const plans = await Plan.find({ user: req.user._id });

        res.json(plans);
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener planes' });
    }
};

// @desc    Obtener plan por ID
// @route   GET /api/plans/:id
// @access  Private
const getPlanById = async (req, res) => {
    try {
        const plan = await Plan.findById(req.params.id);

        if (!plan) {
            return res.status(404).json({ message: 'Plan no encontrado' });
        }

        // validar propietario
        if (plan.user.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: 'No autorizado' });
        }

        res.json(plan);
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener plan' });
    }
};

// @desc    Actualizar plan
// @route   PUT /api/plans/:id
// @access  Private
const updatePlan = async (req, res) => {
    try {
        const plan = await Plan.findById(req.params.id);

        if (!plan) {
            return res.status(404).json({ message: 'Plan no encontrado' });
        }

        // validar propietario
        if (plan.user.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: 'No autorizado' });
        }

        plan.name = req.body.name !== undefined ? req.body.name : plan.name;
        plan.exercises = req.body.exercises !== undefined ? req.body.exercises : plan.exercises;

        const updatedPlan = await plan.save();

        res.json(updatedPlan);
    } catch (error) {
        res.status(500).json({ message: 'Error al actualizar plan' });
    }
};

// @desc    Eliminar plan
// @route   DELETE /api/plans/:id
// @access  Private
const deletePlan = async (req, res) => {
    try {
        const plan = await Plan.findById(req.params.id);

        if (!plan) {
            return res.status(404).json({ message: 'Plan no encontrado' });
        }

        // validar propietario
        if (plan.user.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: 'No autorizado' });
        }

        await plan.deleteOne();

        res.json({ message: 'Plan eliminado' });
    } catch (error) {
        res.status(500).json({ message: 'Error al eliminar plan' });
    }
};

module.exports = {
    createPlan,
    getMyPlans,
    getPlanById,
    updatePlan,
    deletePlan,
};
