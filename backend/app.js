const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const { MONGO_URL } = require('./utils/config');
const usersRouter = require('./routes/users');
const cardsRouter = require('./routes/cards');
const { login, createUser } = require('./controllers/users');
const auth = require('./middlewares/auth');
const errorHandler = require('./middlewares/errorHandler');
const { requestLogger, errorLogger } = require('./middlewares/logger');
const { validateSignup, validateSignin } = require('./middlewares/validation');
const NotFoundError = require('./errors/not-found-error');

const { PORT = 3000 } = process.env;

const app = express();

// Conectar con el servidor MongoDB
mongoose
  .connect(MONGO_URL)
  .then(() => console.log('Conectado a MongoDB'))
  .catch((error) => console.error('No se pudo conectar a MongoDB:', error.message));

// CORS va antes de las rutas. También responde a las solicitudes previas
// (OPTIONS) de todas las rutas, así que no hace falta app.options('*').
app.use(cors());

app.use(express.json());

// Registro de solicitudes (request.log): va antes de las rutas.
app.use(requestLogger);

// PRUEBA DE CAÍDA: BORRAR este bloque después de pasar la revisión.
app.get('/crash-test', () => {
  setTimeout(() => {
    throw new Error('El servidor va a caer');
  }, 0);
});

// Rutas públicas: registro e inicio de sesión.
app.post('/signin', validateSignin, login);
app.post('/signup', validateSignup, createUser);

// Rutas protegidas: primero se comprueba el token.
app.use('/users', auth, usersRouter);
app.use('/cards', auth, cardsRouter);

// Cualquier dirección que no existe cae aquí.
app.use((req, res, next) => next(new NotFoundError('Requested resource not found')));

// Registro de errores (error.log) y manejo centralizado: van al final.
app.use(errorLogger);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Servidor escuchando en el puerto ${PORT}`);
});
