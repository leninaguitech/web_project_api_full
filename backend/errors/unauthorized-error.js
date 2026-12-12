// Error con nombre propio: el manejador central lo reconoce por err.name.
class UnauthorizedError extends Error {
  constructor(message) {
    super(message);
    this.name = 'UnauthorizedError';
  }
}

module.exports = UnauthorizedError;
