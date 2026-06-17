const express = require('express');
const router = express.Router();
const { createSponsor, getSponsors, updateSponsorStatus } = require('../controllers/sponsorController');
const { protect } = require('../middleware/authMiddleware');
const { admin } = require('../middleware/adminMiddleware');

router.route('/')
  .post(createSponsor)
  .get(protect, admin, getSponsors);

router.route('/:id')
  .put(protect, admin, updateSponsorStatus);

module.exports = router;
