const pool = require('../config/db');

const getAllBills = async (req, res, next) => {
  try {
    console.log('📋 Fetching all bills...');
    const result = await pool.query(`
      SELECT b.*, 
        CONCAT(p.first_name, ' ', p.last_name) as patient_name,
        p.phone
      FROM billing b
      JOIN patients p ON b.patient_id = p.patient_id
      ORDER BY b.bill_date DESC
    `);
    
    console.log(`✓ Found ${result.rows.length} bills`);
    console.log('Bills with appointment_id:', result.rows.filter(b => b.appointment_id).length);
    
    res.json({
      success: true,
      data: result.rows,
      count: result.rows.length
    });
  } catch (error) {
    console.error('❌ Error fetching bills:', error.message);
    next(error);
  }
};

const getBillById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await pool.query(`
      SELECT b.*, 
        CONCAT(p.first_name, ' ', p.last_name) as patient_name,
        p.phone, p.email, p.address
      FROM billing b
      JOIN patients p ON b.patient_id = p.patient_id
      WHERE b.bill_id = $1
    `, [id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Bill not found'
      });
    }

    res.json({
      success: true,
      data: result.rows[0]
    });
  } catch (error) {
    next(error);
  }
};

const getPendingBills = async (req, res, next) => {
  try {
    const result = await pool.query('SELECT * FROM pending_bills');
    
    res.json({
      success: true,
      data: result.rows,
      count: result.rows.length
    });
  } catch (error) {
    next(error);
  }
};

const createBill = async (req, res, next) => {
  try {
    const { patient_id, admission_id, consultation_charges, medicine_charges, room_charges, test_charges, other_charges } = req.body;
    
    const result = await pool.query(
      `INSERT INTO billing (patient_id, admission_id, consultation_charges, medicine_charges, room_charges, test_charges, other_charges) 
       VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
      [patient_id, admission_id, consultation_charges || 0, medicine_charges || 0, room_charges || 0, test_charges || 0, other_charges || 0]
    );

    res.status(201).json({
      success: true,
      data: result.rows[0],
      message: 'Bill created successfully'
    });
  } catch (error) {
    next(error);
  }
};

const markPayment = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { payment_status, payment_date, payment_method } = req.body;
    
    const result = await pool.query(
      'UPDATE billing SET payment_status = $1, payment_date = $2, payment_method = $3 WHERE bill_id = $4 RETURNING *',
      [payment_status, payment_date || new Date(), payment_method, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Bill not found'
      });
    }

    res.json({
      success: true,
      data: result.rows[0],
      message: 'Payment updated successfully'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllBills,
  getBillById,
  getPendingBills,
  createBill,
  markPayment
};
