const express = require('express');
const router = express.Router();
const {
  getCompetitions,
  createCompetition,
  deleteCompetition,
  registerForCompetition,
  getUserRegistrations,
  getAllRegistrations,
} = require('../controllers/registrationController');
const { protect } = require('../middleware/authMiddleware');
const { admin } = require('../middleware/adminMiddleware');

router.route('/')
  .get(getCompetitions)
  .post(protect, admin, createCompetition);

router.route('/my-registrations')
  .get(protect, getUserRegistrations);

router.route('/admin/registrations')
  .get(protect, admin, getAllRegistrations);

router.route('/:id')
  .delete(protect, admin, deleteCompetition);

router.route('/:id/register')
  .post(protect, registerForCompetition);

module.exports = router;
