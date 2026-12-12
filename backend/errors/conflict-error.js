// Error con nombre propio: el manejador central lo reconoce por err.name.
class ConflictError extends Error {
  constructor(message) {
    super(message);
    this.name = 'ConflictError';
  }
}

module.exports = ConflictError;
