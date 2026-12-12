// Error con nombre propio: el manejador central lo reconoce por err.name.
class ForbiddenError extends Error {
  constructor(message) {
    super(message);
    this.name = 'ForbiddenError';
  }
}

module.exports = ForbiddenError;
