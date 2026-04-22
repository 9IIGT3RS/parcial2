const express = require('express');
const router = express.Router();

const {
    createPlan,
    getMyPlans,
    getPlanById,
    updatePlan,
    deletePlan,
} = require('../controllers/planController');

const { protect } = require('../middlewares/auth.middleware');

// GET + POST
router.route('/')
    .get(protect, getMyPlans)
    .post(protect, createPlan);

// GET by id + PUT + DELETE
router.route('/:id')
    .get(protect, getPlanById)
    .put(protect, updatePlan)
    .delete(protect, deletePlan);


module.exports = router;