const express = require('express');
const cors = require('cors');
const app = express();

// ✨ 1. Importar Swagger UI y el documento JSON generado
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./swagger.json');

app
  .use(cors())
  .use(express.json())
  .use(express.urlencoded({ extended: true }))
  // ✨ 2. Agregar la ruta para la interfaz visual de Swagger
  .use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument))
  .use('/', require('./routes'));

const db = require('./models');
db.mongoose
  .connect(db.url, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log('Connected to the database!');
  })
  .catch((err) => {
    console.log('Cannot connect to the database!', err);
    process.exit();
  });

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}.`);
  // ✨ 3. (Opcional pero útil) Mensaje en consola para recordar la URL
  console.log(`📚 Swagger docs available at: http://localhost:${PORT}/api-docs`);
});