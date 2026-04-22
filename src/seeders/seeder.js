const mongoose = require('mongoose');
const dotenv = require('dotenv');

const Exercise = require('../models/exerciseModel');

// cargar variables de entorno
const path = require('path');

dotenv.config({
    path: path.resolve(__dirname, '../../.env'),
});


// conectar a MongoDB
mongoose.connect(process.env.MONGODB_URI);

// cargar JSON
const data = require('../../data/exercises.json');
const exercises = data.data;

// importar datos
const importData = async () => {
    try {
        await Exercise.deleteMany(); // limpia colección
        await Exercise.insertMany(exercises);

        console.log('Datos importados correctamente');
        process.exit();
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

// borrar datos
const destroyData = async () => {
    try {
        await Exercise.deleteMany();

        console.log('Datos eliminados');
        process.exit();
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

// comandos desde terminal
if (process.argv[2] === '-d') {
    destroyData();
} else {
    importData();
}