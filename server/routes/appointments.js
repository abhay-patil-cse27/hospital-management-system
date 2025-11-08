const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const {
  getAllAppointments,
  getAppointmentById,
  getTodaysAppointments,
  bookAppointment,
  updateAppointmentStatus,
  cancelAppointment
} = require('../controllers/appointmentController');

router.get('/', protect, getAllAppointments);
router.get('/today', protect, getTodaysAppointments);
router.get('/:id', protect, getAppointmentById);
router.post('/book', protect, bookAppointment);
router.put('/:id/status', protect, updateAppointmentStatus);
router.delete('/:id', protect, cancelAppointment);

module.exports = router;
