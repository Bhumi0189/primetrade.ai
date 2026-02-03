const express = require('express');
const {
  getProfile,
  updateProfile,
} = require('../controllers/profileController');
const { protect } = require('../middleware/auth');
const { profileValidation, validate } = require('../middleware/validation');

const router = express.Router();

router.get('/', protect, getProfile);
router.put('/', protect, validate(profileValidation), updateProfile);

module.exports = router;
