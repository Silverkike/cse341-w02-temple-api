const swaggerAutogen = require('swagger-autogen')();

const doc = {
    info: {
        title: 'Temple API',
        description: 'Documentación de la API para el proyecto de Templos (CSE341)',
    },
    host: 'localhost:3000', // La dirección donde corre tu servidor local
};

const outputFile = './swagger.json'; // Nombre del archivo que se generará
const endpointsFiles = ['./index.js']; // El archivo principal que contiene tus rutas

// Ejecutar el generador
swaggerAutogen(outputFile, endpointsFiles, doc);