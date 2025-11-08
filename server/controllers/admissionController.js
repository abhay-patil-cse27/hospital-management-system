const pool = require('../config/db');

const getAllAdmissions = async (req, res, next) => {
  try {
    const result = await pool.query(`
      SELECT a.*, 
        CONCAT(p.first_name, ' ', p.last_name) as patient_name,
        CONCAT(d.first_name, ' ', d.last_name) as doctor_name,
        r.room_number, r.room_type
      FROM admissions a
      JOIN patients p ON a.patient_id = p.patient_id
      JOIN doctors d ON a.doctor_id = d.doctor_id
      LEFT JOIN rooms r ON a.room_id = r.room_id
      ORDER BY a.admission_date DESC
    `);
    
    res.json({
      success: true,
      data: result.rows,
      count: result.rows.length
    });
  } catch (error) {
    next(error);
  }
};

const getCurrentAdmissions = async (req, res, next) => {
  try {
    const result = await pool.query('SELECT * FROM current_admissions');
    
    res.json({
      success: true,
      data: result.rows,
      count: result.rows.length
    });
  } catch (error) {
    next(error);
  }
};

const getAdmissionById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await pool.query(`
      SELECT a.*, 
        CONCAT(p.first_name, ' ', p.last_name) as patient_name,
        CONCAT(d.first_name, ' ', d.last_name) as doctor_name,
        r.room_number, r.room_type
      FROM admissions a
      JOIN patients p ON a.patient_id = p.patient_id
      JOIN doctors d ON a.doctor_id = d.doctor_id
      LEFT JOIN rooms r ON a.room_id = r.room_id
      WHERE a.admission_id = $1
    `, [id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Admission not found'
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

const createAdmission = async (req, res, next) => {
  try {
    const { patient_id, doctor_id, room_id, admission_date, reason } = req.body;
    
    const result = await pool.query(
      'INSERT INTO admissions (patient_id, doctor_id, room_id, admission_date, reason) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [patient_id, doctor_id, room_id, admission_date || new Date(), reason]
    );

    res.status(201).json({
      success: true,
      data: result.rows[0],
      message: 'Admission created successfully'
    });
  } catch (error) {
    next(error);
  }
};

const dischargePatient = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { discharge_summary, medicine_charges, test_charges, other_charges } = req.body;
    
    const result = await pool.query(
      'SELECT discharge_patient($1, $2, $3, $4, $5) as bill_id',
      [id, discharge_summary, medicine_charges || 0, test_charges || 0, other_charges || 0]
    );

    const billId = result.rows[0].bill_id;
    const bill = await pool.query('SELECT * FROM billing WHERE bill_id = $1', [billId]);

    res.json({
      success: true,
      data: {
        bill: bill.rows[0]
      },
      message: 'Patient discharged successfully'
    });
  } catch (error) {
    next(error);
  }
};

const updateAdmission = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { patient_id, doctor_id, room_id, admission_date, discharge_date, reason, status, discharge_summary } = req.body;
    
    const result = await pool.query(
      `UPDATE admissions SET patient_id = $1, doctor_id = $2, room_id = $3, admission_date = $4, 
       discharge_date = $5, reason = $6, status = $7, discharge_summary = $8 
       WHERE admission_id = $9 RETURNING *`,
      [patient_id, doctor_id, room_id, admission_date, discharge_date, reason, status, discharge_summary, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Admission not found'
      });
    }

    res.json({
      success: true,
      data: result.rows[0],
      message: 'Admission updated successfully'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllAdmissions,
  getCurrentAdmissions,
  getAdmissionById,
  createAdmission,
  dischargePatient,
  updateAdmission
};
