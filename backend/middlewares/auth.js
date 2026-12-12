const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../utils/config');
const ForbiddenError = require('../errors/forbidden-error');
const UnauthorizedError = require('../errors/unauthorized-error');

// Comprueba el token JWT que llega en el encabezado Authorization.
module.exports = (req, res, next) => {
  const { authorization } = req.headers;

  // Sin token (o sin el prefijo Bearer): no está autorizado a entrar.
  if (!authorization || !authorization.startsWith('Bearer ')) {
    return next(new ForbiddenError('Authorization required'));
  }

  const token = authorization.replace('Bearer ', '');
  let payload;

  try {
    payload = jwt.verify(token, JWT_SECRET);
  } catch (error) {
    // Token falso, alterado o vencido.
    return next(new UnauthorizedError('Invalid or expired token'));
  }

  // El payload ({ _id }) queda disponible para los controladores.
  req.user = payload;
  return next();
};
