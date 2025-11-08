const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const {
  getAllAdmissions,
  getCurrentAdmissions,
  getAdmissionById,
  createAdmission,
  dischargePatient,
  updateAdmission
} = require('../controllers/admissionController');

router.get('/', protect, getAllAdmissions);
router.get('/current', protect, getCurrentAdmissions);
router.get('/:id', protect, getAdmissionById);
router.post('/', protect, createAdmission);
router.post('/:id/discharge', protect, dischargePatient);
router.put('/:id', protect, updateAdmission);

module.exports = router;
