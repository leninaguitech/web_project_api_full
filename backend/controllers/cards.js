const Card = require('../models/card');
const ForbiddenError = require('../errors/forbidden-error');
const NotFoundError = require('../errors/not-found-error');
const { CREATED_CODE } = require('../utils/constants');

const cardNotFoundMessage = 'Card ID not found';

module.exports.getCards = (req, res, next) => Card.find({})
  .then((cards) => res.send(cards))
  .catch(next);

module.exports.createCard = (req, res, next) => {
  const { name, link } = req.body;

  return Card.create({ name, link, owner: req.user._id })
    .then((card) => res.status(CREATED_CODE).send(card))
    .catch(next);
};

module.exports.deleteCard = (req, res, next) => Card
  .findById(req.params.cardId)
  .orFail(() => new NotFoundError(cardNotFoundMessage))
  .then((card) => {
    // Solo el dueño puede borrar su tarjeta.
    if (card.owner.toString() !== req.user._id) {
      throw new ForbiddenError('You cannot delete a card that is not yours');
    }

    return card.deleteOne().then(() => res.send(card));
  })
  .catch(next);

module.exports.likeCard = (req, res, next) => Card.findByIdAndUpdate(
  req.params.cardId,
  { $addToSet: { likes: req.user._id } },
  { new: true },
)
  .orFail(() => new NotFoundError(cardNotFoundMessage))
  .then((card) => res.send(card))
  .catch(next);

module.exports.dislikeCard = (req, res, next) => Card.findByIdAndUpdate(
  req.params.cardId,
  { $pull: { likes: req.user._id } },
  { new: true },
)
  .orFail(() => new NotFoundError(cardNotFoundMessage))
  .then((card) => res.send(card))
  .catch(next);
