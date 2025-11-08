const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const {
  getAllDoctors,
  getDoctorById,
  getDoctorSchedule,
  getAvailableSlots,
  createDoctor,
  updateDoctor,
  deleteDoctor
} = require('../controllers/doctorController');

router.get('/', protect, getAllDoctors);
router.get('/:id', protect, getDoctorById);
router.get('/:id/schedule/:date', protect, getDoctorSchedule);
router.get('/:id/available-slots/:date', protect, getAvailableSlots);
router.post('/', protect, createDoctor);
router.put('/:id', protect, updateDoctor);
router.delete('/:id', protect, deleteDoctor);

module.exports = router;
