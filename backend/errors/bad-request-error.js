// Error con nombre propio: el manejador central lo reconoce por err.name.
class BadRequestError extends Error {
  constructor(message) {
    super(message);
    this.name = 'BadRequestError';
  }
}

module.exports = BadRequestError;
