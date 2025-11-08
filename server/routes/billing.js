const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const {
  getAllBills,
  getBillById,
  getPendingBills,
  createBill,
  markPayment
} = require('../controllers/billingController');

router.get('/', protect, getAllBills);
router.get('/pending', protect, getPendingBills);
router.get('/:id', protect, getBillById);
router.post('/', protect, createBill);
router.put('/:id/payment', protect, markPayment);

module.exports = router;
