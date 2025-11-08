const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const {
  getAllPatients,
  getPatientById,
  getPatientHistory,
  searchPatients,
  createPatient,
  updatePatient,
  deletePatient
} = require('../controllers/patientController');

router.get('/', protect, getAllPatients);
router.get('/search', protect, searchPatients);
router.get('/:id', protect, getPatientById);
router.get('/:id/history', protect, getPatientHistory);
router.post('/', protect, createPatient);
router.put('/:id', protect, updatePatient);
router.delete('/:id', protect, deletePatient);

module.exports = router;
