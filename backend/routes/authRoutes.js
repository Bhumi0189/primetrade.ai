const express = require('express');
const {
  signup,
  login,
  getMe,
} = require('../controllers/authController');
const { protect } = require('../middleware/auth');
const {
  signupValidation,
  loginValidation,
  validate,
} = require('../middleware/validation');

const router = express.Router();

router.post('/signup', validate(signupValidation), signup);
router.post('/login', validate(loginValidation), login);
router.get('/me', protect, getMe);

module.exports = router;
