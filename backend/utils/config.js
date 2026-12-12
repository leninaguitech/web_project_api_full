// dotenv lee el archivo .env (si existe) y lo mete en process.env.
// Si no existe, no pasa nada: en desarrollo el código funciona sin .env.
require('dotenv').config({ quiet: true });

const { NODE_ENV, JWT_SECRET: ENV_JWT_SECRET, MONGO_URL: ENV_MONGO_URL } = process.env;

// En producción la clave secreta es obligatoria y viene del .env del servidor.
if (NODE_ENV === 'production' && !ENV_JWT_SECRET) {
  throw new Error('JWT_SECRET is required when NODE_ENV is production');
}

module.exports = {
  // En desarrollo se usa una clave de prueba (no hace falta .env).
  JWT_SECRET: NODE_ENV === 'production' ? ENV_JWT_SECRET : 'dev-secret',
  MONGO_URL: ENV_MONGO_URL || 'mongodb://localhost:27017/aroundb',
};
