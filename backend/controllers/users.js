const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/user');
const NotFoundError = require('../errors/not-found-error');
const { JWT_SECRET } = require('../utils/config');
const { CREATED_CODE } = require('../utils/constants');

const SALT_ROUNDS = 10;
const TOKEN_LIFETIME = '7d';
const userNotFoundMessage = 'User ID not found';

module.exports.getUsers = (req, res, next) => User.find({})
  .then((users) => res.send(users))
  .catch(next);

module.exports.getUserById = (req, res, next) => User
  .findById(req.params.userId)
  .orFail(() => new NotFoundError(userNotFoundMessage))
  .then((user) => res.send(user))
  .catch(next);

// GET /users/me: datos del usuario que hizo la solicitud (viene del token).
module.exports.getCurrentUser = (req, res, next) => User
  .findById(req.user._id)
  .orFail(() => new NotFoundError(userNotFoundMessage))
  .then((user) => res.send(user))
  .catch(next);

module.exports.createUser = (req, res, next) => {
  const {
    name, about, avatar, email, password,
  } = req.body;

  // La contraseña se guarda siempre como hash, nunca en texto plano.
  return bcrypt.hash(password, SALT_ROUNDS)
    .then((hash) => User.create({
      name,
      about,
      avatar,
      email,
      password: hash,
    }))
    .then((user) => {
      const userData = user.toObject();
      delete userData.password;
      res.status(CREATED_CODE).send(userData);
    })
    .catch(next);
};

module.exports.login = (req, res, next) => {
  const { email, password } = req.body;

  return User.findUserByCredentials(email, password)
    .then((user) => {
      // El payload del token solo lleva el _id del usuario.
      const token = jwt.sign(
        { _id: user._id.toString() },
        JWT_SECRET,
        { expiresIn: TOKEN_LIFETIME },
      );

      res.send({ token });
    })
    .catch(next);
};

// Siempre se actualiza al usuario del token: nadie puede editar el perfil de otro.
module.exports.updateProfile = (req, res, next) => {
  const { name, about } = req.body;

  return User.findByIdAndUpdate(
    req.user._id,
    { name, about },
    { new: true, runValidators: true },
  )
    .orFail(() => new NotFoundError(userNotFoundMessage))
    .then((user) => res.send(user))
    .catch(next);
};

module.exports.updateAvatar = (req, res, next) => {
  const { avatar } = req.body;

  return User.findByIdAndUpdate(
    req.user._id,
    { avatar },
    { new: true, runValidators: true },
  )
    .orFail(() => new NotFoundError(userNotFoundMessage))
    .then((user) => res.send(user))
    .catch(next);
};
