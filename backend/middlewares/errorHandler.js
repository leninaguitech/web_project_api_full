const { isCelebrateError } = require('celebrate');
const {
  BAD_REQUEST_CODE,
  UNAUTHORIZED_CODE,
  FORBIDDEN_CODE,
  NOT_FOUND_CODE,
  CONFLICT_CODE,
  SERVER_ERROR_CODE,
  SERVER_ERROR_MESSAGE,
} = require('../utils/constants');

// Errores propios: el nombre del error decide el código de estado.
const CUSTOM_ERROR_CODES = {
  BadRequestError: BAD_REQUEST_CODE,
  UnauthorizedError: UNAUTHORIZED_CODE,
  ForbiddenError: FORBIDDEN_CODE,
  NotFoundError: NOT_FOUND_CODE,
  ConflictError: CONFLICT_CODE,
};

const DUPLICATE_KEY_CODE = 11000;

// Manejo centralizado de errores: TODOS los errores de la API terminan aquí.
// Express reconoce un manejador de errores por sus 4 parámetros.
// eslint-disable-next-line no-unused-vars
module.exports = (err, req, res, next) => {
  let statusCode = SERVER_ERROR_CODE;
  let message = SERVER_ERROR_MESSAGE;

  if (CUSTOM_ERROR_CODES[err.name]) {
    statusCode = CUSTOM_ERROR_CODES[err.name];
    message = err.message;
  } else if (isCelebrateError(err)) {
    // Falló la validación de celebrate (Joi): se devuelve el primer motivo.
    statusCode = BAD_REQUEST_CODE;
    message = err.details.values().next().value.message;
  } else if (err.name === 'ValidationError' || err.name === 'CastError') {
    statusCode = BAD_REQUEST_CODE;
    message = 'Invalid data passed';
  } else if (err.code === DUPLICATE_KEY_CODE) {
    statusCode = CONFLICT_CODE;
    message = 'A user with this email already exists';
  } else if (err.type === 'entity.parse.failed') {
    statusCode = BAD_REQUEST_CODE;
    message = 'The request body is not valid JSON';
  }

  // Nunca se devuelve el objeto error tal cual: solo el campo message.
  res.status(statusCode).send({ message });
};
