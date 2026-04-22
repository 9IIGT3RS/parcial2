const mongoose = require('mongoose');

const exerciseSchema = new mongoose.Schema(
    {
        exerciseId: {
            type: String,
            required: true,
            unique: true,
        },
        name: {
            type: String,
            required: true,
        },
        gifUrl: {
            type: String,
        },
        targetMuscles: [
            {
                type: String,
                required: true,
            },
        ],
        bodyParts: [
            {
                type: String,
                required: true,
            },
        ],
        equipments: [
            {
                type: String,
            },
        ],
        secondaryMuscles: [
            {
                type: String,
            },
        ],
        instructions: [
            {
                type: String,
            },
        ],
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model('Exercise', exerciseSchema);