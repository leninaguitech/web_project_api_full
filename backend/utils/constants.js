const CREATED_CODE = 201;
const BAD_REQUEST_CODE = 400;
const UNAUTHORIZED_CODE = 401;
const FORBIDDEN_CODE = 403;
const NOT_FOUND_CODE = 404;
const CONFLICT_CODE = 409;
const SERVER_ERROR_CODE = 500;

const SERVER_ERROR_MESSAGE = 'An error has occurred on the server';

// Valores por defecto de un usuario nuevo.
const DEFAULT_NAME = 'Jacques Cousteau';
const DEFAULT_ABOUT = 'Explorador';
const DEFAULT_AVATAR = 'https://pictures.s3.yandex.net/resources/jacques-cousteau_1604080799.jpg';

// Enlaces que empiezan con http:// o https://, con www. opcional, un dominio
// con al menos un punto, un puerto opcional y una ruta opcional (tras una /)
// que puede terminar en #.
const URL_PATTERN = /^https?:\/\/(www\.)?[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)+(:\d{2,5})?(\/[a-zA-Z0-9._~:/?%#[\]@!$&'()*+,;=-]*)?$/;

module.exports = {
  CREATED_CODE,
  BAD_REQUEST_CODE,
  UNAUTHORIZED_CODE,
  FORBIDDEN_CODE,
  NOT_FOUND_CODE,
  CONFLICT_CODE,
  SERVER_ERROR_CODE,
  SERVER_ERROR_MESSAGE,
  DEFAULT_NAME,
  DEFAULT_ABOUT,
  DEFAULT_AVATAR,
  URL_PATTERN,
};
