const path = require('path');
const winston = require('winston');
const expressWinston = require('express-winston');

// Registro de cada solicitud (y su respuesta) en request.log, en formato JSON.
const requestLogger = expressWinston.logger({
  transports: [
    new winston.transports.File({
      filename: path.join(__dirname, '..', 'request.log'),
    }),
  ],
  format: winston.format.json(),
});

// Registro de cada error en error.log, en formato JSON.
const errorLogger = expressWinston.errorLogger({
  transports: [
    new winston.transports.File({
      filename: path.join(__dirname, '..', 'error.log'),
    }),
  ],
  format: winston.format.json(),
});

module.exports = { requestLogger, errorLogger };
