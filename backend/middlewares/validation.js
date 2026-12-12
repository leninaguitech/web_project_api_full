const { celebrate, Joi } = require('celebrate');
const validator = require('validator');

// Validador personalizado para enlaces: solo http:// o https://.
const validateUrl = (value, helpers) => {
  if (validator.isURL(value, { protocols: ['http', 'https'], require_protocol: true })) {
    return value;
  }
  return helpers.error('string.uri');
};

// OJO: en Express 5, si la solicitud llega sin cuerpo, req.body es undefined
// (no {}). Por eso los esquemas de body terminan en .required(): una solicitud
// sin cuerpo se rechaza con 400 en vez de llegar al controlador y fallar.

// Un id de MongoDB son 24 caracteres hexadecimales.
const objectId = Joi.string().hex().length(24);

const validateSignup = celebrate({
  body: Joi.object().keys({
    email: Joi.string().required().email(),
    password: Joi.string().required().min(8),
    name: Joi.string().min(2).max(30),
    about: Joi.string().min(2).max(30),
    avatar: Joi.string().custom(validateUrl),
  }).required(),
});

const validateSignin = celebrate({
  body: Joi.object().keys({
    email: Joi.string().required().email(),
    password: Joi.string().required(),
  }).required(),
});

const validateUserId = celebrate({
  params: Joi.object().keys({
    userId: objectId.required(),
  }),
});

const validateProfile = celebrate({
  body: Joi.object().keys({
    name: Joi.string().required().min(2).max(30),
    about: Joi.string().required().min(2).max(30),
  }).required(),
});

const validateAvatar = celebrate({
  body: Joi.object().keys({
    avatar: Joi.string().required().custom(validateUrl),
  }).required(),
});

const validateCard = celebrate({
  body: Joi.object().keys({
    name: Joi.string().required().min(2).max(30),
    link: Joi.string().required().custom(validateUrl),
  }).required(),
});

const validateCardId = celebrate({
  params: Joi.object().keys({
    cardId: objectId.required(),
  }),
});

module.exports = {
  validateSignup,
  validateSignin,
  validateUserId,
  validateProfile,
  validateAvatar,
  validateCard,
  validateCardId,
};
