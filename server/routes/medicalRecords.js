const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const {
  getPatientMedicalRecords,
  createMedicalRecord,
  addPrescription
} = require('../controllers/medicalRecordController');

router.get('/patient/:patientId', protect, getPatientMedicalRecords);
router.post('/', protect, createMedicalRecord);
router.post('/:id/prescription', protect, addPrescription);

module.exports = router;
