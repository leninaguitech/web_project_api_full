const router = require('express').Router();
const {
  getUsers,
  getUserById,
  getCurrentUser,
  updateProfile,
  updateAvatar,
} = require('../controllers/users');
const {
  validateUserId,
  validateProfile,
  validateAvatar,
} = require('../middlewares/validation');

router.get('/', getUsers);
// /me va antes que /:userId para que 'me' no se tome como un id.
router.get('/me', getCurrentUser);
router.patch('/me', validateProfile, updateProfile);
router.patch('/me/avatar', validateAvatar, updateAvatar);
router.get('/:userId', validateUserId, getUserById);

module.exports = router;
